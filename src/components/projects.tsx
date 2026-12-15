"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LayoutGrid, List, Star } from "lucide-react";
import { LazyMotion, domAnimation, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import type { Project } from "@/content/projects";
import { Stack } from "./actions";

export function Projects({ items }: { items: Project[] }) {
  const [compact, setCompact] = useState(false);
  const reduced = useReducedMotion();
  return (
    <section id="projects" aria-labelledby="projects-title" className="section projects">
      <div className="section-heading flex items-center justify-between gap-3">
        <h2 id="projects-title">Selected projects<span className="accent">.</span></h2>
        <div className="layout-toggle flex" role="group" aria-label="Project layout">
          <button aria-label="Grid view" aria-pressed={!compact} type="button" onClick={() => setCompact(false)}>
            <LayoutGrid size={18} aria-hidden />
          </button>
          <button aria-label="List view" aria-pressed={compact} type="button" onClick={() => setCompact(true)}>
            <List size={20} aria-hidden />
          </button>
        </div>
      </div>
      <LazyMotion features={domAnimation} strict>
        <m.div className={compact ? "project-list" : "project-grid"} key={String(compact)}
          initial={false} animate={reduced ? {} : { opacity: [0.88, 1], y: [4, 0] }} transition={{ duration: 0.25 }}>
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
                  quality={88} sizes={compact ? "120px" : "(max-width: 740px) 85vw, 510px"} />
              </div>
            </article>
          ))}
        </m.div>
      </LazyMotion>
    </section>
  );
}
