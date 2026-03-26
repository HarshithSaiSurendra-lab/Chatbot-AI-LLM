"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Key, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ScrollSection } from "@/components/motion/ScrollSection";
import { REVEAL } from "@/lib/motion";
import { TESTIMONIALS } from "@/lib/constants";

const SECURITY_BADGES = [
  { icon: Shield, label: "SOC 2 Type II" },
  { icon: Lock, label: "GDPR Ready" },
  { icon: Key, label: "SSO / SAML" },
  { icon: Clock, label: "99.9% SLA" },
];

export function SocialProof() {
  return (
    <ScrollSection
      id="social-proof"
      className="py-12 md:py-16 xl:py-24"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <Container>
        <div className="text-center">
          <motion.div {...REVEAL.fadeInUp}>
            <SectionLabel number="05" title="Trusted" />
          </motion.div>

          <motion.h2 className="text-h2 mb-12" {...REVEAL.fadeInUp}>
            Built with the teams that need it most
          </motion.h2>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          {...REVEAL.stagger.parent}
        >
          {TESTIMONIALS.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              className="rounded-lg p-6"
              style={{
                backgroundColor: "var(--bg-elevated)",
                border: "1px solid var(--border-subtle)",
              }}
              {...REVEAL.stagger.child}
            >
              <div>
                <span
                  className="block leading-none"
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "32px",
                    lineHeight: 1,
                  }}
                >
                  {"\u201C"}
                </span>
                <p
                  className="text-body-lg italic"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {testimonial.quote}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <div
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-body-sm"
                  style={{
                    backgroundColor: "var(--bg-surface-2)",
                    color: "var(--text-muted)",
                  }}
                >
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div
                    className="text-body font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {testimonial.name}
                  </div>
                  <div
                    className="text-body-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {testimonial.title}, {testimonial.company}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-row gap-2">
                {testimonial.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[12px] rounded-sm"
                    style={{
                      backgroundColor: "var(--accent-subtle-bg)",
                      border: "1px solid var(--accent-subtle-border)",
                      padding: "2px 8px",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 flex flex-row items-center justify-center gap-8"
          {...REVEAL.fadeIn}
          transition={{ ...REVEAL.fadeIn.transition, delay: 0.2 }}
        >
          {SECURITY_BADGES.map((badge) => (
            <div
              key={badge.label}
              className="flex flex-col items-center gap-2"
            >
              <div
                className="flex h-12 items-center justify-center"
                style={{ color: "var(--text-muted)" }}
              >
                <badge.icon size={24} />
              </div>
              <span className="text-caption">{badge.label}</span>
            </div>
          ))}
        </motion.div>
      </Container>
    </ScrollSection>
  );
}
