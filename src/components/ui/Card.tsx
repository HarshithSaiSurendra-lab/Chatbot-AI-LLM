"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  variant?: "default" | "interactive" | "highlighted";
  padding?: "sm" | "md" | "lg";
  className?: string;
}

const paddingMap = {
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

const variantStyles = {
  default: "bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-lg",
  interactive: "bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-lg",
  highlighted: "bg-[var(--bg-surface)] border border-[var(--accent-subtle-border)] rounded-lg",
};

export function Card({ children, variant = "default", padding = "md", className }: CardProps) {
  if (variant === "interactive") {
    return (
      <motion.div
        className={cn(variantStyles.interactive, paddingMap[padding], "transition-shadow duration-200", className)}
        whileHover={{
          borderColor: "var(--border-hover)",
          y: -2,
          boxShadow: "0 1px 2px rgba(0,0,0,0.3)",
          transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] },
        }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={cn(variantStyles[variant], paddingMap[padding], className)}>
      {children}
    </div>
  );
}
