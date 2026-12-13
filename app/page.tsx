import Link from "next/link";
import { Section } from "./components/Section";
import { honors, profile, projects, skills } from "./content";

export default function Home() {
  const featured = projects.filter((project) => project.featured);
  const facts = [
    { label: "Discipline", value: profile.discipline },
    { label: "Institution", value: profile.institution },
    { label: "Location", value: profile.location },
    { label: "Focus", value: profile.focus },
  ];

  return (
    <>
      {/* Introduction */}
      <section className="container-page pt-16 pb-14 md:pt-28 md:pb-20">
        <p className="label">{profile.role}</p>
        <h1 className="mt-6 font-serif text-[3.75rem] leading-[0.95] tracking-[-0.025em] sm:text-7xl md:text-8xl">
          {profile.name}
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-snug text-neutral-700 md:text-2xl">
          {profile.headline}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/resume" className="btn btn-primary">
            View résumé
          </Link>
          <Link href="/projects" className="btn btn-secondary">
            Selected projects
          </Link>
        </div>
      </section>

      {/* At a glance */}
      <section aria-label="At a glance" className="container-page pb-16 md:pb-24">
        <dl className="grid grid-cols-1 gap-px border border-black bg-black sm:grid-cols-2 lg:grid-cols-5">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-white p-5">
              <dt className="label">{fact.label}</dt>
              <dd className="mt-2 font-serif text-lg leading-snug">{fact.value}</dd>
            </div>
          ))}
          <div className="bg-black p-5 text-white sm:col-span-2 lg:col-span-1">
            <dt className="label text-neutral-400">Status</dt>
            <dd className="mt-2 font-serif text-lg leading-snug">
              {profile.availability}
            </dd>
          </div>
        </dl>
      </section>

      <Section index="01" title="Profile" id="profile">
        <div className="max-w-3xl space-y-5">
          <p className="font-serif text-2xl leading-snug md:text-[1.75rem]">
            {profile.about[0]}
          </p>
          {profile.about.slice(1).map((paragraph) => (
            <p key={paragraph} className="text-lg leading-relaxed text-neutral-700">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section index="02" title="Selected work" id="work">
        <ol className="border-y border-black">
          {featured.map((project, i) => (
            <li key={project.id} className="border-t border-neutral-300 first:border-t-0">
              <Link
                href={`/projects#${project.id}`}
                className="group grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-1 py-6 md:grid-cols-[3rem_1fr_auto] md:items-baseline md:gap-x-6"
              >
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-serif text-2xl leading-tight underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:decoration-black">
                    {project.title}
                  </span>
                  <span className="mt-2 block leading-relaxed text-neutral-600">
                    {project.summary}
                  </span>
                </span>
                <span className="label col-start-2 md:col-start-3 md:text-right">
                  {project.kind}
                  {project.year && ` · ${project.year}`}
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <Link href="/projects" className="link mt-6 inline-block text-sm font-medium">
          All projects →
        </Link>
      </Section>

      <Section index="03" title="Recognition" id="recognition">
        <table className="w-full border-y border-black text-left">
          <thead className="sr-only">
            <tr>
              <th scope="col">Competition</th>
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {honors.map((honor) => (
              <tr key={honor.event} className="border-t border-neutral-300 first:border-t-0">
                <th
                  scope="row"
                  className="w-2/5 py-5 pr-6 align-top font-serif text-lg font-normal leading-snug"
                >
                  {honor.event}
                </th>
                <td className="py-5 align-top leading-snug">
                  {honor.result}
                  {honor.note && (
                    <span className="mt-1 block text-sm text-neutral-600">{honor.note}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section index="04" title="Skills" id="skills">
        <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          {skills.map((group) => (
            <div key={group.label}>
              <h3 className="label border-b border-black pb-2">{group.label}</h3>
              <ul className="mt-4 space-y-2 text-lg">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
