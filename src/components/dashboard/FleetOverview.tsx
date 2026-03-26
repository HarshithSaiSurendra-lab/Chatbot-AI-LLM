import { MOCK_AGENTS, METRIC_CARDS } from "@/lib/constants";
import { StatusBadge } from "@/components/ui/StatusBadge";

const sidebarItems = ["Fleet", "Agents", "Costs", "Alerts", "Audit"];

export function FleetOverview() {
  return (
    <div className="w-full">
      {/* Titlebar */}
      <div
        className="flex items-center justify-between px-4"
        style={{ height: 44, backgroundColor: "var(--bg-surface)" }}
      >
        <span className="text-body-sm font-medium text-text-primary">
          INVEXSAI Control Plane
        </span>
        <div className="flex items-center gap-3">
          <span className="text-body-sm text-text-muted">Org ▾</span>
          <span className="text-body-sm text-text-muted">?</span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-row">
        {/* Sidebar */}
        <div
          className="hidden md:block flex-shrink-0"
          style={{ width: 200, backgroundColor: "var(--bg-surface)" }}
        >
          {sidebarItems.map((item) => {
            const isActive = item === "Fleet";
            return (
              <div
                key={item}
                className="text-body-sm"
                style={{
                  padding: "8px 12px",
                  backgroundColor: isActive
                    ? "var(--accent-subtle-bg)"
                    : "transparent",
                  borderLeft: isActive
                    ? "2px solid var(--accent-primary)"
                    : "2px solid transparent",
                  color: isActive
                    ? "var(--text-primary)"
                    : "var(--text-muted)",
                }}
              >
                {item}
              </div>
            );
          })}
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0" style={{ padding: 20 }}>
          {/* Metric cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {METRIC_CARDS.map((card) => {
              const trendColor =
                card.trend.direction === "up"
                  ? "var(--status-healthy)"
                  : card.trend.direction === "down"
                    ? "var(--status-degraded)"
                    : "var(--text-muted)";

              const displayValue =
                card.unit === "$"
                  ? `$${card.value}`
                  : `${card.value}${card.unit}`;

              return (
                <div
                  key={card.label}
                  className="rounded-lg"
                  style={{
                    padding: "16px",
                    backgroundColor: "var(--bg-surface)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <div className="text-caption text-text-muted uppercase mb-1">
                    {card.label}
                  </div>
                  <div className="font-mono text-xl font-semibold text-text-primary">
                    {displayValue}
                  </div>
                  <div className="text-caption mt-1" style={{ color: trendColor }}>
                    {card.trend.value}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Agent table */}
          <div className="mt-5 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr
                  className="text-caption uppercase text-text-muted"
                  style={{ borderBottom: "1px solid var(--border-subtle)" }}
                >
                  <th className="text-left font-medium" style={{ padding: "8px 12px" }}>
                    Agent Name
                  </th>
                  <th className="text-left font-medium" style={{ padding: "8px 12px" }}>
                    Model
                  </th>
                  <th className="text-left font-medium" style={{ padding: "8px 12px" }}>
                    Status
                  </th>
                  <th className="text-left font-medium" style={{ padding: "8px 12px" }}>
                    Last Check-in
                  </th>
                  <th className="text-right font-medium" style={{ padding: "8px 12px" }}>
                    Cost Today
                  </th>
                  <th className="text-right font-medium" style={{ padding: "8px 12px" }}>
                    Tasks/24h
                  </th>
                </tr>
              </thead>
              <tbody>
                {MOCK_AGENTS.map((agent, i) => (
                  <tr
                    key={agent.name}
                    style={{
                      borderBottom:
                        i < MOCK_AGENTS.length - 1
                          ? "1px solid var(--border-subtle)"
                          : "none",
                    }}
                  >
                    <td
                      className="font-mono text-body-sm text-text-primary"
                      style={{ padding: "10px 12px" }}
                    >
                      {agent.name}
                    </td>
                    <td
                      className="text-body-sm text-text-secondary"
                      style={{ padding: "10px 12px" }}
                    >
                      {agent.model}
                    </td>
                    <td style={{ padding: "10px 12px" }}>
                      <StatusBadge status={agent.status} />
                    </td>
                    <td
                      className="text-body-sm text-text-muted"
                      style={{ padding: "10px 12px" }}
                    >
                      {agent.lastCheckIn}
                    </td>
                    <td
                      className="font-mono text-body-sm text-text-primary text-right"
                      style={{ padding: "10px 12px" }}
                    >
                      {agent.costToday}
                    </td>
                    <td
                      className="font-mono text-body-sm text-text-primary text-right"
                      style={{ padding: "10px 12px" }}
                    >
                      {agent.tasks24h.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
