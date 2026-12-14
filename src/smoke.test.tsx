// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import i18n from "./i18n";
import App from "./App";
import { ProgressProvider } from "./context/ProgressContext";
import { ToastProvider } from "./context/ToastContext";
import { modules } from "./data/modules";
import { scenarios } from "./data/scenarios";
import { caseStudies } from "./data/caseStudies";
import { videos } from "./data/videos";
import { tests } from "./data/tests";

const mount = (route: string) =>
  render(<MemoryRouter initialEntries={[route]}><ToastProvider><ProgressProvider><App /></ProgressProvider></ToastProvider></MemoryRouter>);

let errorSpy: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  window.localStorage.clear();
  window.scrollTo = vi.fn();
  errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => { cleanup(); expect(errorSpy).not.toHaveBeenCalled(); errorSpy.mockRestore(); });

const ROUTES = [
  "/", "/modules", ...modules.map((m) => `/modules/${m.id}`), "/videos", ...videos.map((v) => `/videos/${v.id}`),
  "/scenarios", ...scenarios.map((s) => `/scenarios/${s.id}`), "/cases", ...caseStudies.map((c) => `/cases/${c.id}`),
  "/tests", "/assignments", "/resources", "/progress", "/nope",
];

describe("every page renders in every language without console errors", () => {
  for (const lang of ["uz", "ru", "en"] as const) {
    it(`renders ${ROUTES.length} routes in ${lang}`, async () => {
      await i18n.changeLanguage(lang);
      for (const r of ROUTES) {
        const { container, unmount } = mount(r);
        expect(container.querySelector("main")?.textContent?.length ?? 0, r).toBeGreaterThan(20);
        expect(container.querySelector("main")?.textContent, r).not.toMatch(/\b(?:home|modules|videos|tests|progress|cases)\.[a-zA-Z]+\b.*\bundefined\b/);
        unmount();
      }
    });
  }
});

describe("interactions", () => {
  it("switches language instantly and keeps content translated", async () => {
    await i18n.changeLanguage("uz");
    const user = userEvent.setup();
    mount("/modules/module-1");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(modules[0].title.uz);
    await user.click(screen.getByRole("button", { name: "Русский" }));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(modules[0].title.ru);
    await user.click(screen.getByRole("button", { name: "English" }));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(modules[0].title.en);
    expect(document.documentElement.lang).toBe("en");
  });

  it("runs a full test, shows feedback, scores correctly and stores the result", async () => {
    await i18n.changeLanguage("en");
    const user = userEvent.setup();
    mount("/tests");
    await user.click(screen.getByRole("button", { name: /10 questions/i }));
    await user.click(screen.getByRole("button", { name: /start test/i }));
    // answer all 10: correct for the first 6 questions, wrong for the rest
    const byText = new Map(tests.map((q) => [q.question.en, q]));
    let expectedCorrect = 0;
    for (let i = 0; i < 10; i++) {
      const q = byText.get(screen.getByRole("heading", { level: 2 }).textContent!)!;
      expect(q).toBeDefined();
      const group = screen.getByRole("group", { name: q.question.en });
      const wantRight = i < 6;
      const target = wantRight ? q.options.en[q.correct] : q.options.en.find((_, k) => k !== q.correct)!;
      await user.click(within(group).getByRole("button", { name: new RegExp(`^[A-D]\\s*${target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`) }));
      expect(within(document.querySelector("main")!).getByRole("status").textContent).toMatch(wantRight ? /Correct!/ : /Not quite\./);
      expect(within(document.querySelector("main")!).getByRole("status").textContent).toContain(q.explanation.en);
      if (wantRight) expectedCorrect++;
      if (i < 9) await user.click(screen.getByRole("button", { name: /^Next/ }));
    }
    await user.click(screen.getByRole("button", { name: /finish test/i }));
    expect(screen.getByText(`${expectedCorrect} of 10 correct`)).toBeTruthy();
    expect(screen.getByText("60%")).toBeTruthy();
    const stored = JSON.parse(window.localStorage.getItem("webt.progress.v1")!);
    expect(stored.tests).toHaveLength(1);
    expect(stored.tests[0]).toMatchObject({ correct: 6, total: 10, percent: 60 });
  });

  it("saves a case answer to localStorage and shows it again after a reload", async () => {
    await i18n.changeLanguage("en");
    const user = userEvent.setup();
    const first = mount("/cases/case-1");
    const box = screen.getByRole("textbox") as HTMLTextAreaElement;
    await user.type(box, "My analysis");
    await user.click(screen.getByRole("button", { name: /save answer/i }));
    expect(JSON.parse(window.localStorage.getItem("webt.progress.v1")!).cases["case-1"].text).toBe("My analysis");
    first.unmount();
    mount("/cases/case-1");
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe("My analysis");
    await user.type(screen.getByRole("textbox"), " v2");
    await user.click(screen.getByRole("button", { name: /save answer/i }));
    expect(JSON.parse(window.localStorage.getItem("webt.progress.v1")!).cases["case-1"].text).toBe("My analysis v2");
    // model solution is hidden until revealed
    expect(screen.queryByText(caseStudies[0].modelSolution.en)).toBeNull();
    await user.click(screen.getByRole("button", { name: /reveal model solution/i }));
    expect(screen.getByText(caseStudies[0].modelSolution.en)).toBeTruthy();
  });

  it("persists module completion, assignment completion and bookmarks, and reflects them on the dashboard", async () => {
    await i18n.changeLanguage("en");
    const user = userEvent.setup();
    const a = mount("/modules/module-2");
    await user.click(screen.getByRole("button", { name: /mark module as completed/i }));
    a.unmount();
    const b = mount("/assignments");
    await user.click(screen.getAllByRole("checkbox")[0]);
    b.unmount();
    const c = mount("/resources");
    await user.click(screen.getAllByRole("button", { name: /save to bookmarks/i })[0]);
    c.unmount();
    const stored = JSON.parse(window.localStorage.getItem("webt.progress.v1")!);
    expect(stored.modules).toEqual(["module-2"]);
    expect(stored.assignments).toEqual(["as-01"]);
    expect(stored.bookmarks).toHaveLength(1);
    mount("/progress");
    expect(screen.getByText("1/10")).toBeTruthy();   // modules
    expect(screen.getByText("1/30")).toBeTruthy();   // assignments
  });

  it("video player shows the 'not configured' state for samples and an iframe once a URL is set", async () => {
    await i18n.changeLanguage("en");
    const sample = videos[0];
    const r1 = mount(`/videos/${sample.id}`);
    expect(screen.getByText(/No video linked yet/)).toBeTruthy();
    expect(document.querySelector("iframe")).toBeNull();
    r1.unmount();
    const old = sample.videoUrl;
    sample.videoUrl = "https://youtu.be/dQw4w9WgXcQ";
    mount(`/videos/${sample.id}`);
    const frame = document.querySelector("iframe")!;
    expect(frame.getAttribute("src")).toContain("youtube-nocookie.com/embed/dQw4w9WgXcQ");
    sample.videoUrl = old;
  });

  it("external links open in a new tab safely", async () => {
    await i18n.changeLanguage("en");
    mount("/resources");
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href^='http']"));
    expect(links.length).toBeGreaterThan(10);
    links.forEach((l) => { expect(l.target).toBe("_blank"); expect(l.rel).toContain("noopener"); });
  });
});
