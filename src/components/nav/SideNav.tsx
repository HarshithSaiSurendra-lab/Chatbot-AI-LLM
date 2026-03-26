"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useTransform, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";
import { useGlobalScroll } from "@/components/providers/ScrollContext";
import { SIDE_NAV_SECTIONS } from "@/lib/constants";

export function SideNav() {
  const [activeSection, setActiveSection] = useState("hero");
  const [hoveredDot, setHoveredDot] = useState<string | null>(null);
  const lenis = useLenis();
  const { scrollYProgress } = useGlobalScroll();
  const containerRef = useRef<HTMLDivElement>(null);

  // Progress line fill height
  const fillHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // IntersectionObserver for active section detection
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    SIDE_NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleClick = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el && lenis) {
      lenis.scrollTo(el, { offset: 0, duration: 1.2 });
    }
  };

  // Total height: (7 dots × 8px) + (6 gaps × 20px) = 176px
  const dotSize = 8;
  const gap = 20;

  return (
    <div
      ref={containerRef}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-[100] hidden lg:flex flex-col items-center"
      style={{ gap: `${gap}px` }}
    >
      {/* Background progress line */}
      <div
        className="absolute left-1/2 -translate-x-1/2 w-[2px]"
        style={{
          top: dotSize / 2,
          bottom: dotSize / 2,
          backgroundColor: "var(--border-subtle)",
          zIndex: -1,
        }}
      >
        {/* Fill line */}
        <motion.div
          className="w-full"
          style={{
            height: fillHeight,
            backgroundColor: "var(--accent-primary)",
          }}
        />
      </div>

      {SIDE_NAV_SECTIONS.map(({ id, label }) => {
        const isActive = activeSection === id;

        return (
          <div key={id} className="relative flex items-center">
            {/* Hover label */}
            <AnimatePresence>
              {hoveredDot === id && (
                <motion.div
                  className="absolute right-5 top-1/2 -translate-y-1/2 whitespace-nowrap px-2 py-1 rounded text-[13px] font-medium"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    border: "1px solid var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                  initial={{ opacity: 0, x: 4 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 4 }}
                  transition={{ duration: 0.12, ease: [0, 0, 0.2, 1] }}
                >
                  {label}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Dot */}
            <motion.button
              className="relative block rounded-full"
              style={{
                width: dotSize,
                height: dotSize,
                willChange: "transform, background-color",
              }}
              animate={{
                backgroundColor: isActive ? "var(--accent-primary)" : "var(--border-default)",
                scale: isActive ? 1.4 : 1,
                boxShadow: isActive ? "0 0 8px rgba(59,91,247,0.3)" : "0 0 0px rgba(59,91,247,0)",
              }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
              onClick={() => handleClick(id)}
              onMouseEnter={() => setHoveredDot(id)}
              onMouseLeave={() => setHoveredDot(null)}
              aria-label={`Navigate to ${label}`}
            />
          </div>
        );
      })}
    </div>
  );
}
