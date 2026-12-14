import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FileVideo2 } from "lucide-react";
import type { VideoItem } from "@/data/videos";
import { resolveVideo } from "@/utils/video";
import { asset } from "@/utils/assets";
import { useLang } from "@/hooks/useLang";

/**
 * Reusable player. It only receives a VideoItem from src/data/videos.ts –
 * change the URL there and this component shows the new video automatically.
 */
export function VideoPlayer({ video }: { video: VideoItem }) {
  const { t } = useTranslation();
  const { tr } = useLang();
  const r = useMemo(() => resolveVideo(video.provider, video.videoUrl), [video.provider, video.videoUrl]);

  if (r.kind === "empty") {
    return (
      <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-primary-soft p-6 text-center">
        <FileVideo2 className="h-10 w-10 text-primary" aria-hidden />
        <p className="font-semibold text-primary">{t("videos.notConfigured")}</p>
        <p className="max-w-md text-sm text-muted-foreground">{t("videos.notConfiguredHint", { id: video.id })}</p>
      </div>
    );
  }
  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-card">
      {r.kind === "iframe" ? (
        <iframe
          key={r.src}
          src={r.src}
          title={tr(video.title)}
          className="h-full w-full"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <video key={r.src} className="h-full w-full" controls playsInline preload="metadata" poster={video.thumbnail ? asset(video.thumbnail) : undefined}>
          <source src={asset(r.src)} type="video/mp4" />
          {t("videos.noVideoSupport")}
        </video>
      )}
    </div>
  );
}
