"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { DashboardMock } from "@/components/dashboard/DashboardMock";
import { AuditLog } from "@/components/dashboard/AuditLog";
import { PinnedSection } from "@/components/motion/PinnedSection";
import { ScrollSection } from "@/components/motion/ScrollSection";
import { useIsMobile } from "@/hooks/useIsMobile";
import { REVEAL } from "@/lib/motion";
import { FEATURE_BLOCKS } from "@/lib/constants";

function FeatureTextBlock({
  block,
}: {
  block: (typeof FEATURE_BLOCKS)[number];
}) {
  return (
    <div className="flex flex-col justify-center h-full">
      <h3 className="text-h3 mb-4">{block.title}</h3>
      <p
        className="text-body-lg mb-6"
        style={{ color: "var(--text-secondary)" }}
      >
        {block.body}
      </p>
      <div className="flex flex-col gap-2">
        {block.bullets.map((bullet) => (
          <div key={bullet} className="flex items-center gap-2">
            <span
              className="text-body w-4"
              style={{ color: "var(--accent-primary)" }}
            >
              &middot;
            </span>
            <span
              className="text-body"
              style={{ color: "var(--text-secondary)" }}
            >
              {bullet}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeatureVisualBlock({
  visual,
}: {
  visual: string;
}) {
  if (visual === "audit-log") {
    return <AuditLog />;
  }
  return <DashboardMock variant={visual as "cost-breakdown" | "agent-detail"} />;
}

function PinnedFeatures({ progress }: { progress: MotionValue<number> }) {
  // Block 1: 0 → 0.33
  const block1TextOpacity = useTransform(progress, [0, 0.20], [0, 1]);
  const block1TextY = useTransform(progress, [0, 0.20], [24, 0]);
  const block1VisualOpacity = useTransform(progress, [0.15, 0.33], [0, 1]);
  const block1VisualScale = useTransform(progress, [0.15, 0.33], [0.96, 1]);
  const block1FadeOut = useTransform(progress, [0.33, 0.38], [1, 0]);

  // Block 2: 0.33 → 0.66
  const block2TextOpacity = useTransform(progress, [0.35, 0.50], [0, 1]);
  const block2TextY = useTransform(progress, [0.35, 0.50], [24, 0]);
  const block2VisualOpacity = useTransform(progress, [0.48, 0.66], [0, 1]);
  const block2VisualScale = useTransform(progress, [0.48, 0.66], [0.96, 1]);
  const block2FadeOut = useTransform(progress, [0.66, 0.71], [1, 0]);

  // Block 3: 0.66 → 1.0
  const block3TextOpacity = useTransform(progress, [0.68, 0.83], [0, 1]);
  const block3TextY = useTransform(progress, [0.68, 0.83], [24, 0]);
  const block3VisualOpacity = useTransform(progress, [0.81, 1.0], [0, 1]);
  const block3VisualScale = useTransform(progress, [0.81, 1.0], [0.96, 1]);

  const blocks = [
    {
      textOpacity: useTransform([block1TextOpacity, block1FadeOut] as MotionValue[], ([a, b]: number[]) => Math.min(a, b)),
      textY: block1TextY,
      visualOpacity: useTransform([block1VisualOpacity, block1FadeOut] as MotionValue[], ([a, b]: number[]) => Math.min(a, b)),
      visualScale: block1VisualScale,
    },
    {
      textOpacity: useTransform([block2TextOpacity, block2FadeOut] as MotionValue[], ([a, b]: number[]) => Math.min(a, b)),
      textY: block2TextY,
      visualOpacity: useTransform([block2VisualOpacity, block2FadeOut] as MotionValue[], ([a, b]: number[]) => Math.min(a, b)),
      visualScale: block2VisualScale,
    },
    {
      textOpacity: block3TextOpacity,
      textY: block3TextY,
      visualOpacity: block3VisualOpacity,
      visualScale: block3VisualScale,
    },
  ];

  return (
    <Container className="w-full">
      <div className="text-center mb-8">
        <SectionLabel number="03" title="Capabilities" />
        <h2 className="text-h2">Built for teams that run AI at scale</h2>
      </div>

      <div className="grid grid-cols-12 gap-6 relative" style={{ minHeight: 400 }}>
        {/* Text column */}
        <div className="col-span-7 relative">
          {FEATURE_BLOCKS.map((block, i) => (
            <motion.div
              key={block.title}
              className="absolute inset-0 flex items-center"
              style={{
                opacity: blocks[i].textOpacity,
                y: blocks[i].textY,
                willChange: "transform, opacity",
              }}
            >
              <FeatureTextBlock block={block} />
            </motion.div>
          ))}
        </div>

        {/* Visual column */}
        <div className="col-span-5 relative">
          {FEATURE_BLOCKS.map((block, i) => (
            <motion.div
              key={block.visual}
              className="absolute inset-0 flex items-center"
              style={{
                opacity: blocks[i].visualOpacity,
                scale: blocks[i].visualScale,
                willChange: "transform, opacity",
              }}
            >
              <div className="w-full">
                <FeatureVisualBlock visual={block.visual} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Container>
  );
}

function MobileFeatures() {
  return (
    <Container>
      <div className="text-center">
        <motion.div {...REVEAL.fadeInUp}>
          <SectionLabel number="03" title="Capabilities" />
        </motion.div>

        <motion.h2 className="text-h2 mb-16" {...REVEAL.fadeInUp}>
          Built for teams that run AI at scale
        </motion.h2>
      </div>

      <div className="flex flex-col gap-12 lg:gap-20">
        {FEATURE_BLOCKS.map((block, index) => {
          const isReversed = index === 1;
          return (
            <div
              key={block.title}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <motion.div
                className={`lg:col-span-7 ${isReversed ? "lg:order-2" : ""}`}
                {...REVEAL.fadeInUp}
              >
                <FeatureTextBlock block={block} />
              </motion.div>

              <motion.div
                className={`lg:col-span-5 ${isReversed ? "lg:order-1" : ""}`}
                {...REVEAL.scaleIn}
              >
                <FeatureVisualBlock visual={block.visual} />
              </motion.div>
            </div>
          );
        })}
      </div>
    </Container>
  );
}

export function Features() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <ScrollSection
        id="features"
        className="py-12 md:py-16 xl:py-24"
        style={{ backgroundColor: "var(--bg-primary)" }}
      >
        <MobileFeatures />
      </ScrollSection>
    );
  }

  return (
    <PinnedSection
      id="features"
      height="300vh"
      className="bg-[#0C0C0C]"
    >
      {(progress) => <PinnedFeatures progress={progress} />}
    </PinnedSection>
  );
}
