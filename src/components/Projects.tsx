import React from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "./SectionWrapper";
import { Reveal } from "./MotionPrimitives";

export function Projects() {
  const { projects } = portfolioData;

  return (
    <SectionWrapper
      id="projects"
      number={projects.number}
      label={projects.label}
      heading={projects.heading}
    >
      <div className="divide-y divide-rule border-t border-b border-rule">
        {projects.items.map((project, idx) => (
          <Reveal key={project.number} delay={idx * 0.06}>
            <article
              className={`group py-10 transition-colors md:py-12 ${
                project.isPlaceholder ? "opacity-85" : ""
              }`}
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                {/* Project Index & Status */}
                <div className="flex items-center justify-between lg:col-span-2 lg:flex-col lg:items-start lg:justify-start">
                  <span className="font-mono text-sm font-medium text-accent">
                    {project.number}
                  </span>
                  {project.statusNote && (
                    <span className="border border-dashed border-accent/60 px-2 py-0.5 font-mono text-[10px] tracking-wider text-accent lg:mt-3">
                      {project.statusNote}
                    </span>
                  )}
                </div>

                {/* Project Body */}
                <div className="lg:col-span-10">
                  <h3 className="font-serif text-2xl font-medium leading-snug text-ink transition-colors group-hover:text-accent sm:text-3xl">
                    {project.title}
                  </h3>

                  {/* One-line Problem Statement */}
                  <p className="mt-3 border-l-2 border-accent pl-4 text-sm font-medium italic text-ink sm:text-base">
                    {project.problem}
                  </p>

                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-[15.5px]">
                    {project.description}
                  </p>

                  {/* Tech Tags + Links */}
                  <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-rule bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    {!project.isPlaceholder ? (
                      <div className="flex items-center gap-6 shrink-0">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link font-mono text-xs font-medium uppercase tracking-wider text-ink hover:text-accent"
                          >
                            <span>Live</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {project.codeUrl && (
                          <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link font-mono text-xs font-medium uppercase tracking-wider text-ink-muted hover:text-ink"
                          >
                            <span>Code</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    ) : (
                      <span className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                        Slot reserved in data/portfolio.ts
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
