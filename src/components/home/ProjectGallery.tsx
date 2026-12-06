import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowUpRight, ChevronDown, GitPullRequest, Github } from "lucide-react";

import { Section } from "@/components/ui/Section";
import { buttonPrimary, buttonSecondary, textLink } from "@/components/ui/styles";
import { cn } from "@/lib/utils";
import type { GalleryProject } from "@/types/home";

// Fixed bar heights so server and client render the same waveform.
const wave = [28, 52, 76, 44, 92, 60, 36, 84, 100, 68, 40, 72, 56, 88, 48, 30, 64, 80, 46, 24];

/** Drawn preview for projects with no screenshot, shaped after what the project is. */
function Preview({ project }: { project: GalleryProject }) {
  if (project.preview === "voice") {
    return (
      <div className="flex size-full flex-col items-center justify-center gap-6 p-8">
        <div className="flex h-24 items-center gap-1.5">
          {wave.map((height, i) => (
            <span
              key={i}
              className="gallery-wave w-1.5 rounded-full bg-(--card-accent)"
              style={{ height: `${height}%`, animationDelay: `${(i % 7) * 120}ms`, opacity: 0.45 + height / 200 }}
            />
          ))}
        </div>
        <span className="font-display text-2xl font-semibold tracking-tight text-fg/85">{project.name}</span>
      </div>
    );
  }

  // "platform": an empty app window, for a web platform without a public demo.
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-sm overflow-hidden rounded-xl bg-bg/70 ring-1 ring-line-strong/70">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="size-2 rounded-full bg-(--card-accent)" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
        </div>
        <div className="space-y-3 p-5">
          <span className="block font-display text-2xl font-semibold tracking-tight text-fg/85">{project.name}</span>
          <span className="block h-2 w-4/5 rounded-full bg-line-strong/70" />
          <span className="block h-2 w-3/5 rounded-full bg-line-strong/70" />
          <div className="grid grid-cols-3 gap-2 pt-2">
            <span className="h-10 rounded-md bg-(--card-accent)/25" />
            <span className="h-10 rounded-md bg-line/80" />
            <span className="h-10 rounded-md bg-line/80" />
          </div>
        </div>
      </div>
    </div>
  );
}

function GalleryCard({ project, wide, last }: { project: GalleryProject; wide: boolean; last: boolean }) {
  return (
    <li
      data-spotlight
      style={{ "--card-accent": project.accent } as CSSProperties}
      className={cn(
        "reveal group flex flex-col overflow-hidden rounded-2xl bg-surface/60 ring-1 ring-line/70 transition-shadow duration-300 ease-(--ease) hover:ring-(--card-accent)/60 focus-within:ring-(--card-accent)/60",
        wide ? "lg:col-span-3" : "lg:col-span-2",
        // An odd last card fills the row on the 2-column tablet grid.
        last && "md:col-span-2 lg:col-span-2",
      )}
    >
      <div className={cn("relative aspect-[16/10] overflow-hidden border-b border-line/70 bg-surface-2", last && "md:aspect-[21/8] lg:aspect-[16/10]")}>
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes={wide ? "(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 370px, (min-width: 768px) 50vw, 100vw"}
            className="object-cover object-top transition-[scale] duration-700 ease-(--ease) motion-safe:group-hover:scale-[1.03]"
          />
        ) : (
          <div role="img" aria-label={`Illustration for ${project.name}; no public demo yet`} className="hero-field-soft size-full">
            <Preview project={project} />
          </div>
        )}
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-(--card-accent)" />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="flex items-center gap-2 text-[14px] text-muted">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-(--card-accent)" />
          {project.license ? `Open source · ${project.license}` : "Project"}
        </p>
        <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-[28px]">{project.name}</h3>
        <p className="mt-2 text-muted">{project.description}</p>

        <ul aria-label="Built with" className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-md bg-bg/60 px-2.5 py-1 text-[13px] ring-1 ring-line">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          {project.demoHref ? (
            <a
              href={project.demoHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonPrimary}
              aria-label={`Live demo of ${project.name} (opens in a new tab)`}
            >
              Live demo
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : null}
          <a
            href={project.repoHref}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonSecondary}
            aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
          >
            <Github size={16} aria-hidden="true" />
            View code
          </a>
        </div>
      </div>
    </li>
  );
}

const contributeSteps = [
  { title: "Pick a project", detail: "Choose one below and open its code with View code." },
  { title: "Run it locally", detail: "The README in each repo lists the setup steps and required environment variables." },
  { title: "Make your change", detail: "Fork the repo, create a branch, then fix a bug, improve the docs or add a feature." },
  { title: "Open a pull request", detail: "Explain what you changed and why. Found a bug or have an idea instead? Open an issue." },
];

export function ProjectGallery({ projects }: { projects: GalleryProject[] }) {
  return (
    <Section
      id="open-source"
      title="Open Source & Projects"
      intro="All the code is public on GitHub. Read it, learn from it, and send improvements: contributions are welcome."
    >
      <details className="reveal group/how mb-8 rounded-2xl bg-surface/60 ring-1 ring-line/70 open:ring-accent/40">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-medium sm:px-7 [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-3">
            <GitPullRequest size={18} aria-hidden="true" className="text-accent" />
            How to contribute and learn from these projects
          </span>
          <ChevronDown
            size={18}
            aria-hidden="true"
            className="shrink-0 text-muted transition-transform duration-200 group-open/how:rotate-180"
          />
        </summary>
        <div className="border-t border-line/70 px-5 pb-6 pt-5 sm:px-7">
          <ol className="grid gap-4 sm:grid-cols-2">
            {contributeSteps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="font-display text-lg font-semibold tabular-nums text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-medium">{step.title}</span>
                  <span className="mt-1 block text-[15px] text-muted">{step.detail}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[15px] text-muted">
            New to pull requests?{" "}
            <a
              href="https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              GitHub&apos;s step-by-step guide
              <span className="sr-only"> (opens in a new tab)</span>
            </a>{" "}
            walks through forking, branching and opening one.
          </p>
        </div>
      </details>

      {/* Two wide cards, then three: a 6-column grid on desktop. */}
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {projects.map((project, index) => (
          <GalleryCard
            key={project.name}
            project={project}
            wide={index < 2}
            last={index === projects.length - 1 && projects.length % 2 === 1}
          />
        ))}
      </ul>
    </Section>
  );
}
