# Tahir Umar · Software Engineer

A portfolio about building software for education, led by a case study of a shared course materials system at Bayero University, Kano. The repository name is `musa-portfolio` by request. The public identity is Tahir Umar.

![Portfolio sharing image](public/social.png)

## Local development

Use Node.js 22.14 or newer and npm. From this directory, run the following commands.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No database, analytics, account credentials or hosted font service is needed.

Keep optional native dependencies enabled when installing. Next.js uses a platform-specific compiler. The project also pins Sharp to ensure responsive image processing is available. If a network interruption leaves a native package missing, retry `npm ci --include=optional` before building.

| Command | What it checks |
| --- | --- |
| `npm run lint` | ESLint with Next.js and TypeScript rules, no warnings allowed |
| `npm run typecheck` | Next route generation and TypeScript checks |
| `npm test` | Project routes, claims that must stay qualified, resource URLs and file integrity |
| `npm run build` | Production compilation, type checking and static rendering |
| `npm start` | Local production server after a successful build |
| `npm run test:e2e` | Playwright navigation, keyboard, downloads, themes, metadata, layout and axe checks |

For end-to-end tests, build and start the production server in one terminal. In another terminal, run `npx playwright install chromium` once and then `npm run test:e2e`. To reuse an installed Chrome browser in PowerShell, set `$env:PLAYWRIGHT_CHANNEL = "chrome"`. Override `BASE_URL` to test a different local port. The [CI workflow](.github/workflows/check.yml) automates these checks on pushes to main and pull requests.

## Editing the portfolio

| Task | Where to edit |
| --- | --- |
| Change biography, education, skills, SIWES or contact details | [Profile data](src/content/profile.ts) |
| Enable LinkedIn | Set `linkedin` to the owner-confirmed HTTPS profile URL. An empty string hides the link. |
| Add a case study | Add a `Project` entry to [project data](src/content/projects.ts) and place WebP captures in [public/work](public/work). |
| Change colours and responsive styles | [Global tokens and layout](src/app/globals.css) and [project styles](src/app/work.css) |
| Update the CV | Replace [the PDF](public/tahir-umar-cv.pdf) or edit [the generator](scripts/generate_cv.py) and run `python scripts/generate_cv.py` with ReportLab installed. Verify the rendered page and both links. |
| Update the home sharing card | Edit [the card source](scripts/social.mjs), then run `node scripts/social.mjs` with Playwright Chromium or the Chrome override. |
| Change the public domain | Set `SITE_URL` to the full production origin and rebuild. |

Use a unique lowercase, hyphenated slug for each project. The first entry is featured. The grid, compact list, case study pages, next-project links, metadata and sitemap follow the project array. Add a new stage colour in the project stylesheet or reuse an existing one. Use landscape 16:10 images for covers. Use the portrait option for phone captures. Omit unverified source and demo links.

When graduating, update the education record, biography, generated CV and any related tests in the same change. Keep the Level 300 grade qualified unless a verified final result replaces it.

## Architecture and design

Next.js App Router renders the home page and all project routes at build time. TypeScript content records drive small React components. Client-side behaviour is limited to navigation, theme choice, project presentation and clipboard feedback. Tailwind CSS handles utility layout. Motion animates the project layout switch and respects reduced motion. Lucide supplies interface icons.

Source Serif 4 and DM Sans are served locally through Next’s font loader. An ink drawing and editorial type link the homepage to the social card. The dark palette uses the same layout and type scale. Genuine product captures stay in their original colour schemes in both modes.

The optimized assets are checked in. After replacing the original illustration, run `node scripts/prepare-art.mjs` and regenerate the sharing card. The hero uses responsive AVIF files with a WebP fallback. After changing font packages or expanding character coverage, run `python scripts/prepare_fonts.py` with FontTools and Brotli installed. The italic face is fixed at the role’s existing weight of 460. The generated font names are distinct and their licenses are in `public/fonts`.

See [research and asset provenance](docs/research.md), [illustration prompt](docs/illustration.md), [implementation roadmap](ROADMAP.md) and [validation notes](docs/validation.md).

## Release to GitHub and Vercel

The checkout is self-contained. Publishing requires the owner’s approval and account access.

If a Windows checkout created under a different account triggers a Git ownership warning, verify the directory before trusting it. For a single command in this repository, PowerShell supports `git -c safe.directory="$((Get-Location).Path.Replace('\','/'))" status`. The same option can precede other Git subcommands. No global trust setting is needed.

1. Review the CV, public email, project screenshots and Git history. Confirm the destination owner and visibility. Create an empty GitHub repository named `musa-portfolio`, without a generated README or other files.
2. With the approved remote URL, run `git remote add origin <approved-url>` and `git push -u origin main`. Check the resulting workflow. Leave all existing project remotes unchanged.
3. Import that repository into Vercel. Use the repository root, the Next.js framework preset, Node.js 22.x, `npm ci` and `npm run build`. Keep the default Next.js output directory. No backend or secrets are required.
4. Set `SITE_URL` to the final HTTPS domain. Without an override, metadata uses Vercel’s production project domain, then localhost for development. Verify the preview’s canonical URLs, links, CV, social cards, sitemap, robots file and phone layout before approving production.
5. Run new performance and accessibility checks against the release URL. The local report does not measure the hosted CDN or a visitor’s network.

Next.js deployment uses [Vercel’s native framework support](https://vercel.com/docs/frameworks/full-stack/nextjs). See the [system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables) for domain handling.
