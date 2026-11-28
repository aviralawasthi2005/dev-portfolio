import React from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "./SectionWrapper";
import { Reveal } from "./MotionPrimitives";

export function Education() {
  const { education } = portfolioData;

  return (
    <SectionWrapper
      id="education"
      number={education.number}
      label={education.label}
      heading={education.heading}
    >
      <div className="space-y-14">
        {/* Degrees */}
        <div>
          <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle">
            Academic Degrees
          </h3>
          <div className="divide-y divide-rule border-t border-b border-rule">
            {education.degrees.map((edu, idx) => (
              <Reveal key={edu.degree} delay={idx * 0.05}>
                <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-baseline">
                  <div>
                    <h4 className="font-serif text-xl font-medium text-ink">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm text-ink-muted">
                      {edu.institution}
                    </p>
                    <p className="mt-1.5 font-mono text-xs text-ink-subtle">
                      {edu.detail}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs tracking-wide text-accent">
                    {edu.period}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Achievements & Certifications */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle">
              Recognition
            </h3>
            {education.achievements.map((ach) => (
              <Reveal key={ach.title}>
                <div className="border border-rule-strong bg-surface/70 p-5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-accent">
                    <span>HACKATHON</span>
                    {ach.year && <span>{ach.year}</span>}
                  </div>
                  <h4 className="mt-2 font-serif text-lg font-medium text-ink">
                    {ach.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {ach.issuer}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-7">
            <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle">
              Certifications
            </h3>
            <ul className="divide-y divide-rule border-t border-b border-rule">
              {education.certifications.map((cert, idx) => (
                <Reveal key={cert.title} delay={idx * 0.04}>
                  <li className="flex items-baseline justify-between gap-4 py-3.5">
                    <div>
                      <span className="text-sm font-medium text-ink sm:text-[15px]">
                        {cert.title}
                      </span>
                      <span className="mx-2 text-ink-subtle">·</span>
                      <span className="text-sm text-ink-muted">
                        {cert.issuer}
                      </span>
                    </div>
                    {cert.year && (
                      <span className="shrink-0 font-mono text-xs text-ink-subtle">
                        {cert.year}
                      </span>
                    )}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
