import { Section } from "@/components/ui/Section";
import type { ExperienceItem } from "@/types/home";

type ExperienceProps = {
  items: ExperienceItem[];
};

export function Experience({ items }: ExperienceProps) {
  return (
    <Section id="experience" title="Experience" intro="Most recent first.">
      <ol className="border-t border-line">
        {items.map((item) => (
          <li
            key={`${item.company}-${item.period}`}
            className="reveal grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-8 md:py-10"
          >
            <div className="md:col-span-4">
              <p className="tabular-nums text-muted">{item.period}</p>
              <p className="text-[15px] text-muted">{item.location}</p>
            </div>
            <div className="md:col-span-8">
              <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                {item.role}
              </h3>
              <p className="mt-1 text-accent">{item.company}</p>
              <ul className="mt-4 max-w-[64ch] space-y-2 text-muted">
                {item.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[11px] h-px w-4 shrink-0 bg-line-strong" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
