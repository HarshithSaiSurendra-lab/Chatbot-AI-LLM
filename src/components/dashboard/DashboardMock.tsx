import { FleetOverview } from "./FleetOverview";
import { AgentDetail } from "./AgentDetail";
import { CostBreakdown } from "./CostBreakdown";

interface DashboardMockProps {
  variant: "fleet-overview" | "agent-detail" | "cost-breakdown";
}

const variantComponents = {
  "fleet-overview": FleetOverview,
  "agent-detail": AgentDetail,
  "cost-breakdown": CostBreakdown,
};

export function DashboardMock({ variant }: DashboardMockProps) {
  const Component = variantComponents[variant];

  return (
    <div
      className="overflow-hidden max-w-full"
      style={{
        backgroundColor: "var(--bg-elevated)",
        border: "1px solid var(--border-subtle)",
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
      }}
    >
      <Component />
    </div>
  );
}
