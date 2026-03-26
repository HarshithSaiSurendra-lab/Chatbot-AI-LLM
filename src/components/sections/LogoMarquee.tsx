"use client";

import { motion } from "framer-motion";
import { ScrollSection } from "@/components/motion/ScrollSection";
import { REVEAL } from "@/lib/motion";
import { LOGO_MARQUEE_ITEMS } from "@/lib/constants";

function LogoRow() {
  return (
    <div className="flex items-center gap-16 shrink-0">
      {LOGO_MARQUEE_ITEMS.map((name) => (
        <span
          key={name}
          className="font-medium text-[16px] whitespace-nowrap transition-colors duration-300 hover:text-[var(--text-secondary)]"
          style={{ color: "var(--text-muted)" }}
        >
          {name}
        </span>
      ))}
    </div>
  );
}

export function LogoMarquee() {
  return (
    <ScrollSection
      id="logo-marquee"
      className="py-12"
      style={{
        backgroundColor: "var(--bg-primary)",
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <motion.p
        className="text-caption text-center mb-5"
        style={{ color: "var(--text-muted)" }}
        {...REVEAL.fadeIn}
      >
        Trusted by platform teams at
      </motion.p>

      <div className="overflow-hidden">
        <div className="flex items-center gap-16 animate-marquee">
          <LogoRow />
          <LogoRow />
        </div>
      </div>
    </ScrollSection>
  );
}
