"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { hero } = portfolioData;
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [pingCount, setPingCount] = useState(0);

  const activeEndpoint = hero.notebookEndpoints[activeIndex];

  const handlePing = () => {
    setPingCount((c) => c + 1);
  };

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-6 pb-20 pt-14 md:px-10 md:pb-28 md:pt-24"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <span className="font-mono text-xs tracking-[0.14em] text-ink-muted uppercase">
              {hero.eyebrow}
            </span>
            <span className="inline-block -rotate-2 border border-accent bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-accent">
              {hero.stampLabel}
            </span>
          </div>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[clamp(3.25rem,8vw,6.25rem)] font-medium leading-[0.98] tracking-[-0.03em] text-ink"
          >
            {hero.name}
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl"
          >
            {hero.positioning}
          </motion.p>

          {/* Availability Note */}
          <div className="mt-6 flex items-center gap-2.5 font-mono text-xs text-ink-muted">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>{hero.availability}</span>
          </div>

          {/* CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={hero.primaryCta.href}
              className="group inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-bg transition-colors hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <span>{hero.primaryCta.label}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>

            <Link
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 border border-rule-strong bg-transparent px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-ink transition-colors hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <span>{hero.secondaryCta.label}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        {/* Right Offset Interactive API Notebook */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 lg:mt-6"
        >
          <div className="border border-rule-strong bg-surface/75 shadow-[6px_6px_0px_0px_var(--rule)]">
            {/* Notebook Header */}
            <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  API NOTEBOOK
                </span>
                <span className="font-mono text-[11px] text-ink-subtle">
                  · v1.0
                </span>
              </div>
              <button
                type="button"
                onClick={handlePing}
                className="border border-rule-strong px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink transition-colors hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Ping ↻
              </button>
            </div>

            {/* Endpoint Tabs */}
            <div
              role="tablist"
              aria-label="Inspect developer API endpoints"
              className="flex flex-col border-b border-rule divide-y divide-rule"
            >
              {hero.notebookEndpoints.map((ep, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={ep.path}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center justify-between px-4 py-2.5 text-left font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${
                      isSelected
                        ? "bg-bg text-ink"
                        : "text-ink-muted hover:bg-surface-hover hover:text-ink"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <span
                        className={`text-[10px] font-medium ${
                          isSelected ? "text-accent" : "text-ink-subtle"
                        }`}
                      >
                        {ep.method}
                      </span>
                      <span className="truncate">{ep.path}</span>
                    </span>
                    <span className="ml-2 shrink-0 text-[10px] text-ink-subtle">
                      {isSelected ? "●" : "○"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Response Body */}
            <div className="p-4">
              <div className="mb-2.5 flex items-center justify-between font-mono text-[11px]">
                <span className="text-accent font-medium">
                  {activeEndpoint.status}
                </span>
                <span className="text-ink-subtle">
                  {activeEndpoint.latency}
                  {pingCount > 0 ? ` · req #${pingCount + 1}` : ""}
                </span>
              </div>
              <motion.pre
                key={`${activeEndpoint.path}-${pingCount}`}
                initial={shouldReduceMotion ? false : { opacity: 0.4 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="overflow-x-auto bg-bg/80 p-3.5 font-mono text-[11.5px] leading-relaxed text-ink border border-rule"
              >
                <code>{activeEndpoint.payload}</code>
              </motion.pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
