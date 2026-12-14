import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight, Check, FileQuestion, Flag, RotateCcw, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getModule, modules } from "@/data/modules";
import { tests } from "@/data/tests";
import { prepareSession, scoreSession, isCorrect, type Answers, type CountChoice, type PreparedQuestion } from "@/utils/testEngine";
import { useLang } from "@/hooks/useLang";
import { useProgress } from "@/context/ProgressContext";
import { cn } from "@/utils/cn";

type Phase = "setup" | "run" | "done";
const byId = new Map(tests.map((q) => [q.id, q]));
const LETTERS = ["A", "B", "C", "D"];

export default function Tests() {
  const { t, i18n } = useTranslation();
  const { tr, trList } = useLang();
  const { addTestResult, tests: history } = useProgress();
  const [params] = useSearchParams();
  const requested = params.get("module") ?? "all";

  const [phase, setPhase] = useState<Phase>("setup");
  const [scope, setScope] = useState(requested !== "all" && getModule(requested) ? requested : "all");
  const [count, setCount] = useState<CountChoice>(10);
  const [session, setSession] = useState<PreparedQuestion[]>([]);
  const [answers, setAnswers] = useState<Answers>({});
  const [cur, setCur] = useState(0);

  const pool = useMemo(() => (scope === "all" ? tests : tests.filter((q) => q.moduleId === scope)), [scope]);
  const effective = count === "all" ? pool.length : Math.min(count, pool.length);

  const start = () => { setSession(prepareSession(pool, count)); setAnswers({}); setCur(0); setPhase("run"); };
  const finish = () => {
    const r = scoreSession(session, answers, byId);
    addTestResult({ total: r.total, correct: r.correct, percent: r.percent, scope });
    setPhase("done");
  };

  /* ───────── setup ───────── */
  if (phase === "setup") {
    const options: { v: CountChoice; label: string }[] = [{ v: 10, label: t("tests.q10") }, { v: 20, label: t("tests.q20") }, { v: "all", label: `${t("tests.full")} (${pool.length})` }];
    return (
      <div>
        <PageHeader title={t("tests.title")} subtitle={t("tests.subtitle")} icon={<FileQuestion className="h-6 w-6" aria-hidden />} />
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Card>
            <CardHeader><CardTitle className="text-lg">{t("tests.setup")}</CardTitle></CardHeader>
            <CardContent className="space-y-5">
              <fieldset><legend className="mb-2 text-sm font-semibold">{t("tests.number")}</legend>
                <div className="flex flex-wrap gap-2">{options.map((o) => (
                  <button key={String(o.v)} type="button" aria-pressed={count === o.v} onClick={() => setCount(o.v)}
                    className={cn("min-h-[44px] rounded-xl border px-4 text-sm font-semibold", count === o.v ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-muted")}>{o.label}</button>))}</div></fieldset>
              <div><label htmlFor="scope" className="mb-2 block text-sm font-semibold">{t("tests.scope")}</label>
                <select id="scope" value={scope} onChange={(e) => setScope(e.target.value)} className="min-h-[44px] w-full rounded-xl border border-border bg-card px-3 text-sm">
                  <option value="all">{t("tests.allModules")}</option>{modules.map((m) => <option key={m.id} value={m.id}>{m.order}. {tr(m.title)}</option>)}</select></div>
              <p className="text-sm text-muted-foreground">{t("tests.available", { n: pool.length })} → <b>{effective}</b></p>
              <Button size="lg" onClick={start} disabled={pool.length === 0}>{t("tests.start")}<ArrowRight className="h-4 w-4" aria-hidden /></Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-lg">{t("tests.history")}</CardTitle></CardHeader>
            <CardContent>
              {history.length === 0 ? <p className="text-sm text-muted-foreground">{t("tests.noHistory")}</p> : (
                <ul className="divide-y divide-border">{[...history].reverse().slice(0, 6).map((h) => (
                  <li key={h.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                    <span><span className="block font-medium">{new Date(h.date).toLocaleDateString(i18n.language)}</span><span className="text-xs text-muted-foreground">{h.scope === "all" ? t("tests.scopeAll") : tr(getModule(h.scope)?.title)}</span></span>
                    <Badge variant={h.percent >= 70 ? "success" : h.percent >= 50 ? "warning" : "danger"}>{h.correct}/{h.total} · {h.percent}%</Badge>
                  </li>))}</ul>)}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  /* ───────── results ───────── */
  if (phase === "done") {
    const r = scoreSession(session, answers, byId);
    const msg = r.percent >= 85 ? t("tests.excellent") : r.percent >= 60 ? t("tests.good") : t("tests.keepGoing");
    return (
      <div className="space-y-6">
        <PageHeader title={t("tests.yourScore")} icon={<Flag className="h-6 w-6" aria-hidden />} />
        <Card><CardContent className="flex flex-col items-center gap-3 p-8 text-center">
          <p className="text-6xl font-bold text-primary">{r.percent}%</p>
          <p className="text-lg font-semibold">{t("tests.result", { c: r.correct, t: r.total })}</p>
          <Progress value={r.percent} className="max-w-md" label={t("tests.yourScore")} />
          <p className="text-muted-foreground">{msg}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Button onClick={start}><RotateCcw className="h-4 w-4" aria-hidden />{t("tests.restart")}</Button>
            <Button variant="outline" onClick={() => setPhase("setup")}>{t("tests.newTest")}</Button>
          </div>
        </CardContent></Card>

        <section><h2 className="mb-3 text-xl font-bold">{t("tests.review")}</h2>
          <ol className="space-y-3">{session.map((p, i) => {
            const q = byId.get(p.id)!; const chosen = answers[p.id]; const ok = isCorrect(q, chosen);
            const opts = trList(q.options);
            return (
              <li key={p.id} className="rounded-2xl border border-border bg-card p-4 shadow-card">
                <div className="flex items-start gap-3"><span className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white", ok ? "bg-success" : "bg-danger")}>{ok ? <Check className="h-4 w-4" aria-hidden /> : <X className="h-4 w-4" aria-hidden />}</span>
                  <div className="text-sm"><p className="font-semibold">{i + 1}. {tr(q.question)}</p>
                    <p className="mt-1"><span className="text-muted-foreground">{t("tests.yourChoice")}:</span> {chosen === undefined ? t("tests.noAnswer") : opts[chosen]}</p>
                    {!ok && <p><span className="text-muted-foreground">{t("tests.rightAnswer")}:</span> <b>{opts[q.correct]}</b></p>}
                    <p className="mt-1 text-muted-foreground">{tr(q.explanation)}</p></div></div>
              </li>);
          })}</ol></section>
      </div>
    );
  }

  /* ───────── running ───────── */
  const p = session[cur];
  const q = byId.get(p.id)!;
  const chosen = answers[p.id];
  const answered = chosen !== undefined;
  const opts = trList(q.options);
  const answeredCount = session.filter((s) => answers[s.id] !== undefined).length;
  const left = session.length - answeredCount;
  const choose = (displayIdx: number) => { if (!answered) setAnswers((a) => ({ ...a, [p.id]: p.order[displayIdx] })); };

  return (
    <div>
      <PageHeader title={t("tests.title")} icon={<FileQuestion className="h-6 w-6" aria-hidden />} />
      <div className="mb-4">
        <div className="mb-1 flex items-center justify-between text-sm font-semibold"><span>{t("tests.question", { n: cur + 1, total: session.length })}</span><span className="text-muted-foreground">{t("tests.answered", { n: answeredCount })}</span></div>
        <Progress value={(answeredCount / session.length) * 100} label={t("tests.answered", { n: answeredCount })} />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
        <Card><CardContent className="p-5 sm:p-6">
          <h2 className="text-xl font-semibold leading-snug">{tr(q.question)}</h2>
          <div className="mt-5 space-y-3" role="group" aria-label={tr(q.question)}>
            {p.order.map((orig, d) => {
              const isRight = orig === q.correct, isChosen = chosen === orig;
              return (
                <button key={orig} type="button" disabled={answered} aria-pressed={isChosen} onClick={() => choose(d)}
                  className={cn("flex min-h-[52px] w-full items-center gap-3 rounded-xl border p-3 text-left text-[15px] transition-colors",
                    !answered && "border-border bg-card hover:border-accent hover:bg-accent-soft",
                    answered && isRight && "border-success bg-success-soft",
                    answered && isChosen && !isRight && "border-danger bg-danger-soft",
                    answered && !isRight && !isChosen && "border-border bg-card opacity-70")}>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold">{LETTERS[d]}</span>
                  <span className="flex-1">{opts[orig]}</span>
                  {answered && isRight && <Check className="h-5 w-5 text-success" aria-label={t("tests.rightAnswer")} />}
                  {answered && isChosen && !isRight && <X className="h-5 w-5 text-danger" aria-label={t("tests.yourChoice")} />}
                </button>);
            })}
          </div>
          {answered && (
            <div role="status" className={cn("mt-5 rounded-xl p-4 text-sm", isCorrect(q, chosen) ? "bg-success-soft" : "bg-danger-soft")}>
              <p className="font-bold">{isCorrect(q, chosen) ? t("tests.correct") : t("tests.wrong")}</p>
              {!isCorrect(q, chosen) && <p className="mt-1"><span className="text-muted-foreground">{t("tests.rightAnswer")}:</span> <b>{opts[q.correct]}</b></p>}
              <p className="mt-1"><b>{t("tests.explanation")}:</b> {tr(q.explanation)}</p>
            </div>)}
          <div className="mt-6 flex flex-wrap justify-between gap-3">
            <Button variant="outline" disabled={cur === 0} onClick={() => setCur((c) => c - 1)}><ArrowLeft className="h-4 w-4" aria-hidden />{t("tests.prev")}</Button>
            <div className="flex gap-3">
              {cur < session.length - 1 && <Button onClick={() => setCur((c) => c + 1)}>{t("tests.next")}<ArrowRight className="h-4 w-4" aria-hidden /></Button>}
              <Button variant={cur === session.length - 1 || left === 0 ? "accent" : "outline"} onClick={finish}><Flag className="h-4 w-4" aria-hidden />{left > 0 ? t("tests.finishLeft", { n: left }) : t("tests.finish")}</Button>
            </div>
          </div>
        </CardContent></Card>

        <aside aria-label={t("tests.navigation")}>
          <Card><CardHeader><CardTitle className="text-sm">{t("tests.navigation")}</CardTitle></CardHeader>
            <CardContent><div className="grid grid-cols-5 gap-2">{session.map((s, i) => {
              const a = answers[s.id]; const qq = byId.get(s.id)!;
              return (<button key={s.id} type="button" aria-label={`${i + 1}`} aria-current={i === cur ? "step" : undefined} onClick={() => setCur(i)}
                className={cn("flex h-10 items-center justify-center rounded-lg border text-sm font-semibold",
                  i === cur && "ring-2 ring-primary ring-offset-1",
                  a === undefined ? "border-border bg-card" : isCorrect(qq, a) ? "border-success bg-success-soft text-success" : "border-danger bg-danger-soft text-danger")}>{i + 1}</button>);
            })}</div></CardContent></Card>
        </aside>
      </div>
    </div>
  );
}
