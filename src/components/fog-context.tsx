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
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setFogCleared(true);
    }
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setFogCleared(true);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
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
