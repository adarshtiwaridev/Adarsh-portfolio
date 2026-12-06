import dynamic from "next/dynamic";
import Head from "next/head";

import { About } from "@/components/home/About";
import { Achievements } from "@/components/home/Achievements";
import { Contact } from "@/components/home/Contact";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Projects } from "@/components/home/Projects";
import { Skills } from "@/components/home/Skills";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import {
  achievements,
  certifications,
  commandActions,
  engineeringExperience,
  githubMetrics,
  githubUrl,
  heroHighlights,
  navigation,
  profile,
  projects,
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

const title = "Adarsh Tiwari | Full Stack Software Engineer (Node.js, React, Next.js)";
const description =
  "Portfolio of Adarsh Tiwari, Full Stack Developer at GTech Solution. Live products built with Node.js, Express, React, Next.js, and MongoDB, including an EV platform on Web, Desktop, and Mobile.";
const ogImage = `${siteUrl}/og.png`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  image: `${siteUrl}${profile.portrait.src}`,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: engineeringExperience[0].company },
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
          content="Adarsh Tiwari, Full Stack Software Engineer. Next.js, Node.js, MongoDB."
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
