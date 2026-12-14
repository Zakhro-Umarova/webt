import { useTranslation } from "react-i18next";
import { Languages } from "lucide-react";
import { cn } from "@/utils/cn";

const OPTIONS = [
  { code: "uz", label: "O‘zbekcha", short: "UZ" },
  { code: "ru", label: "Русский", short: "RU" },
  { code: "en", label: "English", short: "EN" },
] as const;

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  return (
    <div role="group" aria-label={t("nav.language")} className="flex items-center gap-1 rounded-xl border border-border bg-card p-1">
      <Languages className="ml-1.5 hidden h-4 w-4 text-muted-foreground sm:block" aria-hidden />
      {OPTIONS.map((o) => (
        <button
          key={o.code}
          type="button"
          lang={o.code}
          title={o.label}
          aria-label={o.label}
          aria-pressed={i18n.language === o.code}
          onClick={() => void i18n.changeLanguage(o.code)}
          className={cn(
            "min-h-[36px] min-w-[40px] rounded-lg px-2.5 text-xs font-bold transition-colors",
            i18n.language === o.code ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted",
          )}
        >
          {o.short}
        </button>
      ))}
    </div>
  );
}
