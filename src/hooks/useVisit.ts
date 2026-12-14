import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useProgress } from "@/context/ProgressContext";
import type { T } from "@/types";

/** Record that the student opened a page (shown as "recently visited" on the dashboard). */
export function useVisit(title: T | undefined) {
  const { pathname } = useLocation();
  const { recordVisit } = useProgress();
  useEffect(() => {
    if (title) recordVisit(pathname, title);
  }, [pathname, title, recordVisit]);
}
