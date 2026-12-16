import { Suspense } from "react";
import { Workstation } from "@/components/workstation";
import { MapPin } from "lucide-react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { About } from "@/components/about";
import { CvLink } from "@/components/actions";
import { Projects } from "@/components/projects";
import { siteUrl } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: siteUrl.href,
    sameAs: [profile.github, profile.linkedin].filter(Boolean),
    knowsAbout: profile.skills.flatMap((skill) => skill.items),
  };
  return (
    <div className="shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <section className="hero" id="home" aria-labelledby="name">
        <div className="hero-copy">
          <p className="location inline-flex items-center gap-2">
            <MapPin size={17} strokeWidth={1.9} aria-hidden /> {profile.location}
          </p>
          <h1 id="name">{profile.name}<span className="accent">.</span></h1>
          <p className="role">{profile.role}</p>
          <p className="intro">{profile.intro}</p>
          <div className="hero-actions flex flex-wrap items-center gap-3">
            <a className="button primary" href="#projects">View projects</a>
            <CvLink />
          </div>
        </div>
        <Workstation />
      </section>
      <Suspense fallback={null}>
        <Projects items={projects.map(({ name, slug, category, color, summary, stack, cover }) =>
        ({ name, slug, category, color, summary, stack, cover }))} />
        <About />
      </Suspense>
    </div>
  );
}
