import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import test from "node:test";
import { profile } from "../src/content/profile.ts";
import { projects } from "../src/content/projects.ts";

test("the academic project leads a unique set of static routes", () => {
  assert.equal(projects[0].slug, "foc-ccmms");
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
  for (const project of projects) {
    assert.match(project.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(project.chapters.length >= 3);
    assert.equal(new Set(project.chapters.map((c) => c.title)).size, project.chapters.length);
    assert.ok(project.chapters.every((c) => c.paragraphs.length && c.paragraphs.every(Boolean)));
  }
});

test("all captures have text alternatives and valid local WebP files", () => {
  for (const project of projects) {
    const images = [project.cover, ...project.chapters.map((c) => c.image).filter(Boolean)];
    for (const picture of images) {
      assert.ok(picture.caption && picture.alt);
      const bytes = readFileSync(`public/work/${picture.file}.webp`);
      assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
      assert.ok(bytes.length < 500_000);
    }
  }
});

test("public identity, contact and resource links are consistent", () => {
  assert.equal(profile.name, "Tahir Umar");
  assert.equal(profile.email, "tahirumardec2@gmail.com");
  assert.equal(profile.github, "https://github.com/devUlama");
  const urls = [profile.github, profile.linkedin, ...projects.flatMap((p) => [p.source, p.demo])];
  for (const url of urls.filter(Boolean)) {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:");
    assert.equal(parsed.username + parsed.password, "");
  }
  assert.ok(profile.education.note.includes("Level 300"));
  assert.equal(readFileSync("public" + profile.cv).toString("ascii", 0, 5), "%PDF-");
  assert.ok(statSync("public/social.png").size > 1000);
  assert.ok(statSync("public/workstation.webp").size < 500_000);
});

test("the mobile artwork and local typefaces stay within the release budgets", () => {
  const art = readFileSync("public/art/workstation-640.avif");
  assert.equal(art.toString("ascii", 4, 12), "ftypavif");
  assert.ok(art.length < 55_000);
  const faces = ["sans-normal", "serif-normal", "serif-italic"];
  const bytes = faces.reduce((total, face) => {
    const font = readFileSync(`src/app/fonts/portfolio-${face}.woff2`);
    assert.equal(font.toString("ascii", 0, 4), "wOF2");
    return total + font.length;
  }, 0);
  assert.ok(bytes < 100_000);
});
