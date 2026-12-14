import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Clock, Play } from "lucide-react";
import type { VideoItem } from "@/data/videos";
import { modules } from "@/data/modules";
import { Badge } from "@/components/ui/badge";
import { useLang } from "@/hooks/useLang";
import { asset } from "@/utils/assets";
import { youtubeThumbnail } from "@/utils/video";
import { cn } from "@/utils/cn";

function Thumb({ video, className }: { video: VideoItem; className?: string }) {
  const sources = [video.thumbnail ? asset(video.thumbnail) : null, youtubeThumbnail(video.videoUrl)].filter(Boolean) as string[];
  const [idx, setIdx] = useState(0);
  const src = sources[idx];
  return (
    <div className={cn("relative aspect-video overflow-hidden bg-gradient-to-br from-primary to-accent", className)}>
      {src && <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" onError={() => setIdx((i) => i + 1)} />}
      <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-primary shadow"><Play className="h-5 w-5 translate-x-0.5" aria-hidden /></span>
      </div>
    </div>
  );
}

export function VideoCard({ video, active }: { video: VideoItem; active?: boolean }) {
  const { t } = useTranslation();
  const { tr } = useLang();
  const mod = modules.find((m) => m.id === video.moduleId);
  return (
    <Link
      to={`/videos/${video.id}`}
      className={cn("group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition hover:-translate-y-0.5 hover:shadow-lg", active ? "border-accent ring-2 ring-accent/40" : "border-border")}
    >
      <Thumb video={video} />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="accent">{t(`lang.${video.language}`)}</Badge>
          {video.sample && <Badge variant="warning">{t("videos.sample")}</Badge>}
          <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3.5 w-3.5" aria-hidden />{video.duration}</span>
        </div>
        <h3 className="font-semibold leading-snug group-hover:text-primary">{tr(video.title)}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{tr(video.description)}</p>
        {mod && <p className="mt-auto pt-1 text-xs font-medium text-primary">{tr(mod.title)}</p>}
      </div>
    </Link>
  );
}
