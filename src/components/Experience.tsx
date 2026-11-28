import React from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "./SectionWrapper";
import { Reveal } from "./MotionPrimitives";

export function Experience() {
  const { experience } = portfolioData;

  return (
    <SectionWrapper
      id="experience"
      number={experience.number}
      label={experience.label}
      heading={experience.heading}
    >
      <div className="relative border-l border-rule pl-6 sm:pl-8">
        <div className="space-y-12">
          {experience.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="relative">
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border ${
                    idx === 0
                      ? "border-accent bg-accent"
                      : "border-rule-strong bg-bg"
                  } sm:-left-[37px]`}
                />

                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-ink sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-ink-muted">
                      {item.company}
                      <span className="mx-2 text-ink-subtle">·</span>
                      <span className="font-normal text-ink-subtle">
                        {item.location}
                      </span>
                    </p>
                  </div>

                  <time className="shrink-0 font-mono text-xs tracking-wide text-accent sm:text-right">
                    {item.period}
                  </time>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-subtle"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {item.stack && item.stack.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-rule bg-surface/60 px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
