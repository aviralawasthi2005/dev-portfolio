import Link from "next/link";
import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: "Résumé — Aviral Awasthi",
  description: "Printable résumé for Aviral Awasthi, Backend & Full-Stack Developer.",
};

export default function ResumePage() {
  const { hero, experience, projects, skills, education, contact } = portfolioData;

  return (
    <div className="min-h-screen bg-bg px-6 py-10 text-ink md:px-10">
      {/* Top Action Bar */}
      <div className="no-print mx-auto mb-8 flex max-w-4xl items-center justify-between border-b border-rule pb-4">
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-accent"
        >
          ← Back to portfolio
        </Link>
        <PrintResumeButton />
      </div>

      {/* Printable Sheet */}
      <main className="mx-auto max-w-4xl border border-rule-strong bg-bg p-8 sm:p-12">
        <header className="border-b border-rule pb-6">
          <h1 className="font-serif text-4xl font-medium tracking-tight text-ink">
            {hero.name}
          </h1>
          <p className="mt-2 text-base text-ink-muted">{hero.positioning}</p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-ink-muted">
            <span>Kanpur, India</span>
            <a href={`mailto:${contact.email}`} className="hover:text-accent">
              {contact.email}
            </a>
            <a href={contact.phoneHref} className="hover:text-accent">
              {contact.phone}
            </a>
            {contact.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                {social.label}
              </a>
            ))}
          </div>
        </header>

        {/* Experience */}
        <section className="mt-8">
          <h2 className="border-b border-rule pb-1.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Experience
          </h2>
          <div className="mt-4 space-y-5">
            {experience.items.map((item) => (
              <div key={item.id}>
                <div className="flex flex-col justify-between sm:flex-row sm:items-baseline">
                  <h3 className="font-serif text-lg font-medium text-ink">
                    {item.role} — <span className="text-ink-muted">{item.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-ink-subtle">
                    {item.period} · {item.location}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-ink-muted">
                  {item.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-8">
          <h2 className="border-b border-rule pb-1.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Selected Projects
          </h2>
          <div className="mt-4 space-y-4">
            {projects.items
              .filter((p) => !p.isPlaceholder)
              .map((project) => (
                <div key={project.number}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-lg font-medium text-ink">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[11px] text-ink-subtle">
                      {project.tags.join(" · ")}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink-muted">{project.description}</p>
                </div>
              ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mt-8">
          <h2 className="border-b border-rule pb-1.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Technical Skills
          </h2>
          <div className="mt-3 space-y-1.5 text-sm">
            {skills.groups.map((group) => (
              <p key={group.category}>
                <span className="font-mono text-xs font-medium text-ink">
                  {group.category}:{" "}
                </span>
                <span className="text-ink-muted">{group.items.join(", ")}</span>
              </p>
            ))}
          </div>
        </section>

        {/* Education & Achievements */}
        <section className="mt-8">
          <h2 className="border-b border-rule pb-1.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Education &amp; Achievements
          </h2>
          <div className="mt-3 space-y-2.5 text-sm">
            {education.degrees.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-col justify-between sm:flex-row sm:items-baseline"
              >
                <div>
                  <span className="font-medium text-ink">{edu.degree}</span>
                  <span className="text-ink-muted"> — {edu.institution}</span>
                  <span className="text-ink-subtle"> ({edu.detail})</span>
                </div>
                <span className="font-mono text-xs text-ink-subtle">{edu.period}</span>
              </div>
            ))}
            <p className="pt-1 text-ink-muted">
              <span className="font-medium text-ink">
                Finalist, Hackwith Uttar Pradesh 2025:
              </span>{" "}
              Selected among 2,500+ teams statewide.
            </p>
            <p className="text-ink-muted">
              <span className="font-medium text-ink">Certifications:</span>{" "}
              {education.certifications
                .map((c) => `${c.title} (${c.issuer}${c.year ? ` ${c.year}` : ""})`)
                .join(" · ")}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
