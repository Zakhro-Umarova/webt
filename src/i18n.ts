import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import uz from "@/locales/uz";
import ru from "@/locales/ru";
import en from "@/locales/en";

export const LANG_KEY = "webt.lang";

function initialLang(): string {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === "uz" || saved === "ru" || saved === "en") return saved;
  } catch { /* ignore */ }
  return "en"; // default language
}

i18n.use(initReactI18next).init({
  resources: { uz: { translation: uz }, ru: { translation: ru }, en: { translation: en } },
  lng: initialLang(),
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng;
  try { window.localStorage.setItem(LANG_KEY, lng); } catch { /* ignore */ }
});
document.documentElement.lang = i18n.language;

export default i18n;
