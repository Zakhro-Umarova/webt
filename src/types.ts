export type Lang = "uz" | "ru" | "en";
export const LANGS: Lang[] = ["uz", "ru", "en"];

/** A text available in all three languages. */
export type T = Record<Lang, string>;
/** A list of texts available in all three languages. */
export type TList = Record<Lang, string[]>;

export type Level = "beginner" | "intermediate" | "advanced";
