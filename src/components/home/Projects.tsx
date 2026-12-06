import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";

import { Section } from "@/components/ui/Section";
import { buttonPrimary, buttonSecondary, textLink } from "@/components/ui/styles";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/home";

type ProjectsProps = {
  projects: Project[];
};

/** Readable address for the project: live domain, else the repo path. */
function address(project: Project, hasLiveLink: boolean) {
  const url = hasLiveLink ? project.href : project.repoHref;
  if (!url) return null;
  const { host, pathname } = new URL(url);
  return `${host.replace(/^www\./, "")}${hasLiveLink ? "" : pathname}`;
}

function ProjectMedia({ project }: { project: Project }) {
  return (
    <div
      data-spotlight
      className="overflow-hidden rounded-2xl bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] ring-1 ring-line-strong/70"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1152px) 640px, 100vw"
            className="media-drift object-cover object-top transition-[scale] duration-700 ease-(--ease) group-hover:scale-[1.04]"
          />
        ) : (
          // Placeholder until a real screenshot is added in src/data/home.ts.
          <div className="hero-field flex size-full flex-col items-center justify-center gap-3 p-6 text-center [mask-image:none]">
            <span className="font-display text-4xl font-semibold tracking-tight text-fg/80 sm:text-5xl">
              {project.name}
            </span>
            <span className="text-[15px] text-muted">Screenshot coming soon</span>
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectFeature({ project, index }: { project: Project; index: number }) {
  const hasLiveLink = project.href.startsWith("http");
  const where = address(project, hasLiveLink);

  return (
    <article className="reveal group grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <div className={cn("lg:col-span-7", index % 2 === 1 && "lg:order-last")}>
        {hasLiveLink ? (
          // Duplicate of the button below for pointer users; hidden from keyboard and screen readers.
          <a href={project.href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="block">
            <ProjectMedia project={project} />
          </a>
        ) : (
          <ProjectMedia project={project} />
        )}
      </div>

      <div className="lg:col-span-5">
        <p className="flex items-center gap-3 text-[15px] text-muted">
          <span className="font-display text-lg font-semibold tabular-nums text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          {project.status ? (
            <>
              <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
              {project.status}
            </>
          ) : null}
        </p>

        <h3 className="mt-4 font-display text-4xl font-semibold leading-none tracking-[-0.03em] sm:text-5xl">
          {project.name}
        </h3>
        {where ? <p className="mt-2 text-[15px] text-muted">{where}</p> : null}
        <p className="mt-5 text-lg">{project.headline}</p>

        <h4 className="mt-7 text-[15px] font-medium text-muted">Impact</h4>
        <ul className="mt-2 space-y-2">
          {project.metrics.map((metric) => (
            <li key={metric} className="flex gap-3">
              <span aria-hidden="true" className="mt-[13px] h-px w-4 shrink-0 bg-accent" />
              {metric}
            </li>
          ))}
        </ul>

        <h4 className="mt-7 text-[15px] font-medium text-muted">Built with</h4>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[15px]">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        {project.caseStudy ? (
          <a href={`/projects/${project.caseStudy.slug}`} className={cn(textLink, "mt-7 inline-block")}>
            Read the {project.name} case study
          </a>
        ) : null}

        {hasLiveLink || project.repoHref ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {hasLiveLink ? (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                data-magnetic
                className={buttonPrimary}
                aria-label={`${project.ctaLabel}: ${project.name} (opens in a new tab)`}
              >
                {project.ctaLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : null}
            {project.repoHref ? (
              <a
                href={project.repoHref}
                target="_blank"
                rel="noreferrer"
                className={buttonSecondary}
                aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
              >
                <Github size={16} aria-hidden="true" />
                Code
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <Section
      id="projects"
      title="Selected work"
      intro="Live products and open-source builds, with what each one does in production."
    >
      <div className="space-y-28 md:space-y-40">
        {projects.map((project, index) => (
          <ProjectFeature key={project.name} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
}
