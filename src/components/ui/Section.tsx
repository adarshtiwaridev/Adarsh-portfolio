import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id: string;
  /** Visible h2. Omit for the hero, which owns the page h1. */
  title?: string;
  /** Short line beside the title on large screens. */
  intro?: string;
  /** Accessible name when there is no visible title. */
  label?: string;
};

/** Page section: large editorial title (with optional intro) above full-width content. */
export function Section({ children, className, id, intro, label, title }: SectionProps) {
  const headingId = `${id}-title`;

  if (!title) {
    return (
      <section id={id} aria-label={label} className={cn("scroll-mt-20", className)}>
        {children}
      </section>
    );
  }

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("mt-32 scroll-mt-20 md:mt-44", className)}
    >
      <header className="reveal mb-10 grid gap-4 md:mb-16 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2
          id={headingId}
          className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.035em] lg:col-span-7"
        >
          {title}
        </h2>
        {intro ? (
          <p className="max-w-[46ch] text-muted lg:col-span-5 lg:pb-2">{intro}</p>
        ) : null}
      </header>
      {children}
    </section>
  );
}
