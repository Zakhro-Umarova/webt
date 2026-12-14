import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { BarChart3, Bookmark, History,  Trash2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress as Bar } from "@/components/ui/progress";
import { getModule } from "@/data/modules";
import { getResource } from "@/data/resources";
import { useLang } from "@/hooks/useLang";
import { useProgress } from "@/context/ProgressContext";
import { useToast } from "@/context/ToastContext";

export default function ProgressPage() {
  const { t, i18n } = useTranslation();
  const { tr } = useLang();
  const { stats, bookmarks, visits, tests, resetAll } = useProgress();
  const { toast } = useToast();
  const [confirm, setConfirm] = useState(false);
  const saved = bookmarks.map(getResource).filter((r): r is NonNullable<typeof r> => Boolean(r));

  const cards = [
    { l: t("progress.modules"), v: `${stats.modulesDone}/${stats.modulesTotal}`, p: (stats.modulesDone / stats.modulesTotal) * 100 },
    { l: t("progress.assignments"), v: `${stats.assignmentsDone}/${stats.assignmentsTotal}`, p: (stats.assignmentsDone / stats.assignmentsTotal) * 100 },
    { l: t("progress.cases"), v: `${stats.casesDone}/${stats.casesTotal}`, p: (stats.casesDone / stats.casesTotal) * 100 },
    { l: t("progress.testBest"), v: `${stats.bestTest}%`, p: stats.bestTest },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title={t("progress.title")} subtitle={t("progress.subtitle")} icon={<BarChart3 className="h-6 w-6" aria-hidden />} />

      <Card><CardContent className="p-6">
        <div className="mb-2 flex items-end justify-between"><h2 className="text-lg font-bold">{t("progress.overall")}</h2><span className="text-4xl font-bold text-primary">{stats.overall}%</span></div>
        <Bar value={stats.overall} className="h-3" label={t("progress.overall")} />
        <p className="mt-2 text-xs text-muted-foreground">{t("progress.overallNote")}</p>
      </CardContent></Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cards.map((c) => (
        <Card key={c.l}><CardContent className="p-5"><p className="text-sm text-muted-foreground">{c.l}</p><p className="mt-1 text-2xl font-bold">{c.v}</p><Bar value={c.p} className="mt-3" label={c.l} /></CardContent></Card>))}</div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card><CardHeader><CardTitle className="text-lg">{t("progress.tests")}</CardTitle></CardHeader><CardContent>
          {tests.length === 0 ? (<div><p className="text-sm text-muted-foreground">{t("progress.noTests")}</p><Link to="/tests" className={`${buttonVariants({ variant: "accent", size: "sm" })} mt-3`}>{t("progress.goTest")}</Link></div>) : (<>
            <dl className="mb-3 grid grid-cols-3 gap-2 text-center text-sm">
              <div className="rounded-xl bg-muted/60 p-2"><dt className="text-xs text-muted-foreground">{t("progress.attempts")}</dt><dd className="font-bold">{stats.attempts}</dd></div>
              <div className="rounded-xl bg-muted/60 p-2"><dt className="text-xs text-muted-foreground">{t("progress.testBest")}</dt><dd className="font-bold">{stats.bestTest}%</dd></div>
              <div className="rounded-xl bg-muted/60 p-2"><dt className="text-xs text-muted-foreground">{t("progress.testAverage")}</dt><dd className="font-bold">{stats.averageTest}%</dd></div>
            </dl>
            <ul className="divide-y divide-border">{[...tests].reverse().slice(0, 6).map((h) => (
              <li key={h.id} className="flex items-center justify-between gap-2 py-2 text-sm"><span>{new Date(h.date).toLocaleDateString(i18n.language)} <span className="text-xs text-muted-foreground">· {h.scope === "all" ? t("tests.scopeAll") : tr(getModule(h.scope)?.title)}</span></span>
                <Badge variant={h.percent >= 70 ? "success" : h.percent >= 50 ? "warning" : "danger"}>{h.correct}/{h.total}</Badge></li>))}</ul></>)}
        </CardContent></Card>

        <Card><CardHeader><CardTitle className="flex items-center gap-2 text-lg"><History className="h-5 w-5" aria-hidden />{t("progress.recent")}</CardTitle></CardHeader><CardContent>
          {visits.length === 0 ? (<div><p className="text-sm text-muted-foreground">{t("progress.noRecent")}</p><Link to="/modules" className={`${buttonVariants({ variant: "soft", size: "sm" })} mt-3`}>{t("progress.goModules")}</Link></div>) : (
            <ul className="divide-y divide-border">{visits.map((v) => (<li key={v.path}><Link to={v.path} className="block py-2 text-sm font-medium text-primary hover:underline">{tr(v.title)}</Link></li>))}</ul>)}
        </CardContent></Card>
      </div>

      <Card><CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Bookmark className="h-5 w-5" aria-hidden />{t("progress.saved")}</CardTitle></CardHeader><CardContent>
        {saved.length === 0 ? <p className="text-sm text-muted-foreground">{t("progress.noSaved")}</p> : (
          <ul className="grid gap-2 sm:grid-cols-2">{saved.map((r) => (<li key={r.id} className="rounded-xl border border-border p-3 text-sm"><p className="font-semibold">{tr(r.title)}</p><p className="text-xs text-muted-foreground">{r.source}</p>
            {r.url && <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-primary hover:underline">{t("resources.visit")} ↗ <span className="sr-only">({t("common.external")})</span></a>}</li>))}</ul>)}
      </CardContent></Card>

      <Card className="border-accent/40 bg-accent-soft/50"><CardContent className="space-y-3 p-5">
        {/* <h2 className="flex items-center gap-2 font-bold"><ShieldCheck className="h-5 w-5 text-accent" aria-hidden />{t("progress.privacyTitle")}</h2> */}
        {/* <p className="text-sm">{t("app.privacy")}</p> */}
        {!confirm ? <Button variant="outline" onClick={() => setConfirm(true)}><Trash2 className="h-4 w-4" aria-hidden />{t("progress.reset")}</Button> : (
          <div role="alert" className="rounded-xl bg-danger-soft p-3 text-sm"><p>{t("progress.resetWarn")}</p>
            <div className="mt-3 flex gap-2"><Button className="bg-danger text-white hover:bg-danger/90" onClick={() => { resetAll(); setConfirm(false); toast(t("progress.resetDone")); }}>{t("progress.resetSure")}</Button><Button variant="outline" onClick={() => setConfirm(false)}>{t("progress.cancel")}</Button></div></div>)}
      </CardContent></Card>
    </div>
  );
}
