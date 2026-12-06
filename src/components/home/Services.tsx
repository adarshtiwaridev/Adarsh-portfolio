import { ArrowRight } from "lucide-react";

import { Section } from "@/components/ui/Section";
import { buttonPrimary } from "@/components/ui/styles";
import type { Service } from "@/types/home";

export function Services({ services }: { services: Service[] }) {
  return (
    <Section
      id="services"
      title="Services"
      intro="Freelance full stack development since April 2025, alongside my full-time role. Remote, and each service is backed by shipped work."
    >
      <ul className="reveal grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <li
            key={service.title}
            data-spotlight
            className="flex flex-col rounded-2xl bg-surface/60 p-6 ring-1 ring-line/70 sm:p-7"
          >
            <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{service.title}</h3>
            <p className="mt-2 text-muted">{service.description}</p>
            <p className="mt-6 flex gap-3 text-[15px]">
              <span aria-hidden="true" className="mt-[11px] h-px w-4 shrink-0 bg-accent" />
              {service.proof}
            </p>
          </li>
        ))}
      </ul>

      <a href="#contact" data-magnetic className={`${buttonPrimary} reveal mt-10`}>
        Discuss your project
        <ArrowRight size={16} aria-hidden="true" />
      </a>
    </Section>
  );
}
