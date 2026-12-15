import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, CodeXml, PanelsTopLeft } from "lucide-react";
import { Capture } from "@/components/capture";
import { Stack } from "@/components/actions";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

function findProject(slug: string) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = findProject((await params).slug);
  const url = "/projects/" + project.slug;
  const title = project.name + " case study";
  const description = project.summary;
  const images = [{ url: "/work/" + project.cover.file + ".webp", alt: project.cover.alt }];
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url, siteName: profile.name, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function CaseStudy({ params }: Params) {
  const project = findProject((await params).slug);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className={"shell study " + project.color}>
      <header className="study-top">
        <Link href="/#projects" className="text-link inline-flex items-center gap-2"><BookOpen size={17} aria-hidden /> All projects</Link>
        <h1>{project.name}<span className="accent">.</span></h1>
        <p className="lead">{project.summary}</p>
        <div className="study-meta flex flex-wrap items-center gap-4">
          <strong>{project.role}</strong>
          <Stack items={project.stack} />
        </div>
        {(project.demo || project.source) && (
          <div className="study-links flex flex-wrap items-center gap-3">
            {project.demo && <a href={project.demo} className="button primary"><PanelsTopLeft size={17} aria-hidden /> Live demo</a>}
            {project.source && <a href={project.source} className="button secondary"><CodeXml size={18} aria-hidden /> Source code</a>}
          </div>
        )}
      </header>
      <Capture picture={project.cover} primary />
      {project.chapters.map((chapter) => (
        <section className="chapter" key={chapter.title}>
          <div>
            <h2>{chapter.title}</h2>
            {chapter.paragraphs.map((text) => <p key={text}>{text}</p>)}
          </div>
          {chapter.image && <Capture picture={chapter.image} />}
        </section>
      ))}
      <nav className="next-project flex items-center justify-between gap-4" aria-label="Next case study">
        <span className="eyebrow">Next project</span>
        <Link href={"/projects/" + next.slug}>{next.name}</Link>
      </nav>
    </article>
  );
}
