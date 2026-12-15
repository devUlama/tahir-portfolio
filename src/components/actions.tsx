import { Download } from "lucide-react";
import { profile } from "@/content/profile";

export function CvLink() {
  return (
    <a href={profile.cv} download className="button secondary">
      <Download size={17} aria-hidden /> Download CV
    </a>
  );
}

export function Signature() {
  return <span className="signature" aria-hidden>{profile.initials}<span>.</span></span>;
}

export function Stack({ items }: { items: string[] }) {
  return (
    <ul className="stack flex flex-wrap gap-2" aria-label="Technologies">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
