import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { profile } from "@/content/profile";

export function About() {
  return (
    <>
      <section className="section two-col" id="about" aria-labelledby="about-title">
        <div className="bio">
          <h2 id="about-title">About me<span className="accent">.</span></h2>
          {profile.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="skills">
          <h3>Technical skills</h3>
          <dl>
            {profile.skills.map(({ group, items }) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section" id="experience" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience &amp; education<span className="accent">.</span></h2>
        <div className="history">
          {[profile.training, profile.education].map((entry, index) => {
            const Icon = index === 0 ? BriefcaseBusiness : GraduationCap;
            return (
              <article key={entry.title}>
                <div className="history-label flex items-center gap-3">
                  <Icon size={22} aria-hidden />{entry.period}
                </div>
                <h3>{entry.title}</h3>
                <p className="place">{entry.place}</p>
                <p>{entry.note}</p>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
