import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Clock, PlayCircle, Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { VideoPlayer } from "@/components/VideoPlayer";
import { VideoCard } from "@/components/VideoCard";
import { EmptyState } from "@/components/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { modules } from "@/data/modules";
import { getVideo, videos } from "@/data/videos";
import { LANGS } from "@/types";
import { useLang } from "@/hooks/useLang";
import { useVisit } from "@/hooks/useVisit";

const PROVIDERS = ["youtube", "vimeo", "mp4", "local"] as const;
const selectCls = "min-h-[44px] rounded-xl border border-border bg-card px-3 text-sm";

export default function Videos() {
  const { id } = useParams();
  const { t } = useTranslation();
  const { tr } = useLang();
  const current = getVideo(id);
  useVisit(current?.title);

  const [q, setQ] = useState("");
  const [mod, setMod] = useState("all");
  const [lang, setLang] = useState("all");
  const [prov, setProv] = useState("all");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return videos.filter((v) =>
      (mod === "all" || v.moduleId === mod) && (lang === "all" || v.language === lang) && (prov === "all" || v.provider === prov) &&
      (!needle || `${tr(v.title)} ${tr(v.description)}`.toLowerCase().includes(needle)));
  }, [q, mod, lang, prov, tr]);

  const recommended = current
    ? [...videos.filter((v) => v.id !== current.id && v.moduleId === current.moduleId), ...videos.filter((v) => v.id !== current.id && v.moduleId !== current.moduleId)].slice(0, 3)
    : [];
  const curMod = current ? modules.find((m) => m.id === current.moduleId) : undefined;
  const reset = () => { setQ(""); setMod("all"); setLang("all"); setProv("all"); };

  return (
    <div>
      <PageHeader title={t("videos.title")} subtitle={t("videos.subtitle")} icon={<PlayCircle className="h-6 w-6" aria-hidden />} />

      {id && !current && <EmptyState text={t("videos.notFound")} />}

      {current && (
        <section className="mb-10" aria-label={t("videos.watching")}>
          <Link to="/videos" className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden />{t("videos.gallery")}</Link>
          <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div>
              <VideoPlayer video={current} />
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Badge variant="accent">{t(`lang.${current.language}`)}</Badge>
                {current.sample && <Badge variant="warning">{t("videos.sample")}</Badge>}
                <Badge variant="muted">{t(`videos.provider.${current.provider}`)}</Badge>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3.5 w-3.5" aria-hidden />{current.duration}</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold">{tr(current.title)}</h2>
              <p className="mt-2 text-muted-foreground">{tr(current.description)}</p>
              {curMod && <Link to={`/modules/${curMod.id}`} className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">{t("videos.module")}: {tr(curMod.title)}</Link>}
            </div>
            <aside aria-label={t("videos.recommended")}>
              <h3 className="mb-3 font-bold">{t("videos.recommended")}</h3>
              <div className="space-y-4">{recommended.map((v) => <VideoCard key={v.id} video={v} />)}</div>
            </aside>
          </div>
        </section>
      )}

      <section aria-label={t("videos.gallery")}>
        <h2 className="mb-3 text-xl font-bold">{t("videos.gallery")} <span className="text-sm font-medium text-muted-foreground">({filtered.length})</span></h2>
        <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <label className="relative"><span className="sr-only">{t("videos.search")}</span><Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("videos.search")} className={`${selectCls} w-full pl-9`} /></label>
          <select aria-label={t("videos.module")} value={mod} onChange={(e) => setMod(e.target.value)} className={selectCls}><option value="all">{t("videos.allModules")}</option>{modules.map((m) => <option key={m.id} value={m.id}>{m.order}. {tr(m.title)}</option>)}</select>
          <select aria-label={t("videos.language")} value={lang} onChange={(e) => setLang(e.target.value)} className={selectCls}><option value="all">{t("videos.allLanguages")}</option>{LANGS.map((l) => <option key={l} value={l}>{t(`lang.${l}`)}</option>)}</select>
          <select aria-label={t("videos.source")} value={prov} onChange={(e) => setProv(e.target.value)} className={selectCls}><option value="all">{t("videos.allProviders")}</option>{PROVIDERS.map((p) => <option key={p} value={p}>{t(`videos.provider.${p}`)}</option>)}</select>
        </div>
        {filtered.length === 0 ? (<div className="space-y-3"><EmptyState text={t("common.noResults")} /><Button variant="outline" onClick={reset}>{t("common.reset")}</Button></div>) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((v) => <VideoCard key={v.id} video={v} active={v.id === current?.id} />)}</div>
        )}
      </section>
    </div>
  );
}
