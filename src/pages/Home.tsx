import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Clock, GraduationCap, Layers, PlayCircle, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { HeroIllustration } from "@/components/HeroIllustration";
import { VideoCard } from "@/components/VideoCard";
import { moduleIcons } from "@/components/moduleIcons";
import { course, outcomes } from "@/data/course";
import { modules } from "@/data/modules";
import { resources } from "@/data/resources";
import { videos } from "@/data/videos";
import { useLang } from "@/hooks/useLang";
import { useProgress } from "@/context/ProgressContext";
import { cn } from "@/utils/cn";

const QUICK = [
  ["/modules", "modules"], ["/videos", "videos"], ["/scenarios", "scenarios"], ["/cases", "cases"],
  ["/tests", "tests"], ["/assignments", "assignments"], ["/resources", "resources"], ["/progress", "progress"],
] as const;

export default function Home() {
  const { t } = useTranslation();
  const { tr, trList, lang } = useLang();
  const { stats, modules: done, visits } = useProgress();
  const featured = videos[0];
  const recent = [...resources].sort((a, b) => b.added.localeCompare(a.added)).slice(0, 4);
  const last = visits[0];

  const statItems = [
    { v: course.ects, l: t("home.ects") }, { v: course.totalHours, l: t("home.hours") },
    { v: course.semester, l: t("home.semester") }, { v: course.formats, l: t("home.formats") },
  ];

  return (
    <div className="space-y-10">
      {/* hero */}
      <section className="overflow-hidden rounded-2xl bg-primary text-primary-foreground shadow-card">
        <div className="grid items-center gap-6 p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Badge className="bg-white/15 text-white">{t("home.badge")} · {course.code}</Badge>
            <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">{t("home.heroTitle")}</h1>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-white/85">{t("home.heroText")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/modules" className={cn(buttonVariants({ variant: "accent", size: "lg" }))}>{t("home.start")}<ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link to="/videos" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-white/30 bg-transparent text-white hover:bg-white/10")}><PlayCircle className="h-4 w-4" aria-hidden />{t("home.watchVideo")}</Link>
            </div>
          </div>
          <HeroIllustration className="mx-auto hidden w-full max-w-md sm:block" />
        </div>
        <dl className="grid grid-cols-2 border-t border-white/15 sm:grid-cols-4">
          {statItems.map((s) => (
            <div key={s.l} className="border-white/15 p-4 text-center sm:border-r last:border-r-0">
              <dt className="sr-only">{s.l}</dt>
              <dd><span className="block text-3xl font-bold">{s.v}</span><span className="text-xs text-white/75">{s.l}</span></dd>
            </div>
          ))}
        </dl>
        <p className="border-t border-white/15 px-6 py-3 text-center text-xs text-white/75">{t("home.formatsText")}</p>
      </section>

      {/* outcomes + progress */}
      <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Target className="h-5 w-5 text-accent" aria-hidden />{t("home.outcomesTitle")}</CardTitle><p className="text-sm text-muted-foreground">{t("home.outcomesSub")}</p></CardHeader>
          <CardContent><ul className="grid gap-2 sm:grid-cols-2">{trList(outcomes).map((o) => (<li key={o} className="flex gap-2 rounded-xl bg-muted/60 p-3 text-sm"><GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />{o}</li>))}</ul></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-lg">{t("home.progressTitle")}</CardTitle><p className="text-xs text-muted-foreground">{t("home.progressHint")}</p></CardHeader>
          <CardContent className="space-y-4">
            <div><div className="mb-1 flex justify-between text-sm font-semibold"><span>{t("progress.overall")}</span><span>{stats.overall}%</span></div><Progress value={stats.overall} label={t("progress.overall")} /></div>
            <dl className="grid grid-cols-2 gap-2 text-sm">
              <div className="rounded-xl bg-muted/60 p-3"><dt className="text-xs text-muted-foreground">{t("progress.modules")}</dt><dd className="font-bold">{stats.modulesDone}/{stats.modulesTotal}</dd></div>
              <div className="rounded-xl bg-muted/60 p-3"><dt className="text-xs text-muted-foreground">{t("progress.testBest")}</dt><dd className="font-bold">{stats.bestTest}%</dd></div>
            </dl>
            {last && (<div className="rounded-xl border border-border p-3 text-sm"><p className="text-xs text-muted-foreground">{t("home.continue")}</p><Link className="font-semibold text-primary hover:underline" to={last.path}>{tr(last.title)}</Link></div>)}
            <Link to="/progress" className={cn(buttonVariants({ variant: "soft" }), "w-full")}>{t("home.details")}</Link>
          </CardContent>
        </Card>
      </section>

      {/* modules */}
      <section>
        <div className="mb-4 flex items-end justify-between gap-3"><div><h2 className="text-xl font-bold">{t("home.modulesTitle")}</h2><p className="text-sm text-muted-foreground">{t("home.modulesSub")}</p></div><Link to="/modules" className="text-sm font-semibold text-primary hover:underline">{t("home.viewAll")}</Link></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.slice(0, 6).map((m) => {
            const Icon = moduleIcons[m.icon];
            return (
              <Link key={m.id} to={`/modules/${m.id}`} className="group rounded-2xl border border-border bg-card p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className="mb-3 flex items-center justify-between"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary"><Icon className="h-5 w-5" aria-hidden /></span>{done.includes(m.id) && <Badge variant="success">✓</Badge>}</div>
                <p className="text-xs font-semibold text-accent">{t("modules.module")} {m.order} · {m.syllabus.join(", ")}</p>
                <h3 className="mt-1 font-semibold leading-snug group-hover:text-primary">{tr(m.title)}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{tr(m.summary)}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* featured video + recent resources */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div><h2 className="mb-3 text-xl font-bold">{t("home.featuredTitle")}</h2><VideoCard video={featured} /></div>
        <div>
          <h2 className="mb-3 text-xl font-bold">{t("home.recentTitle")}</h2>
          <Card><CardContent className="divide-y divide-border p-2">
            {recent.map((r) => (
              <Link key={r.id} to="/resources" className="flex items-start gap-3 rounded-xl p-3 hover:bg-muted/60">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <span><span className="block text-sm font-semibold">{tr(r.title)}</span><span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3 w-3" aria-hidden />{r.added}</span></span>
              </Link>
            ))}
          </CardContent></Card>
        </div>
      </section>

      {/* quick nav */}
      <section>
        <h2 className="mb-3 text-xl font-bold">{t("home.quickTitle")}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {QUICK.map(([to, key]) => (<Link key={to} to={to} lang={lang} className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold shadow-card transition hover:border-accent hover:text-primary">{t(`nav.${key}`)}</Link>))}
        </div>
      </section>
    </div>
  );
}
