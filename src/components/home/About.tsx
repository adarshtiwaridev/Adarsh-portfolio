import Image from "next/image";

import { Section } from "@/components/ui/Section";
import type { Profile } from "@/types/home";

export function About({ profile }: { profile: Profile }) {
  return (
    <Section id="about" title="About">
      <div className="reveal grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <Image
            src={profile.portrait.src}
            alt={profile.portrait.alt}
            width={profile.portrait.width}
            height={profile.portrait.height}
            sizes="(min-width: 768px) 360px, 100vw"
            className="aspect-[4/5] w-full max-w-sm rounded-xl object-cover object-top"
          />
        </div>

        <div className="md:col-span-8 lg:col-span-7 lg:col-start-6">
          <div className="space-y-5 text-lg leading-relaxed sm:text-xl">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-[15px] text-muted">Education</dt>
              <dd className="mt-1">{profile.education}</dd>
            </div>
            <div>
              <dt className="text-[15px] text-muted">Location</dt>
              <dd className="mt-1">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-[15px] text-muted">Looking for</dt>
              <dd className="mt-1">{profile.availability}</dd>
            </div>
            <div>
              <dt className="text-[15px] text-muted">Languages</dt>
              <dd className="mt-1">{profile.languages.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </div>
    </Section>
  );
}
