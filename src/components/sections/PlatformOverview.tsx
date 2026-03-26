"use client";

import { motion } from "framer-motion";
import { Activity, DollarSign, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Card } from "@/components/ui/Card";
import { ScrollSection } from "@/components/motion/ScrollSection";
import { ScrollHighlightText } from "@/components/motion/ScrollHighlightText";
import { useSectionScroll } from "@/hooks/useSectionScroll";
import { useIsMobile } from "@/hooks/useIsMobile";
import { REVEAL } from "@/lib/motion";
import { PLATFORM_CARDS } from "@/lib/constants";

const iconMap = {
  "activity": Activity,
  "dollar-sign": DollarSign,
  "shield-check": ShieldCheck,
} as const;

const SUBTEXT = "INVEXSAI gives infrastructure teams a single pane of glass for AI agent fleets — from deployment to decommission.";

function PlatformOverviewInner() {
  const isMobile = useIsMobile();
  const { ref, progress } = useSectionScroll();

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}>
      <Container>
        <div className="text-center">
          <motion.div {...REVEAL.fadeInUp}>
            <SectionLabel number="01" title="Platform" />
          </motion.div>

          <motion.h2 className="text-h2 mb-4" {...REVEAL.fadeInUp}>
            See every agent. Control every cost. Audit every action.
          </motion.h2>

          {isMobile ? (
            <p
              className="text-body-lg mx-auto mb-16"
              style={{ color: "var(--text-secondary)", maxWidth: 640 }}
            >
              {SUBTEXT}
            </p>
          ) : (
            <ScrollHighlightText
              text={SUBTEXT}
              className="text-body-lg mx-auto mb-16"
              scrollProgress={progress}
              progressStart={0.15}
              progressEnd={0.50}
            />
          )}

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            {...REVEAL.stagger.parent}
          >
            {PLATFORM_CARDS.map((card) => {
              const Icon = iconMap[card.icon];
              return (
                <motion.div key={card.title} {...REVEAL.stagger.child}>
                  <Card variant="interactive" padding="lg">
                    <div className="flex flex-col gap-3">
                      <Icon
                        size={24}
                        className="mb-1"
                        style={{ color: "var(--accent-primary)" }}
                      />
                      <h4 className="text-h4">{card.title}</h4>
                      <p
                        className="text-body"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {card.description}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </div>
  );
}

export function PlatformOverview() {
  return (
    <ScrollSection
      id="platform-overview"
      className="py-12 md:py-16 xl:py-24"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <PlatformOverviewInner />
    </ScrollSection>
  );
}
