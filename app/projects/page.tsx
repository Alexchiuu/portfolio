import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "../components/Section";
import { profile, projects } from "../content";

export const metadata: Metadata = {
  title: "Projects",
  description: `Selected engineering and software projects by ${profile.name}.`,
};

const objectPosition = {
  center: "object-center",
  left: "object-left",
  right: "object-right",
  top: "object-top",
  bottom: "object-bottom",
} as const;

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        label="Projects"
        title="Selected projects"
        intro="Work across embedded systems, robotics, software and interface design. Each entry links to its source repository."
      />

      <ol className="container-page">
        {projects.map((project, i) => (
          <li
            key={project.id}
            id={project.id}
            className="grid scroll-mt-6 gap-8 border-t border-black py-12 md:grid-cols-12 md:gap-10 md:py-16"
          >
            <div className="md:col-span-5">
              {project.image && (
                <figure className="relative aspect-[3/2] overflow-hidden border border-black bg-white">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    loading={i === 0 ? "eager" : undefined}
                    sizes="(min-width: 1216px) 460px, (min-width: 768px) 38vw, 100vw"
                    className={`${
                      project.image.fit === "contain" ? "object-contain" : "object-cover"
                    } ${objectPosition[project.image.position ?? "center"]}`}
                  />
                </figure>
              )}
            </div>

            <div className="md:col-span-7">
              <p className="label">
                {String(i + 1).padStart(2, "0")} · {project.kind}
                {project.year && ` · ${project.year}`}
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">
                {project.title}
              </h2>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-neutral-700">
                {project.description}
              </p>

              {project.award && (
                <p className="mt-6 border-l-2 border-black pl-4">
                  <span className="label block">Recognition</span>
                  <span className="mt-1 block">{project.award}</span>
                </p>
              )}

              <dl className="mt-6 border-t border-neutral-300 pt-4">
                <dt className="label">Built with</dt>
                <dd className="mt-1">{project.stack.join(" · ")}</dd>
              </dl>

              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary mt-8"
              >
                View source on GitHub
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
