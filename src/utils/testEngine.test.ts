import { describe, expect, it } from "vitest";
import { prepareSession, scoreSession, type TestQuestion } from "./testEngine";
import { resolveVideo, youtubeId } from "./video";
import { L, LL } from "./i18nContent";

const q = (id: string, correct: number): TestQuestion => ({
  id, moduleId: "m", correct,
  question: L("q", "q", "q"),
  options: LL(["a", "b", "c", "d"], ["a", "b", "c", "d"], ["a", "b", "c", "d"]),
  explanation: L("e", "e", "e"),
});
const pool = Array.from({ length: 30 }, (_, i) => q(`q${i}`, i % 4));
const byId = new Map(pool.map((x) => [x.id, x]));

describe("test engine", () => {
  it("prepares the requested number of unique questions with permuted options", () => {
    const s = prepareSession(pool, 10);
    expect(s).toHaveLength(10);
    expect(new Set(s.map((x) => x.id)).size).toBe(10);
    s.forEach((x) => expect([...x.order].sort()).toEqual([0, 1, 2, 3]));
  });
  it("'all' uses the whole pool; counts above the pool are capped", () => {
    expect(prepareSession(pool, "all")).toHaveLength(30);
    expect(prepareSession(pool.slice(0, 7), 20)).toHaveLength(7);
  });
  it("scores correct, wrong and unanswered questions", () => {
    const s = prepareSession(pool, 10);
    const answers: Record<string, number> = {};
    s.slice(0, 4).forEach((p) => (answers[p.id] = byId.get(p.id)!.correct)); // 4 right
    s.slice(4, 6).forEach((p) => (answers[p.id] = (byId.get(p.id)!.correct + 1) % 4)); // 2 wrong
    const r = scoreSession(s, answers, byId);
    expect(r).toEqual({ correct: 4, answered: 6, total: 10, percent: 40 });
  });
  it("is deterministic with an injected rng", () => {
    const rng = () => 0.3;
    expect(prepareSession(pool, 5, rng)).toEqual(prepareSession(pool, 5, rng));
  });
});

describe("video url resolver", () => {
  it("handles YouTube watch, short and embed links", () => {
    for (const u of [
      "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      "https://youtu.be/dQw4w9WgXcQ",
      "https://www.youtube.com/embed/dQw4w9WgXcQ",
    ]) expect(youtubeId(u)).toBe("dQw4w9WgXcQ");
    const r = resolveVideo("youtube", "https://youtu.be/dQw4w9WgXcQ");
    expect(r).toMatchObject({ kind: "iframe", provider: "youtube" });
  });
  it("handles Vimeo, mp4 and local files", () => {
    expect(resolveVideo("vimeo", "https://vimeo.com/76979871")).toMatchObject({ kind: "iframe", src: "https://player.vimeo.com/video/76979871" });
    expect(resolveVideo("mp4", "https://example.org/a.mp4")).toEqual({ kind: "file", src: "https://example.org/a.mp4" });
    expect(resolveVideo("local", "/videos/a.mp4")).toEqual({ kind: "file", src: "/videos/a.mp4" });
  });
  it("treats empty and placeholder urls as not configured", () => {
    expect(resolveVideo("youtube", "")).toEqual({ kind: "empty" });
    expect(resolveVideo("youtube", "VIDEO_URL")).toEqual({ kind: "empty" });
  });
});
