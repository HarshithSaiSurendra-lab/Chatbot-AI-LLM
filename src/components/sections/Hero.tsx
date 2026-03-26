"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { DashboardMock } from "@/components/dashboard/DashboardMock";
import { ScrollSection } from "@/components/motion/ScrollSection";
import { useParallax } from "@/hooks/useParallax";
import { useIsMobile } from "@/hooks/useIsMobile";
import { EASE } from "@/lib/motion";

const heroChild = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: EASE.expressive, delay },
});

export function Hero() {
  const isMobile = useIsMobile();
  const { ref: mockParallaxRef, y: mockY } = useParallax(isMobile ? 0 : -20);
  const { ref: bgParallaxRef, y: bgY } = useParallax(isMobile ? 0 : -80);

  return (
    <ScrollSection id="hero" disableExit={true} className="relative" style={{ backgroundColor: "var(--bg-primary)" }}>
      {/* Decorative radial gradient with parallax */}
      <motion.div
        ref={bgParallaxRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 30%, rgba(59, 91, 247, 0.06) 0%, transparent 70%)",
          backgroundSize: "200% 200%",
          animation: "gradient-shift 8s linear infinite alternate",
          y: bgY,
        }}
      />

      <Container className="relative z-10 pt-[160px] pb-12 md:pb-16 xl:pb-24">
        <div className="flex flex-col items-center text-center">
          {/* Eyebrow badge */}
          <motion.span
            className="font-mono text-[12px] mb-6 inline-block"
            style={{
              backgroundColor: "var(--accent-subtle-bg)",
              border: "1px solid var(--accent-subtle-border)",
              padding: "4px 12px",
              borderRadius: "9999px",
              color: "var(--text-secondary)",
            }}
            {...heroChild(0)}
          >
            Now in Early Access
          </motion.span>

          {/* Headline */}
          <motion.h1
            className="text-hero-gradient max-w-[720px] mb-5"
            {...heroChild(0.075)}
          >
            The control plane for your AI agent fleet
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-body-lg max-w-[560px] mb-10"
            style={{ color: "var(--text-secondary)" }}
            {...heroChild(0.15)}
          >
            Monitor, manage, and optimize every AI agent across your
            infrastructure. One dashboard. Full visibility. Enterprise-grade
            control.
          </motion.p>

          {/* CTA row */}
          <motion.div
            className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto"
            {...heroChild(0.225)}
          >
            <Button
              variant="primary"
              size="lg"
              href="#final-cta"
              fullWidth
              className="sm:w-auto"
            >
              Join the Waitlist
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href="#platform-overview"
              fullWidth
              className="sm:w-auto"
            >
              Request a Demo
            </Button>
          </motion.div>
        </div>

        {/* Hero visual with parallax */}
        <motion.div
          ref={mockParallaxRef}
          className="mt-16 w-full max-w-[1000px] mx-auto"
          style={{ y: mockY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: EASE.expressive, delay: 0.3 }}
        >
          <DashboardMock variant="fleet-overview" />
        </motion.div>
      </Container>
    </ScrollSection>
  );
}
