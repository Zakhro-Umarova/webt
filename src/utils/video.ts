export type VideoProvider = "youtube" | "vimeo" | "mp4" | "local";

export type ResolvedVideo =
  | { kind: "iframe"; src: string; provider: "youtube" | "vimeo" }
  | { kind: "file"; src: string }
  | { kind: "empty" };

const YT = /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|v\/))([\w-]{11})/;
const VIMEO = /vimeo\.com\/(?:video\/|channels\/[\w-]+\/|groups\/[\w-]+\/videos\/)?(\d+)/;

export function youtubeId(url: string): string | null {
  return url.match(YT)?.[1] ?? null;
}
export function vimeoId(url: string): string | null {
  return url.match(VIMEO)?.[1] ?? null;
}

/** An empty string or the literal placeholder "VIDEO_URL" means "not configured yet". */
export function isConfigured(url: string | undefined): boolean {
  const u = (url ?? "").trim();
  return u !== "" && !/^VIDEO_URL$/i.test(u) && !u.includes("REPLACE_");
}

/**
 * Turn the configuration of one video (provider + url) into something a player can show.
 * The URL's own shape wins over `provider`, so a wrongly labelled link still works.
 */
export function resolveVideo(provider: VideoProvider, url: string | undefined): ResolvedVideo {
  const u = (url ?? "").trim();
  if (!isConfigured(u)) return { kind: "empty" };

  const yt = youtubeId(u);
  if (yt) return { kind: "iframe", provider: "youtube", src: `https://www.youtube-nocookie.com/embed/${yt}?rel=0` };

  const vm = vimeoId(u);
  if (vm && /vimeo\.com/.test(u)) return { kind: "iframe", provider: "vimeo", src: `https://player.vimeo.com/video/${vm}` };

  if (provider === "youtube" || provider === "vimeo") return { kind: "empty" }; // link we cannot parse
  return { kind: "file", src: u };
}

export function youtubeThumbnail(url: string | undefined): string | null {
  const id = url ? youtubeId(url) : null;
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}
