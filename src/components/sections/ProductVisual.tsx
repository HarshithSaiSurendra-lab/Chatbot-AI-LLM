"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MetricCard } from "@/components/ui/MetricCard";
import { DashboardMock } from "@/components/dashboard/DashboardMock";
import { PinnedSection } from "@/components/motion/PinnedSection";
import { ScrollSection } from "@/components/motion/ScrollSection";
import { useIsMobile } from "@/hooks/useIsMobile";
import { REVEAL } from "@/lib/motion";
import { METRIC_CARDS } from "@/lib/constants";

function PinnedProductVisual({ progress }: { progress: MotionValue<number> }) {
  // Phase 1: Metrics reveal (0 → 0.30)
  const card0Opacity = useTransform(progress, [0, 0.15], [0, 1]);
  const card0Y = useTransform(progress, [0, 0.15], [24, 0]);
  const card1Opacity = useTransform(progress, [0.05, 0.20], [0, 1]);
  const card1Y = useTransform(progress, [0.05, 0.20], [24, 0]);
  const card2Opacity = useTransform(progress, [0.10, 0.25], [0, 1]);
  const card2Y = useTransform(progress, [0.10, 0.25], [24, 0]);
  const card3Opacity = useTransform(progress, [0.15, 0.30], [0, 1]);
  const card3Y = useTransform(progress, [0.15, 0.30], [24, 0]);

  // Phase 2: Table slide-in (0.30 → 0.60)
  const tableOpacity = useTransform(progress, [0.3, 0.6], [0, 1]);
  const tableX = useTransform(progress, [0.3, 0.6], [80, 0]);

  const cardMotions = [
    { opacity: card0Opacity, y: card0Y },
    { opacity: card1Opacity, y: card1Y },
    { opacity: card2Opacity, y: card2Y },
    { opacity: card3Opacity, y: card3Y },
  ];

  return (
    <Container className="w-full">
      <div className="text-center mb-8">
        <SectionLabel number="02" title="Control Plane" />
        <h2 className="text-h2 mb-8">Your fleet. One screen.</h2>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {METRIC_CARDS.map((card, i) => (
          <motion.div
            key={card.label}
            style={{
              opacity: cardMotions[i].opacity,
              y: cardMotions[i].y,
              willChange: "transform, opacity",
            }}
          >
            <MetricCard
              label={card.label}
              value={card.value}
              unit={card.unit}
              trend={card.trend}
            />
          </motion.div>
        ))}
      </div>

      {/* Dashboard table */}
      <motion.div
        style={{
          opacity: tableOpacity,
          x: tableX,
          willChange: "transform, opacity",
        }}
      >
        <DashboardMock variant="fleet-overview" />
      </motion.div>
    </Container>
  );
}

function MobileProductVisual() {
  return (
    <Container>
      <div className="text-center">
        <motion.div {...REVEAL.fadeInUp}>
          <SectionLabel number="02" title="Control Plane" />
        </motion.div>

        <motion.h2 className="text-h2 mb-12" {...REVEAL.fadeInUp}>
          Your fleet. One screen.
        </motion.h2>

        <motion.div className="max-w-full" {...REVEAL.scaleIn}>
          <DashboardMock variant="fleet-overview" />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8"
          {...REVEAL.stagger.parent}
        >
          {METRIC_CARDS.map((card) => (
            <motion.div key={card.label} {...REVEAL.stagger.child}>
              <MetricCard
                label={card.label}
                value={card.value}
                unit={card.unit}
                trend={card.trend}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Container>
  );
}

export function ProductVisual() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <ScrollSection
        id="product-visual"
        className="py-12 md:py-16 xl:py-24"
        style={{ backgroundColor: "var(--bg-elevated)" }}
      >
        <MobileProductVisual />
      </ScrollSection>
    );
  }

  return (
    <PinnedSection
      id="product-visual"
      height="200vh"
      className="bg-[#141414]"
    >
      {(progress) => <PinnedProductVisual progress={progress} />}
    </PinnedSection>
  );
}
