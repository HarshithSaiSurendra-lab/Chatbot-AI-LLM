"use client";

import { createContext, useContext } from "react";
import { useScroll, MotionValue } from "framer-motion";

interface ScrollContextValue {
  scrollY: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
}

const ScrollCtx = createContext<ScrollContextValue | null>(null);

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const { scrollY, scrollYProgress } = useScroll();
  return (
    <ScrollCtx.Provider value={{ scrollY, scrollYProgress }}>
      {children}
    </ScrollCtx.Provider>
  );
}

export function useGlobalScroll() {
  const ctx = useContext(ScrollCtx);
  if (!ctx) throw new Error("useGlobalScroll must be used inside ScrollProvider");
  return ctx;
}
