import { shuffle } from "./shuffle";
import type { T, TList } from "@/types";

export interface TestQuestion {
  id: string;
  moduleId: string;
  question: T;
  /** exactly four options per language, in the same order in every language */
  options: TList;
  /** index (0-3) of the correct option in `options` */
  correct: number;
  explanation: T;
}

export interface PreparedQuestion {
  id: string;
  /** order[displayIndex] = original option index */
  order: number[];
}

export type Answers = Record<string, number | undefined>; // question id -> ORIGINAL option index

export type CountChoice = number | "all";

/** Build one test attempt: choose, shuffle questions and shuffle each question's options. */
export function prepareSession(
  pool: readonly TestQuestion[],
  count: CountChoice,
  rng: () => number = Math.random,
): PreparedQuestion[] {
  const n = count === "all" ? pool.length : Math.min(count, pool.length);
  return shuffle(pool, rng)
    .slice(0, n)
    .map((q) => ({ id: q.id, order: shuffle([0, 1, 2, 3], rng) }));
}

export function isCorrect(q: TestQuestion, chosenOriginalIndex: number | undefined): boolean {
  return chosenOriginalIndex !== undefined && chosenOriginalIndex === q.correct;
}

export function scoreSession(
  prepared: readonly PreparedQuestion[],
  answers: Answers,
  byId: ReadonlyMap<string, TestQuestion>,
) {
  let correct = 0;
  let answered = 0;
  for (const p of prepared) {
    const q = byId.get(p.id);
    if (!q) continue;
    if (answers[p.id] !== undefined) answered++;
    if (isCorrect(q, answers[p.id])) correct++;
  }
  const total = prepared.length;
  return { correct, answered, total, percent: total === 0 ? 0 : Math.round((correct / total) * 100) };
}
