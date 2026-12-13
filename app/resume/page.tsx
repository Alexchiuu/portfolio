import type { Metadata } from "next";
import PrintButton from "../components/PrintButton";
import {
  displayUrl,
  education,
  honors,
  leadership,
  links,
  profile,
  projects,
  research,
  skills,
  type Entry,
} from "../content";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${profile.name}, ${profile.role.toLowerCase()} at ${profile.institution}.`,
};

export default function ResumePage() {
  const professionalLinks = links.filter((link) => link.professional);

  return (
    <div className="container-page py-10 md:py-16 print:max-w-none print:p-0">
      {/* Toolbar (screen only) */}
      <div className="mx-auto flex max-w-[52rem] flex-wrap items-center justify-between gap-4 print:hidden">
        <p className="label">Résumé</p>
        <div className="flex flex-wrap gap-3">
          {profile.resumePdf && (
            <a href={profile.resumePdf} download className="btn btn-secondary">
              Download PDF
            </a>
          )}
          <PrintButton className="btn btn-primary" />
        </div>
      </div>

      <article className="mx-auto mt-6 max-w-[52rem] border border-black px-6 py-10 sm:px-10 md:px-14 md:py-14 print:mt-0 print:max-w-none print:border-0 print:p-0">
        <header className="border-b-2 border-black pb-6 print:pb-4">
          <h1 className="font-serif text-5xl leading-none tracking-[-0.02em]">
            {profile.name}
          </h1>
          <p className="mt-3 text-lg">
            {profile.role}, {profile.institution}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-neutral-700">
            <li>{profile.location}</li>
            {profile.email && (
              <li>
                <a href={`mailto:${profile.email}`} className="link">
                  {profile.email}
                </a>
              </li>
            )}
            {professionalLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link" target="_blank" rel="noopener noreferrer">
                  {displayUrl(link.href)}
                </a>
              </li>
            ))}
          </ul>
        </header>

        <ResumeSection title="Education">
          {education.map((entry) => (
            <ResumeEntry key={entry.title} entry={entry} />
          ))}
        </ResumeSection>

        <ResumeSection title="Research Experience">
          {research.map((entry) => (
            <ResumeEntry key={entry.title} entry={entry} />
          ))}
        </ResumeSection>

        <ResumeSection title="Leadership & Teaching">
          {leadership.map((entry) => (
            <ResumeEntry key={entry.title} entry={entry} />
          ))}
        </ResumeSection>

        <ResumeSection title="Honors & Awards">
          <ul className="space-y-1.5">
            {honors.map((honor) => (
              <li key={honor.event} className="break-inside-avoid">
                <span className="font-semibold">{honor.event}</span> — {honor.result}
                {honor.note && <span className="text-neutral-600"> · {honor.note}</span>}
              </li>
            ))}
          </ul>
        </ResumeSection>

        <ResumeSection title="Selected Projects">
          <ul className="space-y-2.5 print:space-y-1.5">
            {projects.map((project) => (
              <li key={project.id} className="break-inside-avoid">
                <span className="font-semibold">{project.title}</span> — {project.summary}{" "}
                <a
                  href={project.repo}
                  className="text-sm [overflow-wrap:anywhere] text-neutral-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {displayUrl(project.repo)}
                </a>
              </li>
            ))}
          </ul>
        </ResumeSection>

        <ResumeSection title="Skills">
          <dl className="space-y-1.5">
            {skills.map((group) => (
              <div key={group.label} className="grid gap-x-6 sm:grid-cols-[16rem_1fr]">
                <dt className="font-semibold">{group.label}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </ResumeSection>
      </article>
    </div>
  );
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-9 print:mt-4">
      <h2 className="break-after-avoid border-b border-black pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase">
        {title}
      </h2>
      <div className="mt-4 space-y-5 leading-relaxed print:mt-2 print:space-y-2.5 print:leading-snug">
        {children}
      </div>
    </section>
  );
}

function ResumeEntry({ entry }: { entry: Entry }) {
  const aside = [entry.meta, entry.period].filter(Boolean).join(" · ");

  return (
    <div className="break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="font-semibold">{entry.title}</h3>
        {aside && <p className="text-sm text-neutral-600">{aside}</p>}
      </div>
      {entry.subtitle && <p className="font-serif text-[1.075rem] italic">{entry.subtitle}</p>}
      {entry.points && entry.points.length > 0 && (
        <ul className="mt-1.5 list-[square] space-y-0.5 pl-5 marker:text-neutral-500 print:mt-1">
          {entry.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
