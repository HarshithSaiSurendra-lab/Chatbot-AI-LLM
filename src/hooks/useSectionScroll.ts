"use client";

import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";

export function useSectionScroll() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const enterProgress = useTransform(scrollYProgress, [0, 0.4], [0, 1]);
  const exitProgress = useTransform(scrollYProgress, [0.7, 1], [0, 1]);

  return { ref, progress: scrollYProgress, enterProgress, exitProgress };
}
