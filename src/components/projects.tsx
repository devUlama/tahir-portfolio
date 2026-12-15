"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { LayoutGrid, List, Star } from "lucide-react";
import type { Project } from "@/content/projects";
import { Stack } from "./actions";

type Preview = Pick<Project, "name" | "slug" | "category" | "color" | "summary" | "stack" | "cover">;

export function Projects({ items }: { items: Preview[] }) {
  const [compact, setCompact] = useState(false);
  const gallery = useRef<HTMLDivElement>(null);

  function changeLayout(toList: boolean) {
    if (compact === toList) return;
    setCompact(toList);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void import("motion/mini").then(({ animate }) => {
      if (gallery.current) {
        animate(gallery.current, { opacity: [0.88, 1], transform: ["translateY(4px)", "translateY(0)"] }, { duration: 0.25 });
      }
    });
  }
  return (
    <section id="projects" aria-labelledby="projects-title" className="section projects">
      <div className="section-heading flex items-center justify-between gap-3">
        <h2 id="projects-title">Selected projects<span className="accent">.</span></h2>
        <div className="layout-toggle flex" role="group" aria-label="Project layout">
          <button aria-label="Grid view" aria-pressed={!compact} type="button" onClick={() => changeLayout(false)}>
            <LayoutGrid size={18} aria-hidden />
          </button>
          <button aria-label="List view" aria-pressed={compact} type="button" onClick={() => changeLayout(true)}>
            <List size={20} aria-hidden />
          </button>
        </div>
      </div>
        <div ref={gallery} className={compact ? "project-list" : "project-grid"}>
          {items.map((project, index) => (
            <article className={"project " + project.color} key={project.slug}>
              <div className="project-body">
                <p className="eyebrow flex items-center gap-2">
                  {index === 0 ? <><Star size={15} fill="currentColor" aria-hidden /> Featured project</> : project.category}
                </p>
                <h3><Link href={"/projects/" + project.slug} className="project-link">{project.name}</Link></h3>
                <p className="summary">{project.summary}</p>
                <Stack items={project.stack} />
                <span className="read-label" aria-hidden>Read case study</span>
              </div>
              <div className="project-stage" aria-hidden>
                <Image src={"/work/" + project.cover.file + ".webp"} alt="" width={1280} height={800}
                  quality={80} sizes={compact ? "120px" : "(max-width: 760px) 73vw, 510px"} />
              </div>
            </article>
          ))}
        </div>
    </section>
  );
}
