"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { NAV_LINKS, NAV_CTA } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (href.startsWith("#")) {
        e.preventDefault();
        const el = document.getElementById(href.slice(1));
        if (el && lenis) {
          lenis.scrollTo(el, { offset: 0, duration: 1.2 });
        }
        setMobileOpen(false);
      }
    },
    [lenis]
  );

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[100] h-[60px] flex items-center justify-between px-6 md:px-8 xl:px-20"
        style={{
          backgroundColor: scrolled ? "rgba(12,12,12,0.80)" : "transparent",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.06)"
            : "1px solid transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
          transition:
            "background-color 200ms cubic-bezier(0.4,0,0.2,1), backdrop-filter 200ms cubic-bezier(0.4,0,0.2,1), border-color 200ms cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <Link
          href="/"
          className="text-[18px] font-bold tracking-tight text-[var(--text-primary)]"
        >
          INVEXSAI
        </Link>

        <div className="hidden md:flex items-center gap-6 xl:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 text-sm font-medium"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href={NAV_CTA.href}
            onClick={(e) => handleNavClick(e, NAV_CTA.href)}
          >
            <Button variant="primary" size="sm">
              {NAV_CTA.label}
            </Button>
          </a>
        </div>

        <button
          className="md:hidden flex flex-col justify-center items-center w-6 h-6 gap-[5px]"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <span className="block w-6 h-[2px] bg-[var(--text-primary)]" />
          <span className="block w-6 h-[2px] bg-[var(--text-primary)]" />
          <span className="block w-6 h-[2px] bg-[var(--text-primary)]" />
        </button>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[100] bg-[var(--bg-primary)] flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              className="absolute top-4 right-6 w-6 h-6 flex items-center justify-center"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--text-primary)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <nav className="flex flex-col items-center gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[20px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 font-medium"
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={NAV_CTA.href}
                onClick={(e) => handleNavClick(e, NAV_CTA.href)}
              >
                <Button variant="primary" size="sm">
                  {NAV_CTA.label}
                </Button>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
