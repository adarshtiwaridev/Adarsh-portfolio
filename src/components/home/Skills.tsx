import { Binary, Braces, Database, Layers, PanelsTopLeft, Server, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";
import type { SkillCategory } from "@/types/home";

type SkillsProps = {
  categories: SkillCategory[];
};

const icons: Record<string, LucideIcon> = {
  Backend: Server,
  Frontend: PanelsTopLeft,
  Databases: Database,
  Languages: Braces,
  Fundamentals: Binary,
  Tools: Wrench,
};

function Ticker({ skills }: { skills: string[] }) {
  const row = (copy: boolean) => (
    <ul
      aria-hidden={copy || undefined}
      className={cn("flex shrink-0 items-center", copy && "marquee-copy")}
    >
      {skills.map((skill) => (
        <li
          key={skill}
          className="flex items-center gap-6 pr-6 font-display text-3xl font-semibold tracking-tight text-fg/25 sm:text-4xl"
        >
          {skill}
          <span aria-hidden="true" className="size-2 rounded-full bg-accent/60" />
        </li>
      ))}
    </ul>
  );

  return (
    // Full-bleed strip; the second copy makes the loop seamless and is hidden from screen readers.
    <div className="marquee relative left-1/2 mb-12 w-screen -translate-x-1/2 overflow-hidden border-y border-line py-6 md:mb-16 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export function Skills({ categories }: SkillsProps) {
  const all = categories.flatMap((category) => category.skills);

  return (
    <Section
      id="skills"
      title="Skills"
      intro="Backend first, comfortable across the stack. Grouped by where I use them."
    >
      <Ticker skills={all} />

      <ul className="reveal grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => {
          const Icon = icons[category.label] ?? Layers;
          const primary = index === 0;
          const last = index === categories.length - 1;

          return (
            <li
              key={category.label}
              data-spotlight
              className={cn(
                "flex flex-col rounded-2xl bg-surface/60 p-6 ring-1 ring-line/70 sm:p-7",
                primary && "md:col-span-2 lg:col-span-2",
                last && "md:col-span-2 lg:col-span-3",
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  className={cn(
                    "inline-flex size-11 items-center justify-center rounded-xl border",
                    primary ? "border-accent/40 bg-accent/10 text-accent" : "border-line-strong text-muted",
                  )}
                >
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="text-[15px] tabular-nums text-muted">
                  {primary ? "Primary focus" : `${category.skills.length} skills`}
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                {category.label}
              </h3>
              <p className="mt-1 text-muted">{category.description}</p>

              <ul aria-label={`${category.label} skills`} className="mt-6 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-[15px] transition-colors duration-150",
                      primary
                        ? "border-accent/30 bg-accent/10 text-fg hover:border-accent"
                        : "border-line-strong bg-surface-2 text-fg hover:border-fg/40",
                    )}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
