export type NavItem = {
  href: `#${string}`;
  label: string;
};

export type SocialLink = {
  href: string;
  label: string;
};

export type HeroHighlight = {
  label: string;
  value: string;
};

export type CommandAction = {
  id: string;
  label: string;
  description: string;
  href: string;
  kind: "anchor" | "external";
  keywords: string[];
};

export type Service = {
  description: string;
  /** One real result that backs the claim. */
  proof: string;
  title: string;
};

export type SkillCategory = {
  /** One line on where these skills get used. */
  description: string;
  label: string;
  skills: string[];
};

export type GitHubMetric = {
  label: string;
  value: string;
};

export type Achievement = {
  label: string;
  value: string;
  detail: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  /** Certificate image; every certificate links to it. */
  image: string;
};

export type Profile = {
  /** About section paragraphs. */
  about: string[];
  availability: string;
  education: string;
  email: string;
  /** Languages for client and team communication. */
  languages: string[];
  location: string;
  name: string;
  portrait: {
    alt: string;
    height: number;
    src: string;
    width: number;
  };
  resumeHref: string;
  role: string;
  /** WhatsApp number with country code, digits only. Omit to hide WhatsApp links. */
  whatsapp?: string;
  summary: string;
};

export type ExperienceItem = {
  company: string;
  location: string;
  outcomes: string[];
  period: string;
  role: string;
};

export type Project = {
  /** Label for the live-link button. Only rendered when `href` is a real URL. */
  ctaLabel: string;
  headline: string;
  href: string;
  image?: {
    alt: string;
    height: number;
    src: string;
    width: number;
  };
  metrics: string[];
  name: string;
  /** Long-form write-up. A /projects/<slug> page is generated only when this is set. */
  caseStudy?: {
    slug: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
  repoHref?: string;
  stack: string[];
  status?: string;
};

export type ContactFormValues = {
  company: string;
  email: string;
  message: string;
  name: string;
  phone: string;
  subject: string;
};
