# Delivery report — 19 December 2026

Project: `ansh-portfolio-new`. Local production preview: http://localhost:3005. No existing project was modified and no public deployment was made.

## A. Successfully matched — VERIFIED

The implementation preserves the reference's desktop metaphor: a light gridded background, dark outlined windows with hard shadows, pastel window headers and dock buttons, draggable panels, background panning, zoom/fit controls, minimized-window reopening, command search, themes, and project detail exploration. Reference HTML/CSS/JS were downloaded, and Chrome captured both its scrolling homepage and canvas at 1440, 1024, 768 and 390 pixels. A separate touch-mobile context confirmed the reference's desktop-only canvas notice. Core dock opening and Ctrl+K were exercised on the reference; see `reference-analysis/interaction-results.json`.

The portrait slot now uses an AT placeholder at the user's request (19 December). Set person.photo in data/content.ts to add a photo later. Ansh's public résumé, employment dates, education and project claims come from the existing workspace. Maison, Flowdesk and DevLens have real screenshots, technical explanations, live links and source links. Pulse, Forma and Relay have usable external demos. The identity audit found no retained reference-owner identity in runtime content except the intentional design credit.

## B. Approximated or substituted

- **Composition:** the main desktop opens with seven useful windows already arranged. The reference initially shows About and a central identity with onboarding. This gives Ansh's projects immediate visibility.
- **Typography:** locally hosted Manrope and JetBrains Mono replace Space Grotesk; Caveat adds a personal note treatment. No font-provider network request is needed.
- **Palette:** paper, sage and midnight themes use a softer yellow/green/pastel palette. This is an individual adaptation of the reference's cream/yellow/black system, not an exact token copy.
- **Animation:** native pointer handling and CSS transitions replace the reference's GSAP/Lenis/Motion-based implementation. Hover lift, project-image scaling, portrait state change and canvas reveal are implemented; exact original timing and complex route transitions are not claimed.
- **Mobile/tablet:** <=900px automatically shows readable page mode, with a single column below 768px. The reference's /canvas blocks touch-mobile access and points back to its scrolling homepage. This implementation keeps the portfolio accessible on the same URL.
- **Notes:** an editable local note replaces a public guestbook. The UI explicitly says it is saved on this device.
- **Playground:** Ansh's existing demo projects and a working navigation terminal provide the playful elements.

## C. Not implemented

The reference's nine hidden easter eggs, four arcade games, global leaderboards, visitor geography, public guestbook, contribution feed, audio/radio, 18-theme selection, five arrangement presets, writing/archive/lab/admin routes, and exact homepage scroll choreography are omitted. These are documented scope substitutions rather than silently advertised features. Ansh's supplied materials do not support writing/awards/personal-hobby content; visitor feeds and public submissions would require additional service decisions. There are no dead buttons, fake statistics, invented testimonials, or simulated backend success messages.

## D. Missing information or assets

No essential asset is missing. Optional improvements are a higher-resolution portrait, additional detailed project screenshots, and genuine writing or personal interests if desired. A final deployment domain is needed only when publishing; set `NEXT_PUBLIC_SITE_URL` then. No private phone number is displayed in the site UI; the supplied public résumé edition is used for downloads.

## E. Technical summary

Next.js 16.5.1, React/React DOM 19.3.1, TypeScript 7.0.2, Lucide React 1.91.0. Local fonts: Manrope 5.3.2, Caveat 5.3.1, JetBrains Mono 5.3.1. Playwright 1.66.1 and axe integration 4.14.1 are development-only tools. Exact dependencies are locked in `package-lock.json`.

`app/` contains the route, metadata, icon, share image and styles; `components/` contains desktop interaction and windows; `data/` contains project and identity data; `public/` contains original assets and the résumé. Documentation, screenshots and read-only analysis are separate from public assets.

Routes: `/` with desk/page presentations, `/?view=page` for a persistent readable-view URL, `/icon.svg`, `/opengraph-image`, and the résumé download. Project details use accessible native dialogs. Data persistence is restricted to localStorage for layout, note and theme. Development: `npm.cmd run dev`. Production: `npm.cmd run build`, then `npm.cmd start`. Port: 3005.

## F. Testing results

- **Production build and TypeScript:** passed. Static generation completed for the homepage, icon and share image.
- **Browser suite:** 11/11 passed against the optimized production server, 0 skipped, 0 flaky (14.9 seconds). Recorded in `test-results.json`.
- **Desktop/tablet/mobile:** 1440, 1024, 768 and 390px checked; no page-level horizontal overflow. Initial desktop windows do not overlap. Screenshots saved in `screenshots/`.
- **Interactions:** pointer movement, position persistence, keyboard movement, minimize/reopen/reset, zoom, fit, background pan, command search, terminal, themes, note editing, project dialogs and focus return passed. Page-view switching and mobile dock navigation passed.
- **Résumé:** downloaded successfully and verified to begin with the PDF signature.
- **Accessibility:** axe WCAG 2 A/AA and 2.1 AA scans returned zero violations in all three desktop themes, a project dialog and mobile mode. Reduced motion verified. This is automated coverage, not a claim of complete screen-reader or WCAG certification.
- **Links:** 12/13 public HTTP destinations returned 200, including every project/demo and GitHub link. LinkedIn returned 999 to the automated request; its supplied URL is retained and remains unverified. `mailto:` and download targets were checked locally. External application business workflows were not retested as part of this portfolio work.
- **Console/network:** no uncaught page errors or failed HTTP asset requests in the production screenshot run.
- **Performance:** local Chrome observations are in `performance-results.json`, with no CPU/network throttling and warm browser cache on later viewports. The first desktop sample transferred approximately 345 KB of subresources and recorded LCP around 0.23 seconds. The 390px sample recorded LCP around 1.18 seconds and CLS 0 in the latest run; an earlier run measured mobile CLS 0.114, so responsive hydration remains worth monitoring. These are local samples, not Lighthouse scores or real-user field metrics.

## G. Final accuracy assessment

Strong similarity in the interactive workspace concept and window/dock visual language. The composition, fonts, color tuning, content hierarchy and mobile presentation are intentionally personalized. Core implemented interactions are tested; parity with every reference feature is not claimed. Content is grounded in the supplied résumé and existing projects, not independent employment verification. Responsive layouts are tested in Chrome; Safari/Firefox and physical-device behavior remain unverified.

Open `visual-comparison.html` for the reference and final desktop captures side by side. No numerical visual-accuracy percentage is asserted.

## Completed follow-up

On 19 December, replaced the displayed portrait with the requested placeholder, rebuilt production, reran all 11 browser checks, refreshed all screenshots, verified the settled midnight theme, and confirmed the social image returns HTTP 200 with image/png. No pending approval block remains.

## Scrolling homepage addition � 19 December 2026

Added the requested reference-based scrolling desktop site at / and retained the accepted canvas at /canvas. Preserved the homepage section order, large name and grid hero, bordered cards, Space Grotesk, yellow buttons, alternating project presentation and contact/canvas invitation. Adapted experience and education to supplied facts; no reference awards, writing or contribution counts were fabricated. The portrait remains a placeholder. Skills use category icons rather than third-party product logos. Native CSS reveals and sticky experience navigation approximate the reference's choreography. The homepage supports mobile navigation, dark mode, accessible expandable project notes and reduced motion. Build passed; browser validation and refreshed captures are in test-results.json and screenshots/homepage-*.png.


## Latest revision � canvas removed

The canvas route, implementation and its obsolete tests were removed at the user's request. All homepage invitations to the canvas were removed. The current product is the scrolling homepage only.

Added a four-card photo deck based on MyPortfolio's original Stack: portrait placeholder (preserved as requested), Maison, Flowdesk and DevLens. It supports pointer and keyboard navigation, captions and current-slide announcements.

Reference source verification showed CSS grid translation, layered glow and a pointer-following light rather than a required WebGL scene. The replacement uses the same effect family with requestAnimationFrame, damped pointer following, hover-responsive cursor and drift. Coarse-pointer/reduced-motion modes disable decorative animation. Exact pixel timing is not asserted.

Current validation: production build passes and 3 focused browser suites pass, covering removed route (404), no canvas links, project details, photo cycling, keyboard activation, pointer movement, reduced motion, responsive navigation, themes and automated accessibility. Older counts in this historical report describe previous iterations.
