# Reference analysis — 18 December 2026

Completed browser evidence: Chrome captures are in `reference-analysis/`; dock opening and Ctrl+K results are in `interaction-results.json`. The touch-mobile canvas shows a desktop-only notice. Final implementation differences and verified testing are documented in `DELIVERY-REPORT.md`.

Reference: https://www.aahil-khan.xyz/ and /canvas. Source repository: https://github.com/aahil-khan/portfolio-canvas.

## Capability audit

VERIFIED: PowerShell, Node 26, npm.cmd, filesystem, HTTP download, HTML/CSS/JS extraction, Chrome installed, local server support. Public network requests require the environment's reviewed network permission. Browser automation is being provisioned with Playwright; observations and screenshots are saved in reference-analysis. No claim of manual DevTools use. Existing JPG/PNG assets are available and Next Image can optimize their delivery.

## Structure and routes

VERIFIED from downloaded HTML: / is a scrolling page with header, hero, About, Toolbox, Experience, Work, interactive-desk invitation, contributions, contact and footer. /canvas is an interactive desktop with About, Work, Experience, Stack, Writing, Résumé, Archive, Themes, Contact, Contributions, Now, Help, Visitors, Notes, Arcade and Terminal cards. Source also references /lab, /edit, RSS and individual content pages. Editorial/admin routes and external services are not necessary to represent Ansh's supplied information.

## Hero, typography, color, layout

VERIFIED: Space Grotesk font preload. Cream #F7F5EE, ink #161616, white surfaces, yellow #FACC00 accent. Grid ink opacity .055. Homepage max width 1180px; horizontal padding clamp(1.25rem,5vw,5rem); header height 64px; heading clamp(4rem,15vw,10.5rem); body 1.0625rem, line-height 1.65. Hard shadows 4px 4px and 6px 6px, dark outlined cards. Theme definitions include 18 editor-inspired light/dark schemes.

## Components and interactions

VERIFIED in HTML/CSS and visible help content: title-bar card dragging, background panning, modified-wheel zoom, dock toggles, command palette (Ctrl/Cmd+K), Escape close, fit controls, arrange presets, portrait flip, contribution heatmap, project screenshot galleries, theme controls, terminal and arcade. Dock icons translate up 10px on hover over .22s. The reference declares GSAP, Lenis and Motion in package.json (versions recorded in reference-package.json); actual use must be distinguished from package presence. Browser behavior evidence is recorded separately.

## Responsive behavior

VERIFIED in CSS: canvas viewport, dock and zoom controls hidden for the mobile presentation. The initial mobile detection uses a coarse pointer with width <=760px or height <=520px. Homepage rules also exist at 560, 900 and 960px. Mobile is a different layout, not a shrunken desktop.

## Assets and content mapping

| Reference                                       | Ansh content                                                                              | Status                              |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------- |
| Name, introduction, photograph                  | Ansh Tiwari, Full-Stack Web Developer, Bhilwara; public/ansh.jpg                          | Available                           |
| Work                                            | Maison, Flowdesk, DevLens; local screenshots and verified links from Ansht23/README.md    | Available                           |
| Experience                                      | Chirro Apr 2025–Dec 2026; Technology Twist Jul–Sep 2024                                   | Available in resume                 |
| Toolbox                                         | React, Next.js, TypeScript, Node.js, PostgreSQL, Prisma, Shopify, Wix Studio, FlutterFlow | Available                           |
| Education                                       | B.Tech IT, MLV Textile & Engineering College, 8.9 CGPA, May 2025                          | Available                           |
| Résumé                                          | Ansh_Tiwari_Resume_ATS_Public.pdf                                                         | Available; public edition preferred |
| Playground                                      | Pulse, Forma, Relay                                                                       | Available standalone demo links     |
| Contact                                         | Email, GitHub, LinkedIn                                                                   | Available                           |
| Writing, awards, testimonials, personal hobbies | No supplied supporting content                                                            | Omit                                |
| Visitors, guestbook, global game leaderboards   | No backend provided                                                                       | Omit; no fabricated activity        |

Primary identity source: ../Resume/Ansh_Tiwari_Resume_ATS.docx. Additional supported content: ../Ansht23/README.md and ../MyPortfolio/app/page.tsx. Dates are preserved as supplied, not independently verified employment records.

## Implementation decision

Build an original implementation of the reference's desktop metaphor using Next.js, React, TypeScript and CSS. Preserve the cream grid, outlined pastel windows, dock, drag/pan/zoom, command search and alternate readable page view. Adapt composition to Ansh's three substantial projects and actual experience. Make the creative desk the default desktop entry; offer Page view and use it automatically on small screens. This is a documented departure from the reference's scrolling-first entry.

Use Manrope and JetBrains Mono from local font packages, with Caveat for a handwritten note: an intentional typography substitution. Use native pointer events and CSS transitions instead of replicating the reference's animation dependencies; no scroll hijacking. Add explicit keyboard alternatives for window navigation, movement, zoom and reset, plus reduced-motion support. Use meaningful project dialogs rather than empty detail routes. Credit the source inspiration in the interface and README.

## Missing assets and limitations

No essential supplied asset is missing. Optional: additional project detail screenshots, a higher-resolution portrait, and actual writing. Existing screenshots are authentic local project assets; their freshness will not be represented as independently verified. Exact source layout reproduction and full original arcade/backend parity are not goals for this individual adaptation. Reference downloads are analysis materials only and are not public runtime assets.
