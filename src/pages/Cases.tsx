import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CheckCircle2, ClipboardList, Circle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { caseStudies } from "@/data/caseStudies";
import type { Level } from "@/types";
import { useLang } from "@/hooks/useLang";
import { useProgress } from "@/context/ProgressContext";
import { cn } from "@/utils/cn";

export const levelVariant: Record<Level, "success" | "warning" | "danger"> = { beginner: "success", intermediate: "warning", advanced: "danger" };
const LEVELS: ("all" | Level)[] = ["all", "beginner", "intermediate", "advanced"];

export default function Cases() {
  const { t } = useTranslation();
  const { tr } = useLang();
  const { cases } = useProgress();
  const [level, setLevel] = useState<"all" | Level>("all");
  const list = caseStudies.filter((c) => level === "all" || c.level === level);

  return (
    <div>
      <PageHeader title={t("cases.title")} subtitle={t("cases.subtitle")} icon={<ClipboardList className="h-6 w-6" aria-hidden />} />
      <div role="group" aria-label={t("cases.level")} className="mb-5 flex flex-wrap gap-2">
        {LEVELS.map((l) => (
          <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)}
            className={cn("min-h-[40px] rounded-full border px-4 text-sm font-semibold transition-colors", level === l ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-muted")}>
            {l === "all" ? t("common.all") : t(`level.${l}`)}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((c) => {
          const answered = Boolean(cases[c.id]?.text.trim());
          return (
            <Link key={c.id} to={`/cases/${c.id}`} className="group flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lg">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-accent">{t("cases.case")} {c.no}</span>
                <Badge variant={levelVariant[c.level]}>{t(`level.${c.level}`)}</Badge>
                <span className={cn("ml-auto inline-flex items-center gap-1 text-xs font-medium", answered ? "text-success" : "text-muted-foreground")}>
                  {answered ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : <Circle className="h-4 w-4" aria-hidden />}{answered ? t("cases.answered") : t("cases.notAnswered")}
                </span>
              </div>
              <h2 className="mt-2 text-lg font-semibold leading-snug group-hover:text-primary">{tr(c.title)}</h2>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{tr(c.situation)}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
