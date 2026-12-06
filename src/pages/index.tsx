import dynamic from "next/dynamic";
import Head from "next/head";

import { About } from "@/components/home/About";
import { Achievements } from "@/components/home/Achievements";
import { Contact } from "@/components/home/Contact";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { ProjectGallery } from "@/components/home/ProjectGallery";
import { Projects } from "@/components/home/Projects";
import { Services } from "@/components/home/Services";
import { Skills } from "@/components/home/Skills";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import {
  achievements,
  certifications,
  commandActions,
  engineeringExperience,
  galleryProjects,
  githubMetrics,
  githubUrl,
  heroHighlights,
  navigation,
  profile,
  projects,
  services,
  siteUrl,
  skillCategories,
  socialLinks,
} from "@/data/home";
import { ChatWidget } from "@/components/ui/ChatWidget";
import { MotionLayer } from "@/components/ui/MotionLayer";
import { useCommandPalette } from "@/hooks/use-command-palette";

// Loaded on first open only, so it costs nothing on initial page load.
const CommandPalette = dynamic(
  () => import("@/components/home/CommandPalette").then((mod) => mod.CommandPalette),
  { ssr: false },
);

// Name first (most searches are for it), then the role + country that set this Adarsh Tiwari apart.
const title = "Adarsh Tiwari | Full Stack Developer in India (Next.js, Node.js)";
const description =
  "Hire Adarsh Tiwari, a full stack developer in India, for web apps, admin dashboards and e-commerce built with Next.js, Node.js and MongoDB. Freelance or full-time.";
const ogImage = `${siteUrl}/og.png`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  image: `${siteUrl}${profile.portrait.src}`,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: engineeringExperience[0].company },
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  knowsLanguage: profile.languages,
  makesOffer: services.map((service) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: service.title, description: service.description },
  })),
  description,
  email: `mailto:${profile.email}`,
  sameAs: socialLinks.map((link) => link.href),
  knowsAbout: [
    "Full-Stack Web Development",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "REST APIs",
    "System Design",
  ],
  mainEntityOfPage: siteUrl,
};

export default function HomePage() {
  const palette = useCommandPalette(commandActions);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="author" content={profile.name} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0b0f0e" />

        <link rel="canonical" href={siteUrl} />
        <link rel="icon" href="/favicon.jpg" />
        <link rel="apple-touch-icon" href="/favicon.jpg" />
        <link rel="manifest" href="/site.webmanifest" />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Adarsh Tiwari Portfolio" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Adarsh Tiwari portfolio homepage: Full Stack Software Engineer, open to SDE-1 roles and freelance projects."
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImage} />
        <meta name="twitter:creator" content="@adarsh_tiwari27" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </Head>

      <MotionLayer />
      <ChatWidget name={profile.name} whatsapp={profile.whatsapp} />

      <div id="top">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>

        <Nav
          name={profile.name}
          navigation={navigation}
          onOpenCommandPalette={palette.openPalette}
          resumeHref={profile.resumeHref}
        />

        <main id="main-content" className="mx-auto max-w-6xl px-4 sm:px-6">
          <Hero highlights={heroHighlights} profile={profile} socialLinks={socialLinks} />
          <About profile={profile} />
          <Skills categories={skillCategories} />
          <Projects projects={projects} />
          <ProjectGallery projects={galleryProjects} />
          <Services services={services} />
          <Experience items={engineeringExperience} />
          <Achievements
            achievements={achievements}
            certifications={certifications}
            githubHref={githubUrl}
            githubMetrics={githubMetrics}
          />
          <Contact profile={profile} socialLinks={socialLinks} />
        </main>

        <Footer navigation={navigation} profile={profile} socialLinks={socialLinks} />
      </div>

      {palette.isOpen ? (
        <CommandPalette
          activeIndex={palette.activeIndex}
          filteredActions={palette.filteredActions}
          onClose={palette.closePalette}
          onQueryChange={palette.setQuery}
          onSelect={palette.runAction}
          query={palette.query}
          setActiveIndex={palette.setActiveIndex}
        />
      ) : null}
    </>
  );
}
