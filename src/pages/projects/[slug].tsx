import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";

import { buttonPrimary, buttonSecondary, textLink } from "@/components/ui/styles";
import { profile, projects, siteUrl } from "@/data/home";
import type { Project } from "@/types/home";

type Props = { project: Project };

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: projects.flatMap((p) => (p.caseStudy ? [{ params: { slug: p.caseStudy.slug } }] : [])),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const project = projects.find((p) => p.caseStudy?.slug === params?.slug);
  return project ? { props: { project } } : { notFound: true };
};

export default function CaseStudyPage({ project }: Props) {
  const caseStudy = project.caseStudy!;
  const url = `${siteUrl}/projects/${caseStudy.slug}`;
  const title = `${project.name} case study | ${profile.name}`;
  const image = `${siteUrl}${project.image?.src ?? "/og.png"}`;
  const hasLiveLink = project.href.startsWith("http");

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${project.name} case study`,
    description: project.headline,
    image,
    url,
    mainEntityOfPage: url,
    author: { "@type": "Person", name: profile.name, url: siteUrl },
    about: project.stack,
  };

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={project.headline} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={project.headline} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
        <Link href="/#projects" className={`${textLink} inline-flex items-center gap-1.5 text-[15px]`}>
          <ArrowLeft size={16} aria-hidden="true" />
          {profile.name}: all projects
        </Link>

        <h1 className="mt-10 font-display text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
          {project.name}
        </h1>
        <p className="mt-5 text-lg text-muted">{project.headline}</p>

        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            sizes="(min-width: 768px) 720px, 100vw"
            priority
            className="mt-10 w-full rounded-xl ring-1 ring-line-strong/70"
          />
        ) : null}

        <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight">Results</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {project.metrics.map((metric) => (
            <li key={metric}>{metric}</li>
          ))}
        </ul>

        {caseStudy.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight">{section.heading}</h2>
            {section.paragraphs.map((text) => (
              <p key={text} className="mt-4 leading-relaxed">
                {text}
              </p>
            ))}
          </section>
        ))}

        <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight">Built with</h2>
        <p className="mt-3">{project.stack.join(", ")}</p>

        <div className="mt-12 flex flex-wrap gap-3">
          {hasLiveLink ? (
            <a href={project.href} target="_blank" rel="noreferrer" className={buttonPrimary}>
              {project.ctaLabel}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : null}
          {project.repoHref ? (
            <a href={project.repoHref} target="_blank" rel="noreferrer" className={buttonSecondary}>
              <Github size={16} aria-hidden="true" />
              Code
            </a>
          ) : null}
          <Link href="/#contact" className={buttonSecondary}>
            Contact {profile.name.split(" ")[0]}
          </Link>
        </div>
      </main>
    </>
  );
}
