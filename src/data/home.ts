import type {
  Achievement,
  Certification,
  CommandAction,
  ExperienceItem,
  GalleryProject,
  GitHubMetric,
  HeroHighlight,
  NavItem,
  Profile,
  Project,
  Service,
  SkillCategory,
  SocialLink,
} from "@/types/home";

export const siteUrl = "https://www.adarshtiwaridev.com";

export const navigation: NavItem[] = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const profile: Profile = {
  name: "Adarsh Tiwari",
  role: "Full Stack Software Engineer",
  summary:
    "Full Stack Developer at GTech Solution building secure, production-ready web applications with React, Next.js, Node.js, and MongoDB. Shipped one backend powering Web, Desktop, and Mobile apps for a live EV platform serving 500+ daily API requests.",
  // About section. Written only from facts elsewhere on this page; rewrite it in your own voice.
  about: [
    "I'm a full stack developer at GTech Solution and a Computer Science undergraduate. Most of my work lives on the backend: REST APIs, authentication, role-based access and the MongoDB models underneath them.",
    "The largest system I've shipped is the GNB EV platform, where one Node.js backend serves the web, desktop and mobile apps. Alongside my job I've freelanced since April 2025, building web apps, dashboards and stores for clients.",
    "I care about the parts users never see but always feel: fast responses, sensible access rules and APIs that frontend teams can rely on.",
  ],
  education: "B.Tech in Computer Science, 2023–2027",
  location: "India (IST, UTC+5:30), working remotely",
  availability: "Open to SDE-1 roles and freelance projects",
  languages: ["English", "Hindi"],
  email: "adarshtiwaridev01@gmail.com",
  resumeHref: "/Adarsh_Resume.pdf",
  // WhatsApp number with country code, digits only (used for wa.me links). Remove to hide WhatsApp.
  whatsapp: "919473662794",
  portrait: {
    src: "/image/logo/profile.jpg",
    alt: "Portrait of Adarsh Tiwari",
    width: 1024,
    height: 1024,
  },
};

export const socialLinks: SocialLink[] = [
  { href: "https://github.com/adarshtiwaridev", label: "GitHub" },
  { href: "https://www.linkedin.com/in/adarshtiwaridev", label: "LinkedIn" },
  { href: "https://x.com/adarsh_tiwari27", label: "X (Twitter)" },
];

export const heroHighlights: HeroHighlight[] = [
  { value: "500+", label: "daily API requests on a live EV platform" },
  { value: "30%", label: "faster API responses via indexing and pagination" },
  { value: "3", label: "apps (Web, Desktop, Mobile) on one backend" },
];

export const engineeringExperience: ExperienceItem[] = [
  {
    company: "GTech Solution",
    role: "Full Stack Developer",
    period: "Mar 2026 – Present",
    location: "Hybrid",
    outcomes: [
      "Shipped 4 production backend modules (Auth, Inventory, Product, Orders) as REST APIs with Node.js, Express.js, and MongoDB.",
      "Secured multi-role access with JWT authentication, RBAC middleware, input validation, and centralized error handling.",
      "Documented all module APIs and co-designed request/response contracts with frontend and product teams.",
    ],
  },
  {
    company: "CorpTube",
    role: "Software Engineer Intern",
    period: "Dec 2025 – Feb 2026",
    location: "Remote",
    outcomes: [
      "Improved Core Web Vitals and page-load speed by moving key pages to Next.js server-side rendering.",
      "Built reusable React components and dynamic routes, and integrated third-party REST APIs.",
      "Removed unnecessary re-renders and shipped features through Git code reviews in Agile sprints.",
    ],
  },
  {
    company: "GridaNeo Bharat (GNB EV Service Center)",
    role: "Full Stack Developer Intern",
    period: "Aug 2025 – Nov 2025",
    location: "Remote",
    outcomes: [
      "Built REST APIs for bookings, users, and services on a live EV platform with Node.js, Express.js, and MongoDB.",
      "Implemented JWT authentication and role-based access control for multi-role admin and user routes.",
      "Built responsive UIs with Next.js and Tailwind CSS, improving mobile usability and SEO.",
    ],
  },
  {
    company: "Freelance",
    role: "Independent Full-Stack Developer",
    period: "Apr 2025 – Present",
    location: "Remote",
    outcomes: [
      "Delivered custom web applications, SaaS platforms, dashboards, and eCommerce solutions for clients.",
      "Integrated payment gateways, authentication systems, third-party APIs, and cloud services.",
      "Focused on performance optimization, SEO improvements, and scalable application architecture.",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "GNB EV Service Platform",
    headline:
      "A production EV service platform for bookings, payments, fleet operations, and business analytics.",
    metrics: [
      "One backend serving Web (Next.js), Desktop (Electron), and Mobile (Flutter) apps",
      "500+ daily API requests; 30% faster responses via MongoDB indexing and pagination",
      "25% faster admin task completion after the admin dashboard redesign",
    ],
    status: "Live product",
    stack: ["Next.js", "Node.js", "Express.js", "MongoDB", "Razorpay", "Electron", "Flutter"],
    href: "https://www.gridaneobharat.com/",
    ctaLabel: "Visit platform",
    image: {
      src: "/projects/gnb-1.webp",
      alt: "GNB EV Service Platform live homepage with the EV battery and charger service booking form",
      width: 1440,
      height: 900,
    },
  },
  {
    name: "Kodemates Learning Platform",
    headline:
      "An EdTech platform with secure course access, role-based dashboards, and optimized media delivery.",
    metrics: [
      "300+ users and 200+ course enrollments",
      "40% faster media delivery through Cloudinary CDN",
      "Secure JWT access + refresh token authentication",
    ],
    status: "Live product",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"],
    href: "https://kodemates-frontend.vercel.app/",
    repoHref: "https://github.com/adarshtiwaridev/Kodemates",
    ctaLabel: "Live demo",
    image: {
      src: "/projects/edtech-1.webp",
      alt: "Kodemates Learning Platform live homepage: Learn Without Boundaries, with Explore Courses button",
      width: 1440,
      height: 900,
    },
  },
  {
    name: "Aurakriti Commerce",
    headline:
      "An open-source jewellery e-commerce store with cart, checkout, payments, and invoicing.",
    metrics: [
      // TODO: replace with the actual star/fork counts once confirmed.
      "Open source on GitHub with community stars and forks",
      "End-to-end cart, checkout, payment, and invoice flow",
      "Admin dashboard for product and order management",
    ],
    status: "Open source",
    stack: ["Next.js", "MongoDB", "Redux", "Tailwind CSS"],
    image: {
      src: "/projects/aurakriti-1.webp",
      alt: "Aurakriti live homepage: Heirloom Masterpieces for Sacred Moments, with jewellery categories in the menu",
      width: 1440,
      height: 900,
    },
    href: "https://aurakriti-s9va.vercel.app/",
    repoHref: "https://github.com/adarshtiwaridev/Aurakriti",
    ctaLabel: "Live demo",
  },
];

// "More projects" gallery. Descriptions and tags come from each repo's README (checked 2026-12-06).
// Demo links only where the URL loaded; licenses from GitHub (only Aurakriti has one).
export const galleryProjects: GalleryProject[] = [
  {
    name: "TaskFlow AI",
    description:
      "A real-time team task board. Changes sync instantly for everyone on the board, and AI breaks a big goal into prioritized subtasks.",
    tags: ["React", "TypeScript", "Express", "Socket.io", "Redis", "PostgreSQL"],
    repoHref: "https://github.com/adarshtiwaridev/Taskflow-Ai",
    demoHref: "https://taskflow-ai-murex.vercel.app",
    accent: "#2fbf8f",
    image: {
      src: "/projects/taskflow-1.webp",
      alt: "TaskFlow AI live demo: the Real-Time Team Board with a task input, priority filter and AI Task Breakdown button",
    },
  },
  {
    name: "Arkynix",
    description:
      "A Next.js web platform I lead as CTO: system design, authentication and full-stack development. In active development.",
    tags: ["Next.js", "React", "Tailwind CSS", "Node.js"],
    repoHref: "https://github.com/adarshtiwaridev/arkynix",
    // arkynix.com is listed on the repo but serves an invalid SSL certificate, so no demo button.
    accent: "#9b87f5",
    preview: "platform",
  },
  {
    name: "Shyam RO Shopping",
    description:
      "An online store and service platform for water purifiers: buy products, configure a custom RO system, pay online and book maintenance.",
    tags: ["Next.js", "Redux Toolkit", "MongoDB", "Razorpay"],
    repoHref: "https://github.com/adarshtiwaridev/Shyam-Ro-shopping",
    demoHref: "https://shyam-ro-shopping.vercel.app",
    accent: "#3d8bfd",
    image: {
      src: "/projects/shyam-ro-1.webp",
      alt: "Shyam RO Shopping live homepage: Pure Water for Healthy Life, with Customize Your RO and Explore Products buttons",
    },
  },
  {
    name: "Aurakriti",
    description:
      "A jewellery e-commerce store with a seller dashboard, online payments, PDF invoices and an AI product recommendation chatbot.",
    tags: ["Next.js", "MongoDB", "Redux Toolkit", "Razorpay"],
    repoHref: "https://github.com/adarshtiwaridev/Aurakriti",
    demoHref: "https://aurakriti-s9va.vercel.app/",
    license: "Apache-2.0",
    accent: "#d4a94e",
    image: {
      src: "/projects/aurakriti-1.webp",
      alt: "Aurakriti live homepage: Heirloom Masterpieces for Sacred Moments, with jewellery categories in the menu",
    },
  },
  {
    name: "AI Voice Agent",
    description:
      "An AI agent that places outbound phone calls and holds a natural conversation, with LiveKit for real-time audio, Deepgram for speech and Groq's Llama 3.3.",
    tags: ["Python", "LiveKit", "Deepgram", "Groq"],
    repoHref: "https://github.com/adarshtiwaridev/Ai-Voice-agent",
    accent: "#f0805f",
    preview: "voice",
  },
];

// Freelance offer. Every proof line comes from the projects and experience above; keep it that way.
export const services: Service[] = [
  {
    title: "Web apps and SaaS platforms",
    description:
      "Full stack web applications with Next.js, React, Node.js and MongoDB, from first screen to production.",
    proof: "GNB EV platform: one backend serving Web, Desktop and Mobile apps",
  },
  {
    title: "Admin dashboards",
    description: "Role-based dashboards for bookings, orders, inventory and business analytics.",
    proof: "25% faster admin task completion after the GNB dashboard redesign",
  },
  {
    title: "E-commerce and payments",
    description: "Online stores with cart, checkout, payment gateway integration and invoicing.",
    proof: "Aurakriti: open-source store with checkout, payments and invoices",
  },
  {
    title: "REST APIs and authentication",
    description:
      "Secure Node.js and Express APIs with JWT login, role-based access, validation and documentation.",
    proof: "4 production backend modules shipped at GTech Solution",
  },
];

// Order matters: the first card is the wide "primary focus" card, the last spans the full row.
export const skillCategories: SkillCategory[] = [
  {
    label: "Backend",
    description: "APIs, authentication and access control for production apps",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT", "Authentication & Authorization"],
  },
  {
    label: "Frontend",
    description: "Fast, responsive interfaces on top of those APIs",
    skills: ["React", "Next.js", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    label: "Databases",
    description: "Data models, indexing and pagination",
    skills: ["MongoDB", "Mongoose", "MySQL"],
  },
  {
    label: "Languages",
    description: "What I write every day",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    label: "Fundamentals",
    description: "Computer science foundations",
    skills: [
      "Data Structures & Algorithms",
      "System Design",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    label: "Tools",
    description: "Building, testing and shipping",
    skills: ["Git", "GitHub", "Postman", "Docker", "CI/CD", "AWS", "Vercel", "Linux", "VS Code"],
  },
];

export const achievements: Achievement[] = [
  { label: "DSA problems solved", value: "180+", detail: "Algorithms and interview practice" },
  { label: "Projects completed", value: "10+", detail: "Portfolio and client work" },
  { label: "Smart India Hackathon winner", value: "SIH", detail: "Inter-college round" },
];

export const certifications: Certification[] = [
  {
    title: "Front-End Developer Certification",
    issuer: "IBM SkillsBuild",
    date: "Aug 2024",
    image: "/certifications/ibm.webp",
  },
  {
    title: "Full Stack Web Development Internship",
    issuer: "GridaNeo Bharat",
    date: "Dec 2025",
    image: "/certifications/gnb.webp",
  },
  {
    title: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata Group (Forage)",
    date: "Jun 2025",
    image: "/certifications/tata-forage.webp",
  },
  {
    title: "Technology Job Simulation",
    issuer: "Deloitte Australia (Forage)",
    date: "2025",
    image: "/certifications/deloitte-forage.webp",
  },
  {
    title: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    date: "2025",
    image: "/certifications/postman.webp",
  },
];

export const githubUrl = "https://github.com/adarshtiwaridev";

export const githubMetrics: GitHubMetric[] = [
  { label: "Repositories", value: "19" },
  { label: "Stars", value: "16" },
  { label: "Followers", value: "4+" },
  { label: "Contributions (last year)", value: "630+" },
];

export const commandActions: CommandAction[] = [
  ...navigation.map(
    (item): CommandAction => ({
      id: `go-${item.label.toLowerCase()}`,
      label: `Go to ${item.label}`,
      description: `Jump to the ${item.label} section`,
      href: item.href,
      kind: "anchor",
      keywords: [item.label.toLowerCase()],
    }),
  ),
  {
    id: "resume",
    label: "Open resume",
    description: "PDF resume",
    href: profile.resumeHref,
    kind: "external",
    keywords: ["resume", "cv", "pdf", "download"],
  },
  {
    id: "github",
    label: "Open GitHub",
    description: "github.com/adarshtiwaridev",
    href: githubUrl,
    kind: "external",
    keywords: ["github", "code", "repositories"],
  },
  {
    id: "linkedin",
    label: "Open LinkedIn",
    description: "linkedin.com/in/adarshtiwaridev",
    href: "https://www.linkedin.com/in/adarshtiwaridev",
    kind: "external",
    keywords: ["linkedin", "profile"],
  },
  {
    id: "email",
    label: "Send an email",
    description: profile.email,
    href: `mailto:${profile.email}`,
    kind: "external",
    keywords: ["email", "mail", "contact"],
  },
];
