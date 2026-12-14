import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/EmptyState";
import { modules } from "@/data/modules";
import { getScenario, scenarios } from "@/data/scenarios";
import { useLang } from "@/hooks/useLang";
import { useVisit } from "@/hooks/useVisit";

function Block({ title, items, ordered }: { title: string; items: string[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <Card><CardHeader><CardTitle className="text-lg">{title}</CardTitle></CardHeader>
      <CardContent><List className={`space-y-2 pl-5 text-[15px] ${ordered ? "list-decimal" : "list-disc"}`}>{items.map((x) => <li key={x}>{x}</li>)}</List></CardContent></Card>
  );
}

export default function ScenarioDetail() {
  const { id } = useParams();
  const { t } = useTranslation();
  const { tr, trList } = useLang();
  const s = getScenario(id);
  useVisit(s?.title);
  if (!s) return <EmptyState text={t("scenarios.notFound")} />;
  const idx = scenarios.findIndex((x) => x.id === s.id);
  const prev = scenarios[idx - 1], next = scenarios[idx + 1];

  return (
    <article className="space-y-5">
      <Link to="/scenarios" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden />{t("scenarios.all")}</Link>
      <header className="rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
        <p className="text-xs font-semibold text-white/80">{t("scenarios.scenario")} {idx + 1}</p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{tr(s.title)}</h1>
        <div className="mt-3 flex flex-wrap gap-2">{s.moduleIds.map((mid) => { const m = modules.find((x) => x.id === mid); return m ? <Link key={mid} to={`/modules/${mid}`}><Badge className="bg-white/15 text-white hover:bg-white/25">{t("modules.module")} {m.order}</Badge></Link> : null; })}</div>
      </header>
      <div className="grid gap-5 md:grid-cols-2">
        <Card><CardHeader><CardTitle className="text-lg">{t("scenarios.context")}</CardTitle></CardHeader><CardContent className="prose-lms"><p>{tr(s.context)}</p></CardContent></Card>
        <Card className="border-warning/40 bg-warning-soft/40"><CardHeader><CardTitle className="text-lg">{t("scenarios.problem")}</CardTitle></CardHeader><CardContent className="prose-lms"><p>{tr(s.problem)}</p></CardContent></Card>
      </div>
      <Block title={t("scenarios.objectives")} items={trList(s.objectives)} />
      <Block title={t("scenarios.guiding")} items={trList(s.guiding)} />
      <Block title={t("scenarios.tasks")} items={trList(s.tasks)} ordered />
      <Block title={t("scenarios.criteria")} items={trList(s.criteria)} />
      <Block title={t("scenarios.reflection")} items={trList(s.reflection)} />
      <nav className="flex justify-between gap-3" aria-label="Scenario navigation">
        {prev ? <Link to={`/scenarios/${prev.id}`} className={buttonVariants({ variant: "outline" })}><ArrowLeft className="h-4 w-4" aria-hidden />{t("common.prev")}</Link> : <span />}
        {next ? <Link to={`/scenarios/${next.id}`} className={buttonVariants()}>{t("common.next")}<ArrowRight className="h-4 w-4" aria-hidden /></Link> : <span />}
      </nav>
    </article>
  );
}
