import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "healthy" | "degraded" | "offline";
  label?: string;
}

const statusConfig = {
  healthy: {
    dotColor: "bg-[var(--status-healthy)]",
    textColor: "text-[var(--status-healthy)]",
    bgColor: "bg-[var(--status-healthy-bg)]",
    animate: true,
  },
  degraded: {
    dotColor: "bg-[var(--status-degraded)]",
    textColor: "text-[var(--status-degraded)]",
    bgColor: "bg-[var(--status-degraded-bg)]",
    animate: false,
  },
  offline: {
    dotColor: "bg-[var(--status-offline)]",
    textColor: "text-[var(--status-offline)]",
    bgColor: "bg-[var(--status-offline-bg)]",
    animate: false,
  },
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const config = statusConfig[status];
  const displayLabel = label || status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-body-sm",
        config.bgColor,
        config.textColor
      )}
    >
      <span
        className={cn(
          "w-2 h-2 rounded-full",
          config.dotColor,
          config.animate && "animate-status-pulse"
        )}
      />
      {displayLabel}
    </span>
  );
}
