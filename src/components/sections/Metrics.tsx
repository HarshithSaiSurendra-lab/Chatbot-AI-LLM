"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { ScrollSection } from "@/components/motion/ScrollSection";
import { useCountUp } from "@/hooks/useCountUp";
import { REVEAL } from "@/lib/motion";
import { HERO_METRICS } from "@/lib/constants";

function formatMetricValue(
  value: number,
  target: number,
  prefix?: string,
  suffix?: string
): string {
  let formatted: string;

  if (target === 10000) {
    formatted = Math.round(value).toLocaleString("en-US");
  } else if (target === 4.2) {
    formatted = value.toFixed(1);
  } else if (target === 99.97) {
    formatted = value.toFixed(2);
  } else {
    formatted = Math.round(value).toString();
  }

  return `${prefix ?? ""}${formatted}${suffix ?? ""}`;
}

function MetricItem({
  metric,
}: {
  metric: (typeof HERO_METRICS)[number];
}) {
  const { value, ref } = useCountUp(metric.value);

  return (
    <motion.div className="text-center" {...REVEAL.stagger.child}>
      <div
        ref={ref}
        className="text-hero"
        style={{ color: "var(--text-primary)" }}
      >
        {formatMetricValue(
          value,
          metric.value,
          metric.prefix,
          metric.suffix
        )}
      </div>
      <p
        className="text-body mt-1"
        style={{ color: "var(--text-secondary)" }}
      >
        {metric.label}
      </p>
    </motion.div>
  );
}

export function Metrics() {
  return (
    <ScrollSection
      id="metrics"
      className="py-12 md:py-16 xl:py-24"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <Container>
        <motion.h2
          className="text-h2 mb-12 text-center"
          {...REVEAL.fadeInUp}
        >
          Numbers that matter
        </motion.h2>

        <motion.div
          className="grid grid-cols-2 xl:grid-cols-4 gap-6"
          {...REVEAL.stagger.parent}
        >
          {HERO_METRICS.map((metric) => (
            <MetricItem key={metric.label} metric={metric} />
          ))}
        </motion.div>
      </Container>
    </ScrollSection>
  );
}
