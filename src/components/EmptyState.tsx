import { SearchX } from "lucide-react";

export function EmptyState({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center text-muted-foreground">
      <SearchX className="h-8 w-8" aria-hidden />
      <p>{text}</p>
    </div>
  );
}
