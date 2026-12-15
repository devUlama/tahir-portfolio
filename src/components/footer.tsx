import { Mail, CodeXml } from "lucide-react";
import { profile } from "@/content/profile";
import { CopyEmail } from "./copy-email";
import { CvLink } from "./actions";

export function Footer() {
  return (
    <footer id="contact">
      <div className="shell">
        <div className="contact-content">
          <div>
            <h2>Get in touch<span className="accent">.</span></h2>
            <p>Have a project in mind or an engineering opportunity? I’d love to hear from you.</p>
            <div className="email-row flex items-center gap-2">
              <a className="inline-flex items-center gap-3" href={"mailto:" + profile.email}>
                <Mail size={22} aria-hidden />{profile.email}
              </a>
              <CopyEmail />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a className="button secondary" href={profile.github}><CodeXml size={19} aria-hidden />GitHub</a>
            {profile.linkedin && <a className="text-link" href={profile.linkedin}>LinkedIn</a>}
            <CvLink />
          </div>
        </div>
        <div className="credits flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
