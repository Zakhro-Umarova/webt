import { ArrowRight, ArrowDown } from "lucide-react";
import type { ModuleDiagram as Diagram } from "@/data/modules";
import { useLang } from "@/hooks/useLang";

/** Renders the diagram described in a module's data (flow, layers or radial map). */
export function ModuleDiagram({ diagram }: { diagram: Diagram }) {
  const { tr, trList } = useLang();
  const items = trList(diagram.items);

  if (diagram.kind === "layers") {
    return (
      <figure>
        <div className="mx-auto flex max-w-xl flex-col gap-2">
          {[...items].reverse().map((it, i) => (
            <div key={it} className="rounded-xl px-4 py-3 text-center text-sm font-semibold text-white" style={{ background: `hsl(${231 - i * 8} ${52 - i * 4}% ${22 + i * 6}%)` }}>{it}</div>
          ))}
        </div>
        <figcaption className="mt-3 text-center text-sm text-muted-foreground">{tr(diagram.caption)}</figcaption>
      </figure>
    );
  }

  if (diagram.kind === "radial") {
    const [center, ...branches] = items;
    const n = branches.length;
    const cx = 300, cy = 170, rx = 215, ry = 120;
    return (
      <figure>
        <svg viewBox="0 0 600 340" role="img" aria-label={tr(diagram.caption)} className="mx-auto w-full max-w-2xl">
          {branches.map((b, i) => {
            const a = (i / n) * Math.PI * 2 - Math.PI / 2;
            const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
            return (
              <g key={b}>
                <line x1={cx} y1={cy} x2={x} y2={y} stroke="hsl(187 70% 45%)" strokeWidth="3" strokeLinecap="round" />
                <rect x={x - 62} y={y - 20} width="124" height="40" rx="20" fill="hsl(187 70% 93%)" stroke="hsl(187 92% 28%)" strokeWidth="1.5" />
                <foreignObject x={x - 60} y={y - 18} width="120" height="36">
                  <div className="flex h-full items-center justify-center px-1 text-center text-[11px] font-semibold leading-tight text-primary">{b}</div>
                </foreignObject>
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r="48" fill="hsl(231 52% 24%)" />
          <foreignObject x={cx - 44} y={cy - 30} width="88" height="60">
            <div className="flex h-full items-center justify-center px-1 text-center text-xs font-bold leading-tight text-white">{center}</div>
          </foreignObject>
        </svg>
        <figcaption className="mt-1 text-center text-sm text-muted-foreground">{tr(diagram.caption)}</figcaption>
      </figure>
    );
  }

  // flow (default)
  return (
    <figure>
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
        {items.map((it, i) => (
          <li key={it} className="flex flex-1 flex-col items-center gap-2 md:flex-row">
            <div className="w-full flex-1 rounded-xl border border-accent/40 bg-accent-soft px-3 py-3 text-center text-sm font-semibold text-primary">
              <span className="mb-1 block text-xs text-accent">{i + 1}</span>{it}
            </div>
            {i < items.length - 1 && (<>
              <ArrowDown className="h-4 w-4 shrink-0 text-accent md:hidden" aria-hidden />
              <ArrowRight className="hidden h-4 w-4 shrink-0 text-accent md:block" aria-hidden />
            </>)}
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-center text-sm text-muted-foreground">{tr(diagram.caption)}</figcaption>
    </figure>
  );
}
