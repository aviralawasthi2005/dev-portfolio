import React from "react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "./SectionWrapper";
import { Reveal } from "./MotionPrimitives";

export function About() {
  const { about } = portfolioData;

  return (
    <SectionWrapper
      id="about"
      number={about.number}
      label={about.label}
      heading={about.heading}
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
        <Reveal delay={0.05} className="md:col-span-8">
          <div className="space-y-5 text-base leading-[1.75] text-ink-muted sm:text-[17px]">
            {about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-4">
          <figure className="mx-auto max-w-[260px] border border-rule-strong bg-surface p-2.5 shadow-[5px_5px_0px_0px_var(--rule)] md:mx-0 md:max-w-none">
            <div className="relative aspect-square w-full overflow-hidden border border-rule bg-bg">
              <Image
                src={about.image.src}
                alt={about.image.alt}
                fill
                sizes="(max-width: 768px) 260px, 240px"
                className="object-cover object-top"
                priority
              />
            </div>
            <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-wider text-ink-muted uppercase">
              <span>{about.image.caption}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            </figcaption>
          </figure>
        </Reveal>
      </div>

      {/* Marginalia Stat Strip */}
      <Reveal delay={0.12}>
        <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-rule pt-8 sm:grid-cols-3">
          {about.highlights.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                {item.label}
              </dt>
              <dd className="mt-1.5 font-serif text-lg font-medium text-ink">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </SectionWrapper>
  );
}
