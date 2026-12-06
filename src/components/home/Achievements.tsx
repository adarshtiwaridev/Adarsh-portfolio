import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Section } from "@/components/ui/Section";
import type { Achievement, Certification, GitHubMetric } from "@/types/home";

type AchievementsProps = {
  achievements: Achievement[];
  certifications: Certification[];
  githubHref: string;
  githubMetrics: GitHubMetric[];
};

export function Achievements({ achievements, certifications, githubHref, githubMetrics }: AchievementsProps) {
  return (
    <Section
      id="achievements"
      title="Achievements"
      intro="A hackathon win, certifications and what I build in the open."
    >
      <div className="reveal grid gap-x-8 gap-y-10 sm:grid-cols-3">
        {achievements.map((item) => (
          <div key={item.label} className="border-t border-line pt-5">
            <p data-count className="font-display text-5xl font-semibold tracking-[-0.03em] tabular-nums">
              {item.value}
            </p>
            <p className="mt-2">{item.label}</p>
            <p className="text-[15px] text-muted">{item.detail}</p>
          </div>
        ))}
      </div>

      <h3 className="reveal mt-20 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
        Certifications
      </h3>
      <ul className="reveal mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <li key={cert.title}>
            <a
              href={cert.image}
              target="_blank"
              rel="noreferrer"
              aria-label={`${cert.title}, ${cert.issuer}, ${cert.date} (opens certificate image in a new tab)`}
              data-spotlight
              className="group flex h-full gap-4 rounded-xl border border-line bg-surface/40 p-3 transition-colors duration-150 hover:border-line-strong"
            >
              <span className="relative block aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-md bg-surface-2">
                <Image src={cert.image} alt="" fill sizes="96px" className="object-cover" />
              </span>
              <span className="min-w-0 py-1">
                <span className="block font-medium leading-snug group-hover:text-accent">{cert.title}</span>
                <span className="mt-1 block text-[15px] text-muted">
                  {cert.issuer}, {cert.date}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="reveal mt-20 flex flex-col gap-6 border-t border-line pt-6 lg:flex-row lg:items-end lg:justify-between">
        <dl className="grid grid-cols-2 gap-x-10 gap-y-4 sm:grid-cols-4">
          {githubMetrics.map((metric) => (
            <div key={metric.label} className="flex flex-col-reverse">
              <dt className="text-[15px] text-muted">{metric.label}</dt>
              <dd data-count className="font-display text-3xl font-semibold tabular-nums">{metric.value}</dd>
            </div>
          ))}
        </dl>
        <a
          href={githubHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors duration-150 hover:decoration-accent"
        >
          GitHub profile
          <ArrowUpRight size={16} aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </Section>
  );
}
