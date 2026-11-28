import React from "react";
import { Reveal } from "./MotionPrimitives";

interface SectionWrapperProps {
  id: string;
  number: string;
  label: string;
  heading?: string;
  children: React.ReactNode;
}

export function SectionWrapper({
  id,
  number,
  label,
  heading,
  children,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className="mx-auto max-w-6xl border-t border-rule px-6 py-16 md:px-10 md:py-24"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
        {/* Left Sticky/Marginalia Rail */}
        <div className="md:col-span-3">
          <div className="md:sticky md:top-24">
            <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] uppercase">
              <span className="font-medium text-accent">{number}</span>
              <span className="text-ink-subtle">/</span>
              <span className="text-ink-muted">{label}</span>
            </div>
          </div>
        </div>

        {/* Right Editorial Content */}
        <div className="md:col-span-9">
          {heading && (
            <Reveal>
              <h2 className="mb-10 font-serif text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em] text-ink">
                {heading}
              </h2>
            </Reveal>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
