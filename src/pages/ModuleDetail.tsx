import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight, Check, ExternalLink, FileQuestion, Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ModuleDiagram } from "@/components/ModuleDiagram";
import { VideoCard } from "@/components/VideoCard";
import { EmptyState } from "@/components/EmptyState";
import { moduleIcons } from "@/components/moduleIcons";
import { getModule, modules } from "@/data/modules";
import { getResource } from "@/data/resources";
import { videos } from "@/data/videos";
import { useLang } from "@/hooks/useLang";
import { useVisit } from "@/hooks/useVisit";
import { useProgress } from "@/context/ProgressContext";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/utils/cn";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (<section className="mt-8"><h2 className="mb-3 text-xl font-bold">{title}</h2>{children}</section>);
}

export default function ModuleDetail() {
  const { id } = useParams();
  const { t } = useTranslation();
  const { tr, trList } = useLang();
  const { modules: done, toggleModule } = useProgress();
  const { toast } = useToast();
  const mod = getModule(id);
  useVisit(mod?.title);
  if (!mod) return <EmptyState text={t("modules.notFound")} />;

  const Icon = moduleIcons[mod.icon];
  const isDone = done.includes(mod.id);
  const idx = modules.findIndex((m) => m.id === mod.id);
  const prev = modules[idx - 1], next = modules[idx + 1];
  const relVideos = videos.filter((v) => v.moduleId === mod.id);
  const relRes = mod.resourceIds.map(getResource).filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <article>
      <Link to="/modules" className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden />{t("nav.modules")}</Link>
      <header className="rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white/80"><Icon className="h-4 w-4" aria-hidden />{t("modules.module")} {mod.order}<span aria-hidden>·</span>{t("modules.syllabus")}: {mod.syllabus.join(", ")}</div>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{tr(mod.title)}</h1>
        <p className="mt-2 max-w-3xl text-white/85">{tr(mod.summary)}</p>
        <Button className="mt-5" variant={isDone ? "accent" : "outline"} aria-pressed={isDone}
          onClick={() => { toggleModule(mod.id); if (!isDone) toast(t("modules.done")); }}>
          <Check className="h-4 w-4" aria-hidden />{isDone ? t("modules.done") : t("modules.markDone")}
        </Button>
      </header>

      <Section title={t("modules.objectives")}>
        <ul className="grid gap-2 sm:grid-cols-3">{trList(mod.objectives).map((o) => (<li key={o} className="rounded-xl border border-border bg-card p-4 text-sm shadow-card">{o}</li>))}</ul>
      </Section>

      <Section title={t("modules.intro")}><div className="prose-lms rounded-2xl bg-accent-soft p-5"><p>{tr(mod.intro)}</p></div></Section>

      <Section title={t("modules.theory")}>
        <div className="space-y-4">{mod.theory.map((s, i) => (
          <Card key={i}><CardHeader><CardTitle className="text-lg"><span className="mr-2 text-accent">{i + 1}.</span>{tr(s.heading)}</CardTitle></CardHeader><CardContent className="prose-lms"><p>{tr(s.body)}</p></CardContent></Card>
        ))}</div>
      </Section>

      <Section title={t("modules.diagram")}><Card><CardContent className="p-5"><ModuleDiagram diagram={mod.diagram} /></CardContent></Card></Section>

      <Section title={t("modules.concepts")}>
        <dl className="grid gap-3 sm:grid-cols-2">{mod.concepts.map((c, i) => (
          <div key={i} className="rounded-xl border border-border bg-card p-4 shadow-card"><dt className="font-semibold text-primary">{tr(c.term)}</dt><dd className="mt-1 text-sm text-muted-foreground">{tr(c.definition)}</dd></div>
        ))}</dl>
      </Section>

      <Section title={t("modules.examples")}>
        <div className="grid gap-3 sm:grid-cols-2">{mod.examples.map((e, i) => (
          <div key={i} className="rounded-xl border-l-4 border-accent bg-card p-4 shadow-card"><h3 className="font-semibold">{tr(e.title)}</h3><p className="mt-1 text-sm text-muted-foreground">{tr(e.text)}</p></div>
        ))}</div>
      </Section>

      <Section title={t("modules.applications")}>
        <ul className="list-disc space-y-1 pl-5 text-[15px]">{trList(mod.applications).map((a) => <li key={a}>{a}</li>)}</ul>
      </Section>

      <Section title={t("modules.takeaways")}>
        <ul className="space-y-2">{trList(mod.takeaways).map((k) => (<li key={k} className="flex gap-2 rounded-xl bg-success-soft p-3 text-sm text-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />{k}</li>))}</ul>
      </Section>

      <Section title={t("modules.selfAssessment")}>
        <ol className="space-y-2">{trList(mod.selfAssessment).map((q, i) => (<li key={q} className="flex gap-3 rounded-xl border border-border bg-card p-4 text-sm shadow-card"><Lightbulb className="h-4 w-4 shrink-0 text-warning" aria-hidden /><span><b className="mr-1">{i + 1}.</b>{q}</span></li>))}</ol>
        <Link to={`/tests?module=${mod.id}`} className={cn(buttonVariants({ variant: "accent" }), "mt-4")}><FileQuestion className="h-4 w-4" aria-hidden />{t("modules.testYourself")}</Link>
      </Section>

      {relVideos.length > 0 && (<Section title={t("modules.relatedVideos")}><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{relVideos.map((v) => <VideoCard key={v.id} video={v} />)}</div></Section>)}

      {relRes.length > 0 && (
        <Section title={t("modules.relatedResources")}>
          <Card><CardContent className="divide-y divide-border p-2">{relRes.map((r) => (
            <div key={r.id} className="flex items-center justify-between gap-3 p-3">
              <div><p className="text-sm font-semibold">{tr(r.title)}</p><p className="text-xs text-muted-foreground">{r.source}</p></div>
              {r.url ? (<a href={r.url} target="_blank" rel="noopener noreferrer" aria-label={`${tr(r.title)} (${t("common.external")})`} className={buttonVariants({ variant: "outline", size: "sm" })}>{t("resources.visit")}<ExternalLink className="h-3.5 w-3.5" aria-hidden /></a>) : <Badge variant="muted">{t("resources.offline")}</Badge>}
            </div>
          ))}</CardContent></Card>
        </Section>
      )}

      <nav className="mt-10 flex justify-between gap-3" aria-label="Module navigation">
        {prev ? <Link to={`/modules/${prev.id}`} className={buttonVariants({ variant: "outline" })}><ArrowLeft className="h-4 w-4" aria-hidden />{t("common.prev")}</Link> : <span />}
        {next ? <Link to={`/modules/${next.id}`} className={buttonVariants({ variant: "default" })}>{t("common.next")}<ArrowRight className="h-4 w-4" aria-hidden /></Link> : <span />}
      </nav>
    </article>
  );
}
