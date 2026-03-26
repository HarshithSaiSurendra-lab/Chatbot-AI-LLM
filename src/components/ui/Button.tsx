"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
}

const sizeMap = {
  sm: "h-8 px-4 text-[13px]",
  md: "h-10 px-6 text-[14px]",
  lg: "h-12 px-8 text-[16px]",
};

const variantMap = {
  primary: "bg-[var(--accent-primary)] text-white font-semibold border-none hover:bg-[var(--accent-primary-hover)] active:bg-[var(--accent-primary-pressed)]",
  secondary: "bg-transparent text-[var(--text-primary)] font-medium border border-[var(--border-default)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-surface)] active:bg-[var(--bg-surface-2)]",
  ghost: "bg-transparent text-[var(--text-secondary)] font-medium border-none hover:text-[var(--text-primary)] active:text-[var(--text-primary)]",
};

const disabledMap = {
  primary: "bg-[var(--bg-surface-2)] text-[var(--text-disabled)] cursor-not-allowed",
  secondary: "border-[var(--border-subtle)] text-[var(--text-disabled)] cursor-not-allowed",
  ghost: "text-[var(--text-disabled)] cursor-not-allowed",
};

function Spinner() {
  return (
    <svg
      className="animate-spin h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  children,
  onClick,
  href,
  disabled = false,
  loading = false,
  icon,
  fullWidth = false,
  className,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] transition-all duration-150",
    sizeMap[size],
    isDisabled ? disabledMap[variant] : variantMap[variant],
    fullWidth && "w-full",
    className
  );

  const content = (
    <>
      {loading ? <Spinner /> : icon}
      {!loading && children}
    </>
  );

  if (href && !isDisabled) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileTap={{ scale: 0.98, transition: { duration: 0.08 } }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={classes}
      onClick={onClick}
      disabled={isDisabled}
      whileTap={isDisabled ? undefined : { scale: 0.98, transition: { duration: 0.08 } }}
    >
      {content}
    </motion.button>
  );
}
