import { MOCK_AGENT_DETAIL } from "@/lib/constants";
import { StatusBadge } from "@/components/ui/StatusBadge";

const severityStyles = {
  warning: {
    bg: "var(--status-degraded-bg)",
    border: "var(--status-degraded)",
    dot: "var(--status-degraded)",
  },
  info: {
    bg: "var(--accent-subtle-bg)",
    border: "var(--accent-subtle-border)",
    dot: "var(--accent-primary)",
  },
};

export function AgentDetail() {
  const agent = MOCK_AGENT_DETAIL;

  return (
    <div className="w-full">
      {/* Header */}
      <div
        className="flex items-center gap-3 px-5"
        style={{
          height: 52,
          backgroundColor: "var(--bg-surface)",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <span className="font-mono text-body-sm font-medium text-text-primary">
          {agent.name}
        </span>
        <StatusBadge status={agent.status} />
        <span className="text-body-sm text-text-muted">{agent.model}</span>
      </div>

      {/* Content */}
      <div style={{ padding: 20 }}>
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mb-5">
          {[
            { label: "Uptime 30d", value: agent.uptime30d },
            { label: "Avg Latency", value: agent.avgLatency },
            { label: "Error Rate", value: agent.errorRate },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg"
              style={{
                padding: "14px 16px",
                backgroundColor: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <div className="text-caption text-text-muted uppercase mb-1">
                {stat.label}
              </div>
              <div className="font-mono text-lg font-semibold text-text-primary">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Alerts */}
        <div>
          <div className="text-caption text-text-muted uppercase mb-2">
            Recent Alerts
          </div>
          <div className="flex flex-col gap-2">
            {agent.alerts.map((alert, i) => {
              const style = severityStyles[alert.severity];
              return (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-lg"
                  style={{
                    padding: "12px 14px",
                    backgroundColor: style.bg,
                    border: `1px solid ${style.border}`,
                  }}
                >
                  <span
                    className="mt-1 flex-shrink-0 w-2 h-2 rounded-full"
                    style={{ backgroundColor: style.dot }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-body-sm text-text-primary">
                      {alert.message}
                    </div>
                    <div className="text-caption text-text-muted mt-0.5">
                      {alert.time}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
