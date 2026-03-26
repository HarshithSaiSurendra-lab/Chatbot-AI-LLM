"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useTransform, useScroll, MotionValue } from "framer-motion";
import { ReactNode } from "react";

interface ScrollSectionProps {
  children: ReactNode;
  id: string;
  className?: string;
  style?: React.CSSProperties;
  disableExit?: boolean;
}

export function ScrollSection({ children, id, className, style, disableExit = false }: ScrollSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [isAboveFold, setIsAboveFold] = useState(false);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        setIsAboveFold(true);
      }
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Enter: section becomes visible quickly as it enters viewport
  // scrollYProgress 0 = section top at viewport bottom
  // scrollYProgress ~0.15 = section entering viewport meaningfully
  const enterProgress = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  // Exit: section fades as it leaves
  const exitProgress = useTransform(scrollYProgress, [0.8, 1], [0, 1]);

  const enterOpacity = useTransform(enterProgress, [0, 1], [0, 1]);
  const enterY = useTransform(enterProgress, [0, 1], [30, 0]);

  const exitOpacity = useTransform(exitProgress, [0, 1], [1, 0.4]);
  const exitScale = useTransform(exitProgress, [0, 1], [1, 0.97]);
  const exitBlur = useTransform(exitProgress, [0, 1], [0, 4]);

  const combinedOpacity = useTransform(
    [enterOpacity, exitOpacity] as MotionValue[],
    ([enter, exit]: number[]) => {
      const enterVal = isAboveFold ? 1 : enter;
      return disableExit ? enterVal : Math.min(enterVal, exit);
    }
  );
  const combinedY = useTransform(enterY, (v: number) => (isAboveFold ? 0 : v));
  const combinedScale = useTransform(exitScale, (v: number) => (disableExit ? 1 : v));
  const filterBlur = useTransform(exitBlur, (v: number) => `blur(${disableExit ? 0 : v}px)`);

  return (
    <section ref={ref} id={id} className={className} style={{ position: "relative", ...style }}>
      <motion.div
        style={{
          opacity: combinedOpacity,
          y: combinedY,
          scale: combinedScale,
          filter: filterBlur,
          willChange: "transform, opacity, filter",
        }}
      >
        {children}
      </motion.div>
    </section>
  );
}
