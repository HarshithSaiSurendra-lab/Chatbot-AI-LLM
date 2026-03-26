import { MOCK_COSTS } from "@/lib/constants";

export function CostBreakdown() {
  return (
    <div className="w-full">
      {/* Title bar */}
      <div
        className="flex items-center justify-between px-4"
        style={{ height: 44, backgroundColor: "var(--bg-surface)" }}
      >
        <span className="text-body-sm font-medium text-text-primary">
          Cost Breakdown
        </span>
        <span className="text-body-sm text-text-muted">
          {MOCK_COSTS.period}
        </span>
      </div>

      {/* Content */}
      <div style={{ padding: 20 }}>
        <div className="mb-4">
          <span className="text-caption text-text-muted uppercase">
            Total Spend
          </span>
          <div className="font-mono text-xl font-semibold text-text-primary">
            {MOCK_COSTS.total}
          </div>
        </div>

        {/* Bar chart */}
        <div className="flex flex-col gap-3">
          {MOCK_COSTS.byAgent.map((item) => (
            <div key={item.name} className="flex items-center gap-3">
              <span
                className="font-mono text-body-sm text-text-secondary flex-shrink-0"
                style={{ width: 160 }}
              >
                {item.name}
              </span>
              <div className="flex-1 h-6 rounded" style={{ backgroundColor: "var(--bg-surface)" }}>
                <div
                  className="h-6 rounded"
                  style={{
                    width: `${item.pct}%`,
                    backgroundColor: "var(--accent-primary)",
                    borderRadius: 4,
                  }}
                />
              </div>
              <span
                className="font-mono text-body-sm text-text-primary flex-shrink-0 text-right"
                style={{ width: 64 }}
              >
                ${item.cost}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
