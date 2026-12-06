import type { CSSProperties } from "react";

import { Download } from "lucide-react";

import { SocialLinks } from "@/components/ui/SocialLinks";
import { Section } from "@/components/ui/Section";
import { buttonPrimary, buttonSecondary } from "@/components/ui/styles";
import type { HeroHighlight, Profile, SocialLink } from "@/types/home";

type HeroProps = {
  highlights: HeroHighlight[];
  profile: Profile;
  socialLinks: SocialLink[];
};

// The GNB platform's shape: one API, three client apps. y = vertical centre of each client box.
const clients = [
  { name: "Web", tech: "Next.js", y: 40 },
  { name: "Desktop", tech: "Electron", y: 130 },
  { name: "Mobile", tech: "Flutter", y: 220 },
];

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

// Rotating "I build ..." line. Taken from the work described in src/data/home.ts.
const buildWords = ["REST APIs", "Next.js apps", "secure auth flows", "admin dashboards"];

const wirePath = (y: number) => `M170 130 C 220 130, 220 ${y}, 270 ${y}`;

/** Splits a word into letters that rise one after another; `offset` continues the stagger. */
function Letters({ text, offset }: { text: string; offset: number }) {
  return (
    <span aria-hidden="true" className="inline-block">
      {[...text].map((char, i) => (
        <span key={i} className="char" style={{ "--c": offset + i } as CSSProperties}>
          {char}
        </span>
      ))}
    </span>
  );
}

function BackendDiagram() {
  return (
    <svg viewBox="0 0 400 260" aria-hidden="true" className="w-full overflow-visible">
      {clients.map((client, index) => (
        <path
          key={client.name}
          d={wirePath(client.y)}
          pathLength={1}
          fill="none"
          strokeWidth={1.5}
          className={`wire wire-${index + 1} stroke-accent`}
        />
      ))}

      {/* Requests travelling from the API to each app, staggered so one is usually in flight. */}
      {clients.map((client, index) => {
        const begin = `${1.4 + index * 0.9}s`;
        return (
          // Opacity as an attribute (not CSS) so the SMIL <animate> below can change it.
          <circle key={client.name} r={3} opacity={0} className="packet fill-accent">
            <animateMotion dur="2.7s" begin={begin} repeatCount="indefinite" path={wirePath(client.y)} />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.1;0.85;1"
              dur="2.7s"
              begin={begin}
              repeatCount="indefinite"
            />
          </circle>
        );
      })}

      <rect x={0.75} y={92} width={169} height={76} rx={10} className="fill-fg" />
      <text x={18} y={124} className="fill-bg font-display text-[19px] font-semibold">
        Node.js API
      </text>
      <text x={18} y={148} className="fill-bg text-[13px] opacity-80">
        Express, MongoDB
      </text>

      {clients.map((client) => (
        <g key={client.name}>
          <circle cx={270} cy={client.y} r={3.5} className="wire-end fill-accent" />
          <rect
            x={276}
            y={client.y - 26}
            width={123}
            height={52}
            rx={8}
            className="fill-surface-2 stroke-line-strong"
          />
          <text x={292} y={client.y - 3} className="fill-fg font-display text-[16px] font-semibold">
            {client.name}
          </text>
          <text x={292} y={client.y + 15} className="fill-muted text-[13px]">
            {client.tech}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function Hero({ highlights, profile, socialLinks }: HeroProps) {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <Section
      id="intro"
      label="Introduction"
      className="relative isolate flex min-h-[calc(100svh-3.5rem)] flex-col justify-center py-16 md:py-24"
    >
      {/* Atmosphere: sits behind the hero and drifts slower than the page on scroll. */}
      <div
        aria-hidden="true"
        className="hero-drift pointer-events-none absolute -top-14 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2"
      >
        <div className="hero-field absolute inset-0" />
        <div className="hero-light absolute inset-0" />
      </div>

      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p style={delay(0)} className="rise flex items-center gap-2 text-[15px] text-muted">
            <span aria-hidden="true" className="size-2 rounded-full bg-ok" />
            {profile.availability}
          </p>

          <h1 className="mt-6 font-display text-[clamp(4rem,13vw,10rem)] font-semibold leading-[0.84] tracking-[-0.045em]">
            <span className="sr-only">{profile.name}</span>
            <Letters text={first} offset={0} />
            <br />
            <Letters text={rest.join(" ")} offset={first.length} />
          </h1>

          <p style={delay(4)} className="rise mt-6 font-display text-2xl text-muted sm:text-3xl">
            {profile.role}
          </p>

          <p style={delay(5)} className="rise mt-2 font-display text-2xl sm:text-3xl">
            <span className="text-muted">I build </span>
            <span className="sr-only">{buildWords.join(", ")}</span>
            <span aria-hidden="true" className="rotator text-accent">
              <span className="rotator-track">
                {/* First word repeated at the end so the loop restarts without a jump. */}
                {[...buildWords, buildWords[0]].map((word, i) => (
                  <span key={i}>{word}</span>
                ))}
              </span>
            </span>
          </p>

          <div style={delay(6)} className="rise">
            <p className="mt-6 max-w-[56ch]">{profile.summary}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#contact" data-magnetic className={buttonPrimary}>
                Get in touch
              </a>
              <a href={profile.resumeHref} target="_blank" rel="noreferrer" className={buttonSecondary}>
                <Download size={16} aria-hidden="true" />
                Resume (PDF)
              </a>
              <SocialLinks email={profile.email} links={socialLinks} className="sm:ml-2" />
            </div>
          </div>
        </div>

        <figure data-tilt className="glow-border glass rounded-2xl p-6 sm:p-8 lg:col-span-5">
          <p className="mb-6 flex items-center justify-between text-[15px] text-muted">
            <span>GNB EV platform</span>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ok" />
              In production
            </span>
          </p>
          <BackendDiagram />
          <figcaption className="mt-8 border-t border-line pt-5 text-[15px] text-muted">
            One backend I built serves the platform&apos;s web, desktop and mobile apps.
            <ul className="mt-3 space-y-1">
              {highlights.map((item) => (
                <li key={item.value}>
                  <span className="font-semibold tabular-nums text-fg">{item.value}</span> {item.label}
                </li>
              ))}
            </ul>
          </figcaption>
        </figure>
      </div>

      <a
        href="#about"
        className="scroll-cue absolute bottom-6 left-0 hidden items-center gap-3 text-[13px] text-muted transition-colors duration-150 hover:text-fg md:flex"
      >
        <span aria-hidden="true" className="relative h-10 w-px overflow-hidden bg-line-strong">
          <span className="scroll-cue-line absolute inset-x-0 top-0 h-1/2 bg-accent" />
        </span>
        Scroll to explore
      </a>
    </Section>
  );
}
