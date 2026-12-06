import {
  achievements,
  certifications,
  engineeringExperience,
  githubMetrics,
  githubUrl,
  profile,
  projects,
  services,
  skillCategories,
  socialLinks,
} from "@/data/home";

/**
 * Rule-based career assistant. Every answer is built from src/data/home.ts, so it can
 * never state anything that isn't on the site. Anything off-topic gets a scope reply.
 * shortcut: keyword matching misses unusual phrasings; upgrade to an LLM route if that matters.
 */

type Intent = {
  id: string;
  keywords: string[];
  reply: () => string;
};

const firstName = profile.name.split(" ")[0];
const linkedin = socialLinks.find((link) => link.label === "LinkedIn")?.href;
const allSkills = skillCategories.flatMap((c) => c.skills.map((skill) => ({ skill, category: c.label })));

const list = (items: string[]) => items.map((item) => `• ${item}`).join("\n");

function contactReply() {
  const lines = [`Email: ${profile.email}`];
  if (profile.whatsapp) lines.push(`WhatsApp: +${profile.whatsapp}`);
  if (linkedin) lines.push(`LinkedIn: ${linkedin}`);
  lines.push(`Resume: ${profile.resumeHref}`);
  return `You can reach ${firstName} here:\n${list(lines)}`;
}

const intents: Intent[] = [
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "namaste", "good morning", "good evening"],
    reply: () =>
      `Hi! I answer questions about ${firstName}'s career and freelance work: experience, projects, skills, services and how to contact him.`,
  },
  {
    id: "about",
    keywords: ["who", "about", "introduce", "summary", "yourself", "background", "profile", "tell me"],
    reply: () => profile.summary,
  },
  {
    id: "current",
    keywords: ["current", "currently", "now", "present", "working at", "where does he work", "company", "job"],
    reply: () => {
      const now = engineeringExperience.filter((e) => /present/i.test(e.period));
      return `${firstName} currently works as:\n${list(now.map((e) => `${e.role} at ${e.company} (${e.period}, ${e.location})`))}`;
    },
  },
  {
    id: "experience",
    keywords: ["experience", "intern", "internship", "worked", "career", "history", "roles", "previous", "years"],
    reply: () =>
      `${firstName}'s experience, most recent first:\n${list(
        engineeringExperience.map((e) => `${e.role}, ${e.company} (${e.period})`),
      )}`,
  },
  {
    id: "projects",
    keywords: ["project", "projects", "built", "build", "portfolio", "apps", "work samples", "live"],
    reply: () =>
      `${firstName}'s featured projects:\n${list(projects.map((p) => `${p.name}: ${p.headline}`))}\n\nAsk about any of them by name for details.`,
  },
  {
    id: "skills",
    keywords: ["skill", "skills", "stack", "tech", "technologies", "languages", "tools", "framework", "know"],
    reply: () => list(skillCategories.map((c) => `${c.label}: ${c.skills.join(", ")}`)),
  },
  {
    id: "education",
    keywords: ["education", "college", "degree", "btech", "b.tech", "study", "studying", "graduate", "graduation", "university"],
    reply: () => `${firstName} is doing a ${profile.education}.`,
  },
  {
    id: "achievements",
    keywords: ["achievement", "achievements", "hackathon", "sih", "award", "won", "dsa", "leetcode", "problems"],
    reply: () => list(achievements.map((a) => `${a.value}: ${a.label} (${a.detail})`)),
  },
  {
    id: "certifications",
    keywords: ["certification", "certifications", "certificate", "certified", "course", "courses"],
    reply: () => list(certifications.map((c) => `${c.title}, ${c.issuer} (${c.date})`)),
  },
  {
    id: "github",
    keywords: ["github", "open source", "repositories", "repos", "contributions", "stars"],
    reply: () => `${list(githubMetrics.map((m) => `${m.label}: ${m.value}`))}\nProfile: ${githubUrl}`,
  },
  {
    id: "availability",
    keywords: ["hire", "hiring", "available", "availability", "open to", "looking", "sde", "role", "remote", "relocate", "location", "where", "based", "notice", "language", "languages", "speak", "spoken", "hindi", "english"],
    reply: () =>
      `${profile.availability}. ${profile.location}. Works in ${profile.languages.join(" and ")}.\n\n${contactReply()}`,
  },
  {
    id: "services",
    keywords: ["freelance", "freelancer", "freelancing", "service", "services", "client", "clients", "website", "web app", "dashboard", "quote", "price", "cost", "budget", "business", "startup", "my company", "build my", "build me", "make my"],
    reply: () =>
      `${firstName} takes freelance projects remotely:\n${list(services.map((s) => `${s.title}: ${s.description}`))}\n\nShare your project details and he will reply with scope and cost.\n${contactReply()}`,
  },
  {
    id: "contact",
    keywords: ["contact", "email", "mail", "whatsapp", "phone", "number", "call", "reach", "linkedin", "resume", "cv", "connect"],
    reply: contactReply,
  },
];

const scopeReply = () =>
  `I can only answer questions about ${firstName}'s career, like his experience, projects, skills, freelance services or how to contact him. For anything else, email ${profile.email}.`;

const normalize = (text: string) => ` ${text.toLowerCase().replace(/[^a-z0-9.+#\s]/g, " ").replace(/\s+/g, " ")} `;
const has = (text: string, word: string) => text.includes(` ${word} `) || (word.includes(" ") && text.includes(word));

function projectReply(text: string) {
  const aliases: Record<string, string[]> = {
    "GNB EV Service Platform": ["gnb", "ev", "electric", "gridaneo", "booking"],
    "Kodemates Learning Platform": ["kodemates", "kodemate", "edtech", "learning", "course"],
    "Aurakriti Commerce": ["aurakriti", "jewellery", "jewelry", "ecommerce", "e commerce", "store"],
  };
  const project = projects.find((p) =>
    [p.name.toLowerCase(), ...(aliases[p.name] ?? [])].some((alias) => has(text, alias)),
  );
  if (!project) return null;

  const links = [project.href.startsWith("http") ? `Live: ${project.href}` : null, project.repoHref ? `Code: ${project.repoHref}` : null]
    .filter(Boolean)
    .join("\n");
  return `${project.name}: ${project.headline}\n\n${list(project.metrics)}\n\nBuilt with ${project.stack.join(", ")}.${links ? `\n${links}` : ""}`;
}

function skillReply(text: string) {
  const found = allSkills.filter(({ skill }) => has(text, skill.toLowerCase()) || has(text, skill.toLowerCase().replace(/\.js$/, "")));
  if (found.length === 0) return null;
  return list(found.map(({ skill, category }) => `Yes, ${skill} is part of his ${category.toLowerCase()} stack.`));
}

export function answer(question: string): string {
  const text = normalize(question);
  if (!text.trim()) return scopeReply();

  // Specific matches beat general intents: a named project, then named skills.
  const project = projectReply(text);
  if (project) return project;
  // Only a skill check when phrased as one ("does he know Docker?") or just a name ("Docker"),
  // so "show his GitHub" still reaches the GitHub intent.
  const asksAboutSkill =
    /\b(know|knows|use|uses|used|familiar|skill|skilled|good at|work with|worked with|experience with)\b/.test(text) ||
    text.trim().split(" ").length <= 2;
  const skill = asksAboutSkill ? skillReply(text) : null;
  if (skill) return skill;

  let best: Intent | null = null;
  let bestScore = 0;
  for (const intent of intents) {
    const score = intent.keywords.reduce((sum, keyword) => sum + (has(text, keyword) ? 1 : 0), 0);
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }

  // A "do you know X" question about a skill that isn't listed should not get the full skills dump.
  if (best?.id === "skills" && /\b(know|use|used|experience with|work with)\b/.test(text)) {
    return `That isn't listed in ${firstName}'s skills. Here's what is:\n${best.reply()}`;
  }

  return best ? best.reply() : scopeReply();
}

export const suggestedQuestions = [
  "What is he working on now?",
  "Tell me about the GNB EV platform",
  "What's his tech stack?",
  "How can I contact him?",
];
