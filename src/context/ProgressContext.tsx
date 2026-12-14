import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { T } from "@/types";
import { modules } from "@/data/modules";
import { assignments } from "@/data/assignments";
import { caseStudies } from "@/data/caseStudies";

export interface TestResult { id: string; date: string; total: number; correct: number; percent: number; scope: string }
export interface Visit { path: string; title: T; ts: number }
export interface CaseAnswer { text: string; updated: number }

interface Stored {
  modules: string[];
  assignments: string[];
  cases: Record<string, CaseAnswer>;
  bookmarks: string[];
  tests: TestResult[];
  visits: Visit[];
}
const EMPTY: Stored = { modules: [], assignments: [], cases: {}, bookmarks: [], tests: [], visits: [] };

interface Ctx extends Stored {
  toggleModule: (id: string) => void;
  toggleAssignment: (id: string) => void;
  saveCase: (id: string, text: string) => void;
  toggleBookmark: (id: string) => void;
  addTestResult: (r: Omit<TestResult, "id" | "date">) => void;
  recordVisit: (path: string, title: T) => void;
  resetAll: () => void;
  stats: {
    modulesDone: number; modulesTotal: number;
    assignmentsDone: number; assignmentsTotal: number;
    casesDone: number; casesTotal: number;
    bestTest: number; attempts: number; averageTest: number;
    overall: number;
  };
}

const ProgressCtx = createContext<Ctx | null>(null);
export function useProgress() {
  const c = useContext(ProgressCtx);
  if (!c) throw new Error("useProgress must be used inside <ProgressProvider>");
  return c;
}

const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [s, setS, reset] = useLocalStorage<Stored>("webt.progress.v1", EMPTY);

  const toggleModule = useCallback((id: string) => setS((p) => ({ ...p, modules: toggle(p.modules, id) })), [setS]);
  const toggleAssignment = useCallback((id: string) => setS((p) => ({ ...p, assignments: toggle(p.assignments, id) })), [setS]);
  const toggleBookmark = useCallback((id: string) => setS((p) => ({ ...p, bookmarks: toggle(p.bookmarks, id) })), [setS]);
  const saveCase = useCallback(
    (id: string, text: string) =>
      setS((p) => {
        const cases = { ...p.cases };
        if (text.trim() === "") delete cases[id];
        else cases[id] = { text, updated: Date.now() };
        return { ...p, cases };
      }),
    [setS],
  );
  const addTestResult = useCallback(
    (r: Omit<TestResult, "id" | "date">) =>
      setS((p) => ({ ...p, tests: [...p.tests, { ...r, id: crypto.randomUUID?.() ?? String(Date.now()), date: new Date().toISOString() }].slice(-50) })),
    [setS],
  );
  const recordVisit = useCallback(
    (path: string, title: T) =>
      setS((p) => {
        if (p.visits[0]?.path === path) return p; // avoid needless writes
        return { ...p, visits: [{ path, title, ts: Date.now() }, ...p.visits.filter((v) => v.path !== path)].slice(0, 8) };
      }),
    [setS],
  );

  // drop ids that no longer exist in the data files (content may be edited over time)
  useEffect(() => {
    const m = new Set(modules.map((x) => x.id));
    const a = new Set(assignments.map((x) => x.id));
    setS((p) => {
      const nm = p.modules.filter((x) => m.has(x));
      const na = p.assignments.filter((x) => a.has(x));
      return nm.length === p.modules.length && na.length === p.assignments.length ? p : { ...p, modules: nm, assignments: na };
    });
  }, [setS]);

  const stats = useMemo(() => {
    const casesDone = caseStudies.filter((c) => s.cases[c.id]?.text.trim()).length;
    const best = s.tests.reduce((mx, t) => Math.max(mx, t.percent), 0);
    const avg = s.tests.length ? Math.round(s.tests.reduce((sum, t) => sum + t.percent, 0) / s.tests.length) : 0;
    const parts = [
      s.modules.length / modules.length,
      s.assignments.length / assignments.length,
      casesDone / caseStudies.length,
      best / 100,
    ];
    return {
      modulesDone: s.modules.length, modulesTotal: modules.length,
      assignmentsDone: s.assignments.length, assignmentsTotal: assignments.length,
      casesDone, casesTotal: caseStudies.length,
      bestTest: best, attempts: s.tests.length, averageTest: avg,
      overall: Math.round((parts.reduce((a, b) => a + b, 0) / parts.length) * 100),
    };
  }, [s]);

  const value: Ctx = { ...s, toggleModule, toggleAssignment, saveCase, toggleBookmark, addTestResult, recordVisit, resetAll: reset, stats };
  return <ProgressCtx.Provider value={value}>{children}</ProgressCtx.Provider>;
}
