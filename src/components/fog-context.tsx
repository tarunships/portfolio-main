"use client";

import * as React from "react";

interface FogContextValue {
  fogCleared: boolean;
  setFogCleared: (cleared: boolean) => void;
}

const FogContext = React.createContext<FogContextValue | null>(null);

export function FogProvider({ children }: { children: React.ReactNode }) {
  const [fogCleared, setFogCleared] = React.useState(false);

  React.useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqMobile = window.matchMedia("(max-width: 639px)");
    const mqTouch = window.matchMedia("(hover: none) and (pointer: coarse)");

    const sync = () => {
      if (mqMotion.matches || mqMobile.matches || mqTouch.matches) {
        setFogCleared(true);
      }
    };

    sync();
    mqMotion.addEventListener("change", sync);
    mqMobile.addEventListener("change", sync);
    mqTouch.addEventListener("change", sync);
    return () => {
      mqMotion.removeEventListener("change", sync);
      mqMobile.removeEventListener("change", sync);
      mqTouch.removeEventListener("change", sync);
    };
  }, []);

  const value = React.useMemo(
    () => ({ fogCleared, setFogCleared }),
    [fogCleared],
  );

  return <FogContext.Provider value={value}>{children}</FogContext.Provider>;
}

export function useFog() {
  const ctx = React.useContext(FogContext);
  if (!ctx) {
    return { fogCleared: true, setFogCleared: () => {} };
  }
  return ctx;
}
