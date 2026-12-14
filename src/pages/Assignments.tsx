import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Check, ChevronDown, Clock, Library, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { assignments, categoryTemplates, type AssignmentCategory } from "@/data/assignments";
import { useLang } from "@/hooks/useLang";
import { useProgress } from "@/context/ProgressContext";
import { cn } from "@/utils/cn";

const CATS = Object.keys(categoryTemplates) as AssignmentCategory[];
type Status = "all" | "done" | "todo";

export default function Assignments() {
  const { t } = useTranslation();
  const { tr, trList } = useLang();
  const { assignments: done, toggleAssignment } = useProgress();
  const [cat, setCat] = useState<"all" | AssignmentCategory>("all");
  const [status, setStatus] = useState<Status>("all");
  const [open, setOpen] = useState<string[]>([]);

  const totalHours = assignments.reduce((s, a) => s + a.hours, 0);
  const doneHours = assignments.filter((a) => done.includes(a.id)).reduce((s, a) => s + a.hours, 0);
  const list = assignments.filter((a) => (cat === "all" || a.category === cat) && (status === "all" || (status === "done") === done.includes(a.id)));
  const toggleOpen = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const chip = (active: boolean) => cn("min-h-[40px] rounded-full border px-4 text-sm font-semibold transition-colors", active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-muted");

  return (
    <div>
      <PageHeader title={t("assignments.title")} subtitle={t("assignments.subtitle")} icon={<Library className="h-6 w-6" aria-hidden />} />
      <div className="mb-5 rounded-2xl border border-border bg-card p-4 shadow-card">
        <div className="mb-2 flex flex-wrap justify-between gap-2 text-sm font-semibold"><span>{t("assignments.progress")}: {done.length}/{assignments.length}</span><span className="text-muted-foreground">{t("assignments.totalHours", { done: doneHours, total: totalHours })}</span></div>
        <Progress value={(doneHours / totalHours) * 100} label={t("assignments.progress")} />
      </div>

      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label={t("assignments.cat")}>
        <button type="button" aria-pressed={cat === "all"} className={chip(cat === "all")} onClick={() => setCat("all")}>{t("common.all")}</button>
        {CATS.map((c) => <button key={c} type="button" aria-pressed={cat === c} className={chip(cat === c)} onClick={() => setCat(c)}>{t(`assignments.category.${c}`)}</button>)}
      </div>
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="status">
        {(["all", "todo", "done"] as Status[]).map((s) => <button key={s} type="button" aria-pressed={status === s} className={chip(status === s)} onClick={() => setStatus(s)}>{t(`assignments.status.${s}`)}</button>)}
      </div>

      <ul className="space-y-3">
        {list.map((a) => {
          const isDone = done.includes(a.id), isOpen = open.includes(a.id), tpl = categoryTemplates[a.category];
          return (
            <li key={a.id} className={cn("rounded-2xl border bg-card shadow-card", isDone ? "border-success/50" : "border-border")}>
              <div className="flex items-start gap-3 p-4">
                <button type="button" role="checkbox" aria-checked={isDone} aria-label={`${t("assignments.number")} ${a.no}: ${isDone ? t("assignments.undo") : t("assignments.markDone")}`} onClick={() => toggleAssignment(a.id)}
                  className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2", isDone ? "border-success bg-success text-white" : "border-border bg-card")}>{isDone && <Check className="h-5 w-5" aria-hidden />}</button>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs"><span className="font-bold text-accent">{t("assignments.number")} {a.no}</span><Badge variant="muted">{t(`assignments.category.${a.category}`)}</Badge>
                    <span className="inline-flex items-center gap-1 text-muted-foreground"><Clock className="h-3.5 w-3.5" aria-hidden />{a.hours} {t("assignments.hoursWord")}</span>
                    {a.group && <Badge variant="accent"><Users className="h-3 w-3" aria-hidden />{t("assignments.group")}</Badge>}</div>
                  <h2 className={cn("mt-1 font-semibold leading-snug", isDone && "text-muted-foreground")}>{tr(a.topic)}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{tr(a.description)}</p>
                </div>
                <Button variant="ghost" size="icon" aria-expanded={isOpen} aria-label={isOpen ? t("assignments.hide") : t("assignments.show")} onClick={() => toggleOpen(a.id)}><ChevronDown className={cn("h-5 w-5 transition-transform", isOpen && "rotate-180")} aria-hidden /></Button>
              </div>
              {isOpen && (
                <div className="grid gap-4 border-t border-border p-4 text-sm md:grid-cols-2">
                  <div><h3 className="mb-1 font-semibold">{t("assignments.objectives")}</h3><ul className="list-disc space-y-1 pl-5">{trList(tpl.objectives).map((o) => <li key={o}>{o}</li>)}</ul></div>
                  <div><h3 className="mb-1 font-semibold">{t("assignments.outcome")}</h3><p>{tr(tpl.outcome)}</p>
                    <h3 className="mb-1 mt-3 font-semibold">{t("assignments.tools")}</h3><p className="flex flex-wrap gap-1.5">{tpl.tools.map((x) => <Badge key={x}>{x}</Badge>)}</p></div>
                  <div><h3 className="mb-1 font-semibold">{t("assignments.workload")}</h3><p>{a.hours} {t("assignments.hoursWord")}</p></div>
                  <div><h3 className="mb-1 font-semibold">{t("assignments.submission")}</h3><p>{tr(tpl.submission)}</p></div>
                  <div className="md:col-span-2"><Button variant={isDone ? "outline" : "accent"} onClick={() => toggleAssignment(a.id)}><Check className="h-4 w-4" aria-hidden />{isDone ? t("assignments.undo") : t("assignments.markDone")}</Button></div>
                </div>)}
            </li>);
        })}
      </ul>
      {list.length === 0 && <p className="py-10 text-center text-muted-foreground">{t("common.noResults")}</p>}
    </div>
  );
}
