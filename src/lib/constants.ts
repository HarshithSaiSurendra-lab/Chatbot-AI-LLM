export const NAV_LINKS = [
  { label: "Product", href: "#platform-overview" },
  { label: "Features", href: "#features" },
  { label: "Docs", href: "/docs" },
  { label: "Pricing", href: "/pricing" },
];

export const NAV_CTA = { label: "Join Waitlist", href: "#final-cta" };

export const MOCK_AGENTS = [
  { name: "data-ingest-prod", model: "GPT-4o", status: "healthy" as const, lastCheckIn: "12s ago", costToday: "$34.21", tasks24h: 1247 },
  { name: "doc-summarizer-v3", model: "Claude Sonnet 4", status: "healthy" as const, lastCheckIn: "8s ago", costToday: "$18.93", tasks24h: 892 },
  { name: "fraud-classifier", model: "GPT-4o", status: "degraded" as const, lastCheckIn: "3m ago", costToday: "$52.17", tasks24h: 2341 },
  { name: "support-router", model: "Claude Haiku", status: "healthy" as const, lastCheckIn: "4s ago", costToday: "$6.42", tasks24h: 4521 },
  { name: "content-moderator", model: "Gemini Pro", status: "healthy" as const, lastCheckIn: "15s ago", costToday: "$28.90", tasks24h: 3102 },
  { name: "embed-pipeline", model: "text-embedding-3", status: "offline" as const, lastCheckIn: "2h 14m ago", costToday: "$0.00", tasks24h: 0 },
  { name: "rag-retriever-prod", model: "Claude Sonnet 4", status: "healthy" as const, lastCheckIn: "6s ago", costToday: "$41.08", tasks24h: 1893 },
];

export const MOCK_COSTS = {
  period: "March 2026",
  total: "$2,841.22",
  byAgent: [
    { name: "fraud-classifier", cost: 892, pct: 31 },
    { name: "rag-retriever-prod", cost: 614, pct: 22 },
    { name: "data-ingest-prod", cost: 528, pct: 19 },
    { name: "content-moderator", cost: 401, pct: 14 },
    { name: "Others (3 agents)", cost: 406, pct: 14 },
  ],
};

export const MOCK_AGENT_DETAIL = {
  name: "fraud-classifier",
  status: "degraded" as const,
  model: "GPT-4o",
  uptime30d: "99.2%",
  avgLatency: "342ms",
  errorRate: "2.4%",
  alerts: [
    { severity: "warning" as const, message: "Latency above threshold (>300ms) for 12 minutes", time: "14 min ago" },
    { severity: "info" as const, message: "Model version updated to gpt-4o-2025-03-15", time: "2h ago" },
  ],
};

export const AUDIT_LOG = `[2026-03-19T14:23:01Z] agent=fraud-classifier action=INVOKE model=gpt-4o tokens=1847 cost=$0.0092 user=system
[2026-03-19T14:23:01Z] agent=fraud-classifier action=RESPONSE status=200 latency=312ms decision=FLAGGED confidence=0.94
[2026-03-19T14:22:58Z] agent=support-router action=INVOKE model=claude-haiku tokens=423 cost=$0.0003 user=system
[2026-03-19T14:22:57Z] agent=rag-retriever action=QUERY index=prod-knowledge docs_returned=7 latency=89ms
[2026-03-19T14:22:55Z] policy=rate-limit agent=data-ingest status=ENFORCED limit=100req/min current=98req/min
[2026-03-19T14:22:50Z] agent=doc-summarizer action=INVOKE model=claude-sonnet tokens=3201 cost=$0.0128 user=api-key-7f2a`;

export const TESTIMONIALS = [
  {
    quote: "We finally have one place to see what every agent is doing and what it\u2019s costing us.",
    name: "Sarah Chen",
    title: "VP Platform Engineering",
    company: "Series C Fintech",
    tags: ["Fleet Management", "Cost Control"],
  },
  {
    quote: "The audit trail alone saved us three months of SOC 2 prep work.",
    name: "Marcus Webb",
    title: "Head of AI Infrastructure",
    company: "Enterprise Healthcare",
    tags: ["Compliance", "Audit Logs"],
  },
  {
    quote: "We went from manually checking 30 agents to automated monitoring in a day.",
    name: "Priya Kapoor",
    title: "Director of Engineering",
    company: "AI-Native Startup",
    tags: ["Observability", "Quick Setup"],
  },
];

export const FEATURE_BLOCKS = [
  {
    title: "Cost visibility down to the token",
    body: "Track spend per agent, per model, per task. Set budget thresholds. Get alerts before overruns happen.",
    bullets: [
      "Per-agent cost attribution",
      "Budget alerts with Slack/PagerDuty",
      "Model-level pricing breakdown",
    ],
    visual: "cost-breakdown" as const,
  },
  {
    title: "Health monitoring that never sleeps",
    body: "Heartbeat checks, latency tracking, error-rate dashboards. Know when an agent degrades before your users do.",
    bullets: [
      "Sub-minute health checks",
      "Automatic degradation alerts",
      "Historical uptime SLA tracking",
    ],
    visual: "agent-detail" as const,
  },
  {
    title: "Compliance without the overhead",
    body: "Every agent action logged. Every decision auditable. SOC 2 and GDPR-ready out of the box.",
    bullets: [
      "Immutable audit logs",
      "Role-based access controls",
      "One-click compliance reports",
    ],
    visual: "audit-log" as const,
  },
];

export const PLATFORM_CARDS = [
  {
    icon: "activity" as const,
    title: "Fleet Observability",
    description: "Real-time health monitoring across all agents with instant anomaly detection.",
  },
  {
    icon: "dollar-sign" as const,
    title: "Cost Intelligence",
    description: "Per-agent cost attribution with budget alerts and optimization recommendations.",
  },
  {
    icon: "shield-check" as const,
    title: "Compliance Engine",
    description: "Automated audit trails, policy enforcement, and regulatory reporting.",
  },
];

export const METRIC_CARDS = [
  { label: "Active Agents", value: "47", unit: "agents", trend: { direction: "up" as const, value: "+8 this week" } },
  { label: "Monthly Spend", value: "2,841", unit: "$", trend: { direction: "down" as const, value: "-12% vs last month" } },
  { label: "Fleet Health", value: "98.2", unit: "%", trend: { direction: "up" as const, value: "+0.4% from yesterday" } },
  { label: "Avg Latency", value: "142", unit: "ms", trend: { direction: "flat" as const, value: "Stable" } },
];

export const HERO_METRICS = [
  { value: 10000, suffix: "+", label: "Agents monitored" },
  { value: 4.2, prefix: "$", suffix: "M", label: "Cost savings identified" },
  { value: 99.97, suffix: "%", label: "Platform uptime" },
  { value: 200, prefix: "<", suffix: "ms", label: "Agent check-in latency" },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: ["Fleet Management", "Cost Intelligence", "Compliance", "Integrations", "Changelog"],
  },
  {
    heading: "Resources",
    links: ["Documentation", "API Reference", "Blog", "System Status", "Support"],
  },
  {
    heading: "Company",
    links: ["About", "Careers", "Press", "Contact"],
  },
  {
    heading: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Security", "Cookie Policy"],
  },
];

export const LOGO_MARQUEE_ITEMS = [
  "Microsoft", "Stripe", "Databricks", "Snowflake", "Palantir",
  "Scale AI", "Anduril", "Vercel", "Figma", "Notion",
];

export const SIDE_NAV_SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "platform-overview", label: "Platform" },
  { id: "product-visual", label: "Dashboard" },
  { id: "features", label: "Features" },
  { id: "architecture", label: "Architecture" },
  { id: "social-proof", label: "Trusted By" },
  { id: "final-cta", label: "Get Started" },
];
