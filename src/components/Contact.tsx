"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "./SectionWrapper";
import { Reveal } from "./MotionPrimitives";

export function Contact() {
  const { contact } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable
    }
  };

  return (
    <SectionWrapper id="contact" number={contact.number} label={contact.label}>
      <Reveal>
        <h2 className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.03em] text-ink">
          {contact.heading}
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[17px]">
          {contact.subtext}
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-rule pt-8 sm:grid-cols-2">
          {/* Direct Email & Phone */}
          <div className="space-y-5">
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                Email
              </span>
              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="editorial-link font-serif text-lg font-medium text-ink hover:text-accent sm:text-xl"
                >
                  {contact.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="border border-rule-strong px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted transition-colors hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              </div>
            </div>

            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                Phone
              </span>
              <a
                href={contact.phoneHref}
                className="editorial-link mt-1.5 font-mono text-sm text-ink hover:text-accent"
              >
                {contact.phone}
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              Elsewhere
            </span>
            <ul className="mt-3 space-y-2.5">
              {contact.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link font-mono text-sm text-ink hover:text-accent"
                  >
                    <span>{social.label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      {/* Simple Editorial Footer */}
      <footer className="mt-20 flex flex-col justify-between gap-4 border-t border-rule pt-8 font-mono text-xs text-ink-subtle sm:flex-row sm:items-center">
        <p>© 2026 Aviral Awasthi · Kanpur, India</p>
        <p>Built with Next.js, Tailwind CSS &amp; Framer Motion</p>
      </footer>
    </SectionWrapper>
  );
}
