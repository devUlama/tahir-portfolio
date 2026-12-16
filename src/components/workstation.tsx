import { getImageProps } from "next/image";

const sizes = "(max-width: 760px) min(83vw, 416px), (max-width: 1280px) 44vw, 570px";
const avif = [384, 640, 960, 1350].map((width) => `/art/workstation-${width}.avif ${width}w`).join(", ");

export function Workstation() {
  const { props } = getImageProps({
    src: "/workstation.webp", alt: "", width: 1350, height: 900, quality: 80,
    sizes, loading: "eager", fetchPriority: "high",
  });
  return (
    <picture className="hero-art">
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <img {...props} alt="" />
    </picture>
  );
}
