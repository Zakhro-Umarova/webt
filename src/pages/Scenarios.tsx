import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Lightbulb } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { modules } from "@/data/modules";
import { scenarios } from "@/data/scenarios";
import { useLang } from "@/hooks/useLang";

export default function Scenarios() {
  const { t } = useTranslation();
  const { tr } = useLang();
  return (
    <div>
      <PageHeader title={t("scenarios.title")} subtitle={t("scenarios.subtitle")} icon={<Lightbulb className="h-6 w-6" aria-hidden />} />
      <div className="grid gap-4 md:grid-cols-2">
        {scenarios.map((s, i) => (
          <Link key={s.id} to={`/scenarios/${s.id}`} className="group flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lg">
            <p className="text-xs font-semibold text-accent">{t("scenarios.scenario")} {i + 1}</p>
            <h2 className="mt-1 text-lg font-semibold leading-snug group-hover:text-primary">{tr(s.title)}</h2>
            <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{tr(s.context)}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">{s.moduleIds.map((id) => { const m = modules.find((x) => x.id === id); return m ? <Badge key={id} variant="muted">{t("modules.module")} {m.order}</Badge> : null; })}</div>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">{t("scenarios.open")}<ArrowRight className="h-4 w-4" aria-hidden /></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
