// Optimise the existing illustration once, outside the first visitor's request.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const folder = "public/art";
await mkdir(folder, { recursive: true });
for (const width of [384, 640, 960, 1350]) {
  const result = await sharp("public/workstation.webp")
    .resize({ width, withoutEnlargement: true })
    .avif({ quality: 57, effort: 6 })
    .toFile(`${folder}/workstation-${width}.avif`);
  console.log(`${result.width} × ${result.height}  ${result.size} bytes`);
}
