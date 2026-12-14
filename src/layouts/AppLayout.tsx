import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, FileText, BookOpen, ClipboardList, FileQuestion, Home, Library, Lightbulb, Menu, PlayCircle, X } from "lucide-react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Progress } from "@/components/ui/progress";
import { useProgress } from "@/context/ProgressContext";
import { cn } from "@/utils/cn";


const NAV = [
  { to: "/", key: "home", icon: Home, end: true },
  { to: "/syllabus", key: "syllabus", icon: FileText },
  { to: "/modules", key: "modules", icon: BookOpen },
  { to: "/videos", key: "videos", icon: PlayCircle },
  { to: "/scenarios", key: "scenarios", icon: Lightbulb },
  { to: "/cases", key: "cases", icon: ClipboardList },
  { to: "/tests", key: "tests", icon: FileQuestion },
  { to: "/assignments", key: "assignments", icon: Library },
  // { to: "/resources", key: "resources", icon: BookOpen },
  { to: "/progress", key: "progress", icon: BarChart3 },
] as const;

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useTranslation();
  const { stats } = useProgress();
  return (
    <div className="flex h-full flex-col">
      <NavLink to="/" onClick={onNavigate} className="flex items-center gap-3 px-5 py-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground"><BookOpen className="h-5 w-5" aria-hidden /></span>
        <span className="leading-tight">
          <span className="block text-[15px] font-bold text-white">{t("app.title")}</span>
          <span className="block text-xs font-medium text-white/70">{t("app.code")}</span>
        </span>
      </NavLink>
      <nav aria-label={t("nav.main")} className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        {NAV.map(({ to, key, icon: Icon, ...rest }) => (
          <NavLink
            key={to} to={to} end={"end" in rest} onClick={onNavigate}
            className={({ isActive }) => cn("flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors", isActive ? "bg-white text-primary" : "text-white/80 hover:bg-white/10 hover:text-white")}
          >
            <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden />{t(`nav.${key}`)}
          </NavLink>
        ))}
      </nav>
      <div className="m-3 rounded-xl bg-white/10 p-3 text-white">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold"><span>{t("progress.overall")}</span><span>{stats.overall}%</span></div>
        <Progress value={stats.overall} className="bg-white/20" label={t("progress.overall")} />
        {/* <p className="mt-3 flex gap-2 text-[11px] leading-snug text-white/75"><ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />{t("app.privacy")}</p> */}
      </div>
    </div>
  );
}

export function AppLayout() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); window.scrollTo({ top: 0 }); }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">{t("app.skip")}</a>

      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 bg-primary lg:block"><SidebarContent /></aside>

      {/* mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={t("nav.main")}>
          <button type="button" aria-label={t("app.close")} className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85%] bg-primary shadow-xl">
            <button type="button" aria-label={t("app.close")} onClick={() => setOpen(false)} className="absolute right-2 top-3 flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10"><X className="h-5 w-5" /></button>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-border bg-background/90 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button type="button" aria-label={t("app.menu")} onClick={() => setOpen(true)} className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card lg:hidden"><Menu className="h-5 w-5" /></button>
            <span className="hidden text-sm font-semibold text-muted-foreground sm:block">{t("app.title")} · {t("app.code")}</span>
          </div>
          <LanguageSwitcher />
        </header>

        <main id="main" className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div key={pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

       
      
<footer className="border-t border-border px-4 py-5 text-xs leading-relaxed text-muted-foreground sm:px-6">
  <div className="mx-auto max-w-6xl">

    {/* Platform description */}
    <p className="pb-4">
      {t("app.footer")}
    </p>

    {/* Separator line */}
    <div className="border-t border-border" />

    {/* Copyright and author */}
    <div className="flex flex-col gap-2 pt-4 sm:flex-row sm:items-center sm:justify-between">
      <p>
        © 2026 Web Technologies (WEBT5905)
      </p>

      <p className="font-semibold">
        {t("app.createdBy")}
      </p>
    </div>

  </div>
</footer>


      </div>
    </div>
  );
}
