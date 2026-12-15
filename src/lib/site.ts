const deployment = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = new URL(
  process.env.SITE_URL || (deployment ? `https://${deployment}` : "http://localhost:3000"),
);
export const socialImage = { url: "/social.png", width: 1200, height: 630, alt: "Tahir Umar, Software Engineer in Kano, Nigeria" };
