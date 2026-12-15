import Image from "next/image";
import type { Capture as Picture } from "@/content/projects";

export function Capture({ picture, primary = false }: { picture: Picture; primary?: boolean }) {
  const source = "/work/" + picture.file + ".webp";
  return (
    <figure className={picture.portrait ? "capture portrait" : "capture"}>
      <div>
        <a className="block cursor-zoom-in" href={source} aria-label={"View full size. " + picture.alt}>
          <Image src={source} alt={picture.alt}
            width={picture.portrait ? 780 : 1600} height={picture.portrait ? 1688 : 1000}
            sizes={picture.portrait ? "300px" : "(max-width: 960px) 90vw, 940px"}
            quality={88} preload={primary} />
        </a>
      </div>
      <figcaption>{picture.caption}</figcaption>
    </figure>
  );
}
