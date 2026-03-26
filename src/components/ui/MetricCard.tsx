"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";


interface MetricCardProps {
  label: string;
  value: string;
  unit?: string;
  trend?: {
    direction: "up" | "down" | "flat";
    value: string;
  };
}

const trendConfig = {
  up: { color: "text-[var(--status-healthy)]", icon: "\u2191" },
  down: { color: "text-[var(--status-offline)]", icon: "\u2193" },
  flat: { color: "text-[var(--text-muted)]", icon: "\u2192" },
};

export function MetricCard({ label, value, unit, trend }: MetricCardProps) {
  const isPrefix = unit === "$" || unit === "<";

  return (
    <motion.div
      className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-lg p-5 flex flex-col gap-1 transition-colors duration-150"
      style={{ willChange: "transform" }}
      whileHover={{
        scale: 1.03,
        borderColor: "var(--accent-primary)",
        boxShadow: "0 0 16px rgba(59,91,247,0.08)",
        transition: { duration: 0.15, ease: [0.4, 0, 0.2, 1] },
      }}
      whileTap={{ scale: 0.98, transition: { duration: 0.08 } }}
    >
      <span className="text-caption">{label}</span>
      <span className="text-h3" style={{ fontFamily: "var(--font-inter)" }}>
        {isPrefix && unit}
        {value}
        {!isPrefix && unit && <span className="text-body-sm ml-1">{unit}</span>}
      </span>
      {trend && (
        <span className={cn("text-body-sm flex items-center gap-1", trendConfig[trend.direction].color)}>
          {trendConfig[trend.direction].icon} {trend.value}
        </span>
      )}
    </motion.div>
  );
}
