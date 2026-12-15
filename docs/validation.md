# Release validation

Tested 15 December 2026 on Windows, Node.js 22.22.2, Next.js 16.5.1 and Chrome 158. The checks targeted a local production server. No external hosting account or remote repository was changed.

## Build and functionality

| Check | Result |
| --- | --- |
| ESLint | Passed with zero warnings |
| TypeScript | Passed, including generated Next.js route types |
| Node content and asset tests | 3 passed |
| Production build | Passed, including the home page and three statically generated case studies |
| Production dependencies | `npm audit --omit=dev` reported zero known vulnerabilities |
| Browser suite | 21 passed across desktop, tablet and phone profiles |
| Accessibility | No serious or critical WCAG A/AA findings from 24 axe scans across the four routes, three profiles and two colour themes |
| Layout sweep | 56 route and width combinations, no horizontal overflow, missing fragment targets or browser console errors |
| Outbound links | All five destinations returned HTTP 200, including the two GitHub Pages demos |
| Local resources | Four page routes, robots, sitemap, favicon, social image, CV and all eight project captures returned HTTP 200. An unknown project returned 404. |

The layout sweep used 320, 360, 375, 390, 430, 600, 760, 761, 768, 820, 900, 1024, 1280 and 1440 CSS pixels. The Playwright suite includes the skip link, section navigation, mobile menu dismissal, both project layouts, case study navigation, persistent theme preference, CV download, clipboard behaviour, email and profile links. The edited one-page CV was also rendered and inspected. Tests run in Chromium with emulated device dimensions. Physical phones, Safari, Firefox and assistive technologies were outside this run.

## Homepage Lighthouse results

The following are the final local lab measurements from Lighthouse 12.8.2 in headless Chrome with the default simulated mobile configuration and the desktop preset, run separately. The mobile preset used 4× CPU slowdown. Scores can vary with the host and network.

| Profile | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Desktop | 99 | 100 | 100 | 100 |
| Mobile | 76 | 100 | 100 | 100 |

| Profile | First contentful paint | Largest contentful paint | Total blocking time | Layout shift | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: |
| Desktop | 0.3 s | 0.8 s | 40 ms | 0 | 449 KiB |
| Mobile | 1.1 s | 3.8 s | 510 ms | 0.004 | 437 KiB |

The first mobile pass transferred 1,047 KiB. The image endpoint was serving original files because the optional optimizer had failed to install. Making Sharp explicit reduced the 640-pixel artwork response from 424,238 to 76,084 bytes. The project switch now loads Motion on interaction. The homepage also sends less project data to the browser and avoids prefetching section links. Mobile performance increased from 67 to 76. It remains below the goal of 95. Main-thread work during page startup and the time to display the hero illustration remain the most useful areas to profile on the approved deployment.

## Repeating the audits

Run the checks listed in the [README](../README.md). For Lighthouse, start the production server and use a separate terminal with Chrome and Lighthouse installed. Run one measurement at a time, without concurrent tests.

```sh
lighthouse http://127.0.0.1:3000/ --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new" --output=html --output-path=./mobile-audit.html
lighthouse http://127.0.0.1:3000/ --preset=desktop --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new" --output=html --output-path=./desktop-audit.html
```

Keep reports local. After deployment, repeat the checks against the HTTPS domain and confirm that its canonical links and social previews resolve there.

## Editorial review

The home page foregrounds engineering work and the flagship project. The case study explains the difference between a course and a teaching offering, file ownership and rollback behaviour. Readers can inspect full-size captures on a phone. The case studies distinguish demonstrable prototypes from real deployments. The unverified LinkedIn field remains empty. A future change to the academic result or public contact details should also be reflected in the CV.
