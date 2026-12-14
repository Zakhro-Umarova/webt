import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { BookOpen, Check } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { moduleIcons } from "@/components/moduleIcons";
import { modules } from "@/data/modules";
import { syllabusPlan } from "@/data/course";
import { useLang } from "@/hooks/useLang";
import { useProgress } from "@/context/ProgressContext";

export default function Modules() {
  const { t } = useTranslation();
  const { tr } = useLang();
  const { modules: done } = useProgress();
  const groups = [
    { title: t("modules.lectures"), items: syllabusPlan.lectures },
    { title: t("modules.practical"), items: syllabusPlan.practical },
    { title: t("modules.labs"), items: syllabusPlan.labs },
  ];
  return (
    <div>
      <PageHeader title={t("modules.title")} subtitle={t("modules.subtitle")} icon={<BookOpen className="h-6 w-6" aria-hidden />} />
      <div className="grid gap-4 md:grid-cols-2">
        {modules.map((m) => {
          const Icon = moduleIcons[m.icon];
          const isDone = done.includes(m.id);
          return (
            <Link key={m.id} to={`/modules/${m.id}`} className="group flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lg">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary"><Icon className="h-6 w-6" aria-hidden /></span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-2 text-xs font-semibold text-accent">{t("modules.module")} {m.order}{m.syllabus.map((s) => <Badge key={s} variant="muted">{s}</Badge>)}{isDone && <Badge variant="success"><Check className="h-3 w-3" aria-hidden />{t("modules.done")}</Badge>}</span>
                <span className="mt-1 block font-semibold leading-snug group-hover:text-primary">{tr(m.title)}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{tr(m.summary)}</span>
              </span>
            </Link>
          );
        })}
      </div>

      <h2 className="mb-3 mt-10 text-xl font-bold">{t("modules.syllabusTitle")}</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        {groups.map((g) => (
          <Card key={g.title}>
            <CardHeader><CardTitle>{g.title}</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {g.items.map((it) => (
                <Link key={it.code} to={`/modules/${it.moduleId}`} className="flex items-start gap-3 rounded-xl p-2 text-sm hover:bg-muted/60">
                  <Badge>{it.code}</Badge><span>{tr(it.title)}<span className="ml-1 text-xs text-muted-foreground">(2 {t("common.hoursShort")})</span></span>
                </Link>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
