import React from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "./SectionWrapper";
import { Reveal } from "./MotionPrimitives";

export function Skills() {
  const { skills } = portfolioData;

  return (
    <SectionWrapper
      id="skills"
      number={skills.number}
      label={skills.label}
      heading={skills.heading}
    >
      <div className="divide-y divide-rule border-t border-b border-rule">
        {skills.groups.map((group, idx) => (
          <Reveal key={group.category} delay={idx * 0.04}>
            <div className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent sm:col-span-3">
                {group.category}
              </h3>
              <p className="text-base leading-relaxed text-ink sm:col-span-9 sm:text-[17px]">
                {group.items.map((item, itemIdx) => (
                  <React.Fragment key={item}>
                    <span>{item}</span>
                    {itemIdx < group.items.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mx-2.5 text-ink-subtle select-none"
                      >
                        /
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
