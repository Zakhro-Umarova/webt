import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Bookmark, BookmarkCheck, BookOpen, ExternalLink, Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { resources, type ResourceType } from "@/data/resources";
import { useLang } from "@/hooks/useLang";
import { useProgress } from "@/context/ProgressContext";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/utils/cn";

const TYPES: ("all" | ResourceType)[] = ["all", "book", "documentation", "platform", "tutorial", "article", "reference"];

export default function Resources() {
  const { t } = useTranslation();
  const { tr } = useLang();
  const { bookmarks, toggleBookmark } = useProgress();
  const { toast } = useToast();
  const [q, setQ] = useState("");
  const [type, setType] = useState<"all" | ResourceType>("all");
  const [onlySaved, setOnlySaved] = useState(false);

  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    return resources.filter((r) => (type === "all" || r.type === type) && (!onlySaved || bookmarks.includes(r.id)) &&
      (!n || `${tr(r.title)} ${tr(r.description)} ${r.source}`.toLowerCase().includes(n)));
  }, [q, type, onlySaved, bookmarks, tr]);

  const chip = (a: boolean) => cn("min-h-[40px] rounded-full border px-4 text-sm font-semibold", a ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-muted");

  return (
    <div>
      <PageHeader title={t("resources.title")} subtitle={t("resources.subtitle")} icon={<BookOpen className="h-6 w-6" aria-hidden />} />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1"><span className="sr-only">{t("resources.search")}</span><Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("resources.search")} className="min-h-[44px] w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm" /></label>
        <button type="button" aria-pressed={onlySaved} onClick={() => setOnlySaved((v) => !v)} className={cn(chip(onlySaved), "inline-flex items-center justify-center gap-2")}><BookmarkCheck className="h-4 w-4" aria-hidden />{t("resources.onlyBookmarks")} ({bookmarks.length})</button>
      </div>
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="type">
        {TYPES.map((x) => <button key={x} type="button" aria-pressed={type === x} className={chip(type === x)} onClick={() => setType(x)}>{t(`resources.type.${x}`)}</button>)}
      </div>

      {list.length === 0 ? <EmptyState text={t("common.noResults")} /> : (
        <ul className="grid gap-4 md:grid-cols-2">{list.map((r) => {
          const saved = bookmarks.includes(r.id);
          return (
            <li key={r.id} className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card">
              <div className="flex flex-wrap items-center gap-2"><Badge>{t(`resources.type.${r.type}`)}</Badge>{r.syllabus && <Badge variant="accent">{t("resources.syllabusRef")}</Badge>}
                <button type="button" aria-pressed={saved} aria-label={saved ? t("resources.bookmarked") : t("resources.bookmark")} onClick={() => { toggleBookmark(r.id); toast(saved ? t("resources.bookmark") : t("resources.bookmarked")); }}
                  className={cn("ml-auto flex h-10 w-10 items-center justify-center rounded-lg hover:bg-muted", saved && "text-accent")}>{saved ? <BookmarkCheck className="h-5 w-5" aria-hidden /> : <Bookmark className="h-5 w-5" aria-hidden />}</button></div>
              <h2 className="mt-1 font-semibold leading-snug">{tr(r.title)}</h2>
              <p className="text-xs text-muted-foreground">{r.source}</p>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{tr(r.description)}</p>
              <div className="mt-4">{r.url ? (
                <a href={r.url} target="_blank" rel="noopener noreferrer" aria-label={`${tr(r.title)} (${t("common.external")})`} className={buttonVariants({ variant: "outline", size: "sm" })}>{t("resources.visit")}<ExternalLink className="h-3.5 w-3.5" aria-hidden /></a>
              ) : <Badge variant="muted">{t("resources.offline")}</Badge>}</div>
            </li>);
        })}</ul>)}
    </div>
  );
}
