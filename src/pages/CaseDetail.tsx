import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Save, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/EmptyState";
import { caseStudies, getCase } from "@/data/caseStudies";
import { useLang } from "@/hooks/useLang";
import { useVisit } from "@/hooks/useVisit";
import { useProgress } from "@/context/ProgressContext";
import { useToast } from "@/context/ToastContext";

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (<Card><CardHeader><CardTitle className="text-lg">{title}</CardTitle></CardHeader><CardContent>{children}</CardContent></Card>);
}

export default function CaseDetail() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const { tr, trList } = useLang();
  const { cases, saveCase } = useProgress();
  const { toast } = useToast();
  const c = getCase(id);
  useVisit(c?.title);

  const saved = (c && cases[c.id]?.text) ?? "";
  const [draft, setDraft] = useState(saved);
  const [showModel, setShowModel] = useState(false);
  // load the stored answer whenever another case is opened
  useEffect(() => { setDraft(c ? cases[c.id]?.text ?? "" : ""); setShowModel(false); }, [c?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!c) return <EmptyState text={t("cases.notFound")} />;
  const dirty = draft !== saved;
  const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;
  const idx = caseStudies.findIndex((x) => x.id === c.id);
  const prev = caseStudies[idx - 1], next = caseStudies[idx + 1];
  const updated = cases[c.id]?.updated;

  return (
    <article className="space-y-5">
      <Link to="/cases" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden />{t("cases.all")}</Link>
      <header className="rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white/80">{t("cases.case")} {c.no}<Badge className="bg-white text-primary">{t(`level.${c.level}`)}</Badge></div>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{tr(c.title)}</h1>
      </header>

      <Panel title={t("cases.situation")}><p className="prose-lms">{tr(c.situation)}</p></Panel>
      <Panel title={t("cases.data")}><ul className="list-disc space-y-1 pl-5 text-[15px]">{trList(c.data).map((d) => <li key={d}>{d}</li>)}</ul></Panel>
      <div className="grid gap-5 md:grid-cols-2">
        <Panel title={t("cases.problem")}><p>{tr(c.problem)}</p></Panel>
        <Panel title={t("cases.assignment")}><p>{tr(c.assignment)}</p></Panel>
      </div>
      <Panel title={t("cases.questions")}><ol className="list-decimal space-y-2 pl-5 text-[15px]">{trList(c.questions).map((q) => <li key={q}>{q}</li>)}</ol></Panel>

      <Card className="border-accent/40">
        <CardHeader><CardTitle className="text-lg">{t("cases.answer")}</CardTitle></CardHeader>
        <CardContent>
          <label htmlFor="case-answer" className="sr-only">{t("cases.answer")}</label>
          <textarea id="case-answer" value={draft} onChange={(e) => setDraft(e.target.value)} rows={10} placeholder={t("cases.placeholder")}
            className="w-full rounded-xl border border-border bg-background p-3 text-[15px] leading-6" />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button variant="accent" disabled={!dirty} onClick={() => { saveCase(c.id, draft); toast(t("cases.saved")); }}><Save className="h-4 w-4" aria-hidden />{t("cases.save")}</Button>
            <Button variant="outline" disabled={!draft && !saved} onClick={() => { setDraft(""); saveCase(c.id, ""); }}><Trash2 className="h-4 w-4" aria-hidden />{t("cases.clear")}</Button>
            <span className="text-xs text-muted-foreground">{words} {t("cases.words")}</span>
            {dirty ? <Badge variant="warning">{t("cases.unsaved")}</Badge> : updated ? <span className="text-xs text-muted-foreground">{t("cases.lastSaved")}: {new Date(updated).toLocaleString(i18n.language)}</span> : null}
          </div>
        </CardContent>
      </Card>

      <Panel title={t("cases.criteria")}><ul className="list-disc space-y-1 pl-5 text-[15px]">{trList(c.criteria).map((x) => <li key={x}>{x}</li>)}</ul></Panel>

      <Card>
        <CardHeader><CardTitle className="text-lg">{t("cases.model")}</CardTitle><p className="text-sm text-muted-foreground">{t("cases.modelHint")}</p></CardHeader>
        <CardContent>
          <Button variant="outline" aria-expanded={showModel} onClick={() => setShowModel((v) => !v)}>{showModel ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}{showModel ? t("cases.hideModel") : t("cases.showModel")}</Button>
          {showModel && <div className="prose-lms mt-4 rounded-xl bg-success-soft p-4"><p>{tr(c.modelSolution)}</p></div>}
        </CardContent>
      </Card>

      <nav className="flex justify-between gap-3" aria-label="Case navigation">
        {prev ? <Link to={`/cases/${prev.id}`} className={buttonVariants({ variant: "outline" })}><ArrowLeft className="h-4 w-4" aria-hidden />{t("common.prev")}</Link> : <span />}
        {next ? <Link to={`/cases/${next.id}`} className={buttonVariants()}>{t("common.next")}<ArrowRight className="h-4 w-4" aria-hidden /></Link> : <span />}
      </nav>
    </article>
  );
}
