"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PinnedSection } from "@/components/motion/PinnedSection";
import { ScrollSection } from "@/components/motion/ScrollSection";
import { useIsMobile } from "@/hooks/useIsMobile";
import { REVEAL } from "@/lib/motion";

const LEFT_ITEMS = ["Agent 1", "Agent 2", "Agent N"];
const CENTER_ITEMS = ["Observe", "Route", "Enforce", "Log"];
const RIGHT_ITEMS = ["Slack", "PagerDuty", "Grafana"];

function DiagramBox({
  label,
  items,
  highlighted,
  style,
}: {
  label: string;
  items: string[];
  highlighted?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      className="rounded-lg p-6 min-w-[180px]"
      style={{
        backgroundColor: highlighted
          ? "var(--accent-subtle-bg)"
          : "var(--bg-surface)",
        border: `1px solid ${
          highlighted ? "var(--accent-subtle-border)" : "var(--border-subtle)"
        }`,
        ...style,
      }}
    >
      <h4
        className="text-h4 mb-3 text-center"
        style={{
          color: highlighted ? "var(--accent-primary)" : "var(--text-primary)",
        }}
      >
        {label}
      </h4>
      <div className="flex flex-col gap-1.5">
        {items.map((item) => (
          <div
            key={item}
            className="text-body text-center"
            style={{ color: "var(--text-secondary)" }}
          >
            {item}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function PinnedArchitecture({ progress }: { progress: MotionValue<number> }) {
  // Phase 1: Center box (0 → 0.25)
  const centerOpacity = useTransform(progress, [0, 0.25], [0, 1]);
  const centerScale = useTransform(progress, [0, 0.25], [0.92, 1]);

  // Phase 2: Left box + arrow (0.20 → 0.45)
  const leftOpacity = useTransform(progress, [0.20, 0.45], [0, 1]);
  const leftX = useTransform(progress, [0.20, 0.45], [-60, 0]);
  const leftArrowDash = useTransform(progress, [0.20, 0.45], [200, 0]);

  // Phase 3: Right box + arrow (0.40 → 0.65)
  const rightOpacity = useTransform(progress, [0.40, 0.65], [0, 1]);
  const rightX = useTransform(progress, [0.40, 0.65], [60, 0]);
  const rightArrowDash = useTransform(progress, [0.40, 0.65], [200, 0]);

  // Phase 4: Internal labels (0.60 → 0.85) — unrolled to avoid hooks-in-callback
  const label0Opacity = useTransform(progress, [0.60, 0.70], [0, 1]);
  const label1Opacity = useTransform(progress, [0.64, 0.74], [0, 1]);
  const label2Opacity = useTransform(progress, [0.68, 0.78], [0, 1]);
  const label3Opacity = useTransform(progress, [0.72, 0.82], [0, 1]);
  const labelOpacities = [label0Opacity, label1Opacity, label2Opacity, label3Opacity];

  const label0Y = useTransform(progress, [0.60, 0.70], [8, 0]);
  const label1Y = useTransform(progress, [0.64, 0.74], [8, 0]);
  const label2Y = useTransform(progress, [0.68, 0.78], [8, 0]);
  const label3Y = useTransform(progress, [0.72, 0.82], [8, 0]);
  const labelYs = [label0Y, label1Y, label2Y, label3Y];

  // Phase 5: Glow settle (0.85 → 1.0)
  const glowOpacity = useTransform(progress, [0.85, 1.0], [0, 1]);

  return (
    <Container className="w-full">
      <div className="text-center mb-8">
        <SectionLabel number="04" title="Architecture" />
        <h2 className="text-h2 mb-4">
          Sits on top of your stack. Not inside it.
        </h2>
        <p
          className="text-body-lg mx-auto mb-12"
          style={{ color: "var(--text-secondary)", maxWidth: 640 }}
        >
          INVEXSAI deploys as a control plane layer. Zero changes to your
          existing agent code. Connect via SDK, API, or OpenTelemetry.
        </p>
      </div>

      {/* Diagram */}
      <div className="flex flex-row items-center justify-center gap-0">
        {/* Left box */}
        <motion.div
          style={{ opacity: leftOpacity, x: leftX, willChange: "transform, opacity" }}
        >
          <DiagramBox label="Your Agent Fleet" items={LEFT_ITEMS} />
        </motion.div>

        {/* Left arrow */}
        <svg width="80" height="40" className="shrink-0">
          <defs>
            <marker id="arrowhead-l" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="var(--border-default)" />
            </marker>
          </defs>
          <motion.line
            x1="10" y1="20" x2="70" y2="20"
            stroke="var(--border-default)"
            strokeWidth="1.5"
            markerEnd="url(#arrowhead-l)"
            style={{ strokeDasharray: 200, strokeDashoffset: leftArrowDash }}
          />
        </svg>

        {/* Center box */}
        <motion.div
          style={{
            opacity: centerOpacity,
            scale: centerScale,
            willChange: "transform, opacity",
          }}
        >
          <motion.div
            className="rounded-lg p-6 min-w-[220px]"
            style={{
              backgroundColor: "var(--accent-subtle-bg)",
              border: "1px solid var(--accent-subtle-border)",
              boxShadow: useTransform(glowOpacity, (v: number) => `0 0 30px rgba(59,91,247,${0.08 * v})`),
            }}
          >
            <h4
              className="text-h4 mb-3 text-center"
              style={{ color: "var(--accent-primary)" }}
            >
              INVEXSAI Control Plane
            </h4>
            <div className="flex flex-col gap-1.5">
              {CENTER_ITEMS.map((item, i) => (
                <motion.div
                  key={item}
                  className="text-body text-center"
                  style={{
                    color: "var(--text-secondary)",
                    opacity: labelOpacities[i],
                    y: labelYs[i],
                  }}
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right arrow */}
        <svg width="80" height="40" className="shrink-0">
          <defs>
            <marker id="arrowhead-r" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="var(--border-default)" />
            </marker>
          </defs>
          <motion.line
            x1="10" y1="20" x2="70" y2="20"
            stroke="var(--border-default)"
            strokeWidth="1.5"
            markerEnd="url(#arrowhead-r)"
            style={{ strokeDasharray: 200, strokeDashoffset: rightArrowDash }}
          />
        </svg>

        {/* Right box */}
        <motion.div
          style={{ opacity: rightOpacity, x: rightX, willChange: "transform, opacity" }}
        >
          <DiagramBox label="Your Dashboard & Alerts" items={RIGHT_ITEMS} />
        </motion.div>
      </div>
    </Container>
  );
}

function MobileArchitecture() {
  return (
    <Container>
      <div className="text-center">
        <motion.div {...REVEAL.fadeInUp}>
          <SectionLabel number="04" title="Architecture" />
        </motion.div>

        <motion.h2 className="text-h2 mb-4" {...REVEAL.fadeInUp}>
          Sits on top of your stack. Not inside it.
        </motion.h2>

        <motion.p
          className="text-body-lg mx-auto mb-12"
          style={{ color: "var(--text-secondary)", maxWidth: 640 }}
          {...REVEAL.fadeInUp}
        >
          INVEXSAI deploys as a control plane layer. Zero changes to your
          existing agent code. Connect via SDK, API, or OpenTelemetry.
        </motion.p>
      </div>

      <motion.div className="flex flex-col items-stretch gap-0" {...REVEAL.fadeIn}>
        <DiagramBox label="Your Agent Fleet" items={LEFT_ITEMS} />
        <div className="flex items-center justify-center py-2" style={{ color: "var(--border-default)" }}>
          <span className="text-xl font-light">{"\u2193"}</span>
        </div>
        <DiagramBox label="INVEXSAI Control Plane" items={CENTER_ITEMS} highlighted />
        <div className="flex items-center justify-center py-2" style={{ color: "var(--border-default)" }}>
          <span className="text-xl font-light">{"\u2193"}</span>
        </div>
        <DiagramBox label="Your Dashboard & Alerts" items={RIGHT_ITEMS} />
      </motion.div>
    </Container>
  );
}

export function Architecture() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <ScrollSection
        id="architecture"
        className="py-12 md:py-16 xl:py-24"
        style={{ backgroundColor: "var(--bg-elevated)" }}
      >
        <MobileArchitecture />
      </ScrollSection>
    );
  }

  return (
    <PinnedSection
      id="architecture"
      height="200vh"
      className="bg-[#141414]"
    >
      {(progress) => <PinnedArchitecture progress={progress} />}
    </PinnedSection>
  );
}
