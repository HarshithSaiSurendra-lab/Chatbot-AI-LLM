export function AuditLog() {
  const lines = [
    {
      ts: "[2026-03-19T14:23:01Z]",
      parts: [
        { text: " agent=", cls: "" },
        { text: "fraud-classifier", cls: "accent" },
        { text: " action=INVOKE model=gpt-4o tokens=1847 cost=", cls: "" },
        { text: "$0.0092", cls: "cost" },
        { text: " user=system", cls: "" },
      ],
    },
    {
      ts: "[2026-03-19T14:23:01Z]",
      parts: [
        { text: " agent=", cls: "" },
        { text: "fraud-classifier", cls: "accent" },
        { text: " action=RESPONSE ", cls: "" },
        { text: "status=200", cls: "healthy" },
        { text: " latency=312ms decision=FLAGGED confidence=0.94", cls: "" },
      ],
    },
    {
      ts: "[2026-03-19T14:22:58Z]",
      parts: [
        { text: " agent=", cls: "" },
        { text: "support-router", cls: "accent" },
        { text: " action=INVOKE model=claude-haiku tokens=423 cost=", cls: "" },
        { text: "$0.0003", cls: "cost" },
        { text: " user=system", cls: "" },
      ],
    },
    {
      ts: "[2026-03-19T14:22:57Z]",
      parts: [
        { text: " agent=", cls: "" },
        { text: "rag-retriever", cls: "accent" },
        { text: " action=QUERY index=prod-knowledge docs_returned=7 latency=89ms", cls: "" },
      ],
    },
    {
      ts: "[2026-03-19T14:22:55Z]",
      parts: [
        { text: " policy=rate-limit agent=", cls: "" },
        { text: "data-ingest", cls: "accent" },
        { text: " ", cls: "" },
        { text: "status=ENFORCED", cls: "degraded" },
        { text: " limit=100req/min current=98req/min", cls: "" },
      ],
    },
    {
      ts: "[2026-03-19T14:22:50Z]",
      parts: [
        { text: " agent=", cls: "" },
        { text: "doc-summarizer", cls: "accent" },
        { text: " action=INVOKE model=claude-sonnet tokens=3201 cost=", cls: "" },
        { text: "$0.0128", cls: "cost" },
        { text: " user=api-key-7f2a", cls: "" },
      ],
    },
  ];

  const colorMap: Record<string, string> = {
    accent: "var(--accent-primary)",
    healthy: "var(--status-healthy)",
    degraded: "var(--status-degraded)",
    cost: "var(--text-primary)",
    "": "inherit",
  };

  return (
    <pre
      className="font-mono"
      style={{
        fontSize: 12,
        lineHeight: 1.6,
        backgroundColor: "#161616",
        padding: 16,
        borderRadius: 8,
        overflowX: "auto",
        margin: 0,
        color: "var(--text-muted)",
      }}
    >
      {lines.map((line, i) => (
        <div key={i}>
          <span style={{ color: "var(--text-muted)" }}>{line.ts}</span>
          {line.parts.map((part, j) => (
            <span key={j} style={{ color: colorMap[part.cls] }}>
              {part.text}
            </span>
          ))}
        </div>
      ))}
    </pre>
  );
}
