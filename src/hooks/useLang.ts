import { useTranslation } from "react-i18next";
import type { Lang, T, TList } from "@/types";
import { pick, pickList } from "@/utils/i18nContent";

/** Current language + helpers to read trilingual content. Re-renders on language change. */
export function useLang() {
  const { i18n } = useTranslation();
  const lang = (["uz", "ru", "en"].includes(i18n.language) ? i18n.language : "uz") as Lang;
  return {
    lang,
    tr: (text: T | undefined) => pick(text, lang),
    trList: (list: TList | undefined) => pickList(list, lang),
  };
}
