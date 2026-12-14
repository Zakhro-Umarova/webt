import { useCallback, useEffect, useRef, useState } from "react";

/** localStorage-backed state that never throws (private mode, quota, corrupted JSON). */
export function useLocalStorage<S>(key: string, initial: S) {
  const read = (): S => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? initial : { ...(initial as object), ...(JSON.parse(raw) as object) } as S;
    } catch {
      return initial;
    }
  };
  const [value, setValue] = useState<S>(read);
  const keyRef = useRef(key);
  keyRef.current = key;

  useEffect(() => {
    try {
      window.localStorage.setItem(keyRef.current, JSON.stringify(value));
    } catch {
      /* storage unavailable – progress simply stays in memory */
    }
  }, [value]);

  // keep several open tabs in sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === keyRef.current && e.newValue) {
        try { setValue(JSON.parse(e.newValue) as S); } catch { /* ignore */ }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const reset = useCallback(() => setValue(initial), []); // eslint-disable-line react-hooks/exhaustive-deps
  return [value, setValue, reset] as const;
}
