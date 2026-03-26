"use client";

import { useRef } from "react";
import { useScroll, MotionValue } from "framer-motion";

interface PinnedSectionProps {
  children: (progress: MotionValue<number>) => React.ReactNode;
  id: string;
  className?: string;
  height: string;
}

export function PinnedSection({ children, id, className, height }: PinnedSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} id={id} className={className} style={{ height, position: "relative" }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100%",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children(scrollYProgress)}
      </div>
    </div>
  );
}
