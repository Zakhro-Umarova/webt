import type { Lang, T, TList } from "@/types";

/** Build a trilingual text:  L("uz text", "ru text", "en text") */
export const L = (uz: string, ru: string, en: string): T => ({ uz, ru, en });

/** Build a trilingual list:  LL([uz...], [ru...], [en...]) */
export const LL = (uz: string[], ru: string[], en: string[]): TList => ({ uz, ru, en });

/** Pick a language version, falling back to Uzbek, then English. */
export function pick(text: T | undefined, lang: Lang): string {
  if (!text) return "";
  return text[lang] || text.uz || text.en || "";
}

export function pickList(list: TList | undefined, lang: Lang): string[] {
  if (!list) return [];
  return list[lang]?.length ? list[lang] : list.uz ?? list.en ?? [];
}
