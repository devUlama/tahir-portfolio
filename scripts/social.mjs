// Optional maintenance script. Use the same artwork and type as the homepage.
import { chromium } from "@playwright/test";
import { readFile } from "node:fs/promises";

async function data(path, type) {
  return `data:${type};base64,${(await readFile(path)).toString("base64")}`;
}

const serif = await data("node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2", "font/woff2");
const italic = await data("node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-italic.woff2", "font/woff2");
const sans = await data("node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2", "font/woff2");
const work = await data("public/workstation.webp", "image/webp");
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html><style>
    @font-face{font-family:Title;src:url(${serif});font-weight:100 900}
    @font-face{font-family:Title;src:url(${italic});font-weight:100 900;font-style:italic}
    @font-face{font-family:Body;src:url(${sans});font-weight:100 900}
    body{margin:0;background:#fafaf7;color:#161922;display:flex;align-items:center;justify-content:space-between;
      height:630px;padding:0 60px;font:600 21px Body}
    h1{font:570 91px/1.1 Title;letter-spacing:-.067em;margin:20px 0 8px}
    span,i{color:#2046d7}i{font:italic 460 52px Title;letter-spacing:-.05em}
    img{width:520px;mix-blend-mode:multiply}
  </style><div>KANO, NIGERIA<h1>Tahir Umar<span>.</span></h1><i>Software Engineer</i></div><img alt="" src="${work}">`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/social.png" });
} finally {
  await browser.close();
}
