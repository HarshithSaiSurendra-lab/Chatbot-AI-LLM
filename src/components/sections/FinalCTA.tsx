"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { ScrollSection } from "@/components/motion/ScrollSection";
import { useParallax } from "@/hooks/useParallax";
import { useIsMobile } from "@/hooks/useIsMobile";
import { REVEAL } from "@/lib/motion";

export function FinalCTA() {
  const isMobile = useIsMobile();
  const { ref: bgRef, y: bgY } = useParallax(isMobile ? 0 : -60);

  return (
    <ScrollSection
      id="final-cta"
      disableExit={true}
      className="relative py-12 md:py-16 xl:py-24"
      style={{ background: "var(--bg-elevated)" }}
    >
      {/* Radial gradient overlay with parallax */}
      <motion.div
        ref={bgRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(59, 91, 247, 0.05) 0%, transparent 70%)",
          opacity: 0.1,
          y: bgY,
        }}
        {...REVEAL.fadeIn}
      />

      <Container>
        <motion.div
          className="max-w-[600px] mx-auto text-center"
          {...REVEAL.ctaEntry}
        >
          <h2 className="text-h2 mb-4">Deploy AI agents with confidence</h2>

          <p
            className="text-body-lg mb-10"
            style={{ color: "var(--text-secondary)" }}
          >
            Join the waitlist for early access. Be the first to bring order to
            your AI agent fleet.
          </p>

          <WaitlistForm variant="full" />
        </motion.div>
      </Container>
    </ScrollSection>
  );
}
