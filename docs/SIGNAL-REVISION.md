# Charcoal and gold revision — 19 December 2026

## Latest: emblem-first opening, no video — 20 December

Removed the video element, source and playback logic. Restored a full-screen emblem-first entrance with a 10-second, 360-degree rotation and Scroll to Visit link. The name heading and portfolio introduction follow below. The motion control pauses/resumes rotation; hidden-tab, offscreen and reduced-motion behavior remain. Source media is retained on disk without being loaded.

Updated site tokens, favicon and social image toward charcoal, gunmetal, muted brass and steel blue. Five browser suites passed (10.3 seconds), including no-video-request verification, full-turn/pause behavior, phone/tablet entry at 320–1024px, reduced motion, portfolio interactions and automated accessibility. Production build passed. Refreshed full-page screenshots and emblem-only desktop/mobile captures; reviewed the mobile opening.

## Current media revision — 20 December

User clarification: keep the latest layout; only remove the picture and add the rotating emblem. Removed the Gotham image element and video poster. Kept the supplied motion clip and added the original glowing emblem in a separate layer, rotating 360 degrees on its vertical axis every 10 seconds. Motion control pauses both video and emblem; offscreen/hidden-tab handling also pauses the turn. Reduced motion disables the rotation, and failed video leaves a static emblem. Source image files remain untouched on disk.

Production build and all six browser suites passed (14.1 seconds), including full-turn keyframes, pause state, no Gotham image/poster, reduced-motion fallback, responsive touch layouts and existing interactions/accessibility. Visually reviewed desktop/mobile captures in `rotating-emblem-1440.png` and `rotating-emblem-390.png`.

## Latest hero redesign — 20 December

Applied the Sites skill's presentation-led design guidance to the existing local Next.js project. Reworked the first screen around Ansh's identity and visitor actions: prominent name, concise role, Selected Work and contact links. Gotham is composed to the right on desktop, with subtler video blending. Replaced the repeated name section below with a short design/engineering statement. Preserved dark-only styling, the supplied emblem cursor, alternating section grids, playback controls and reduced-motion behavior.

Mobile has a dedicated art-above-content composition. Tablets use larger reserved text space. Phones and short landscape screens use normal document flow rather than a pinned opening. The bottom information strip stays separate from the actions.

Validation: production build and the five existing browser suites passed (13.7 seconds). An additional touch-layout test passed at 320×568, 390×844, 768×1024 and 1024×768, checking action targets, separation from the information strip, and working navigation to projects. Visually reviewed desktop, tablet and mobile captures at 1440, 768 and 390px (`editorial-*.png`); refreshed standard full-page screenshots. All earlier hero designs below are historical.

## Current revision — supplied media and dark-only theme, 20 December

Used all three supplied files: `Btamn logo motion.mp4` as the muted opening motion layer, `batman1.jpg` as the full-bleed Gotham background/fallback, and `261349584612261307.jpg` for the cursor emblem. Originals are preserved; workspace copies live under `public/media`. Video inspection confirmed an approximately 18-second portrait clip with a glowing emblem, smoke and flying bats. Audio exists but is muted in the decorative opening.

The sticky opening blends the video over the image and fades the video with native scrolling into the portfolio. Pause/play is keyboard accessible; playback pauses outside the opening or in hidden tabs. Reduced-motion users get the still image without downloading the clip. Failed video loading leaves the image and entry link usable. The rejected name-fill reveal, timed dialog and temporary Three.js scene are removed; unused Three.js dependencies were removed.

The site is now permanently dark, including document backgrounds. The switch, state and saved-theme handling are removed. Cursor rendering uses an SVG viewport and screen blend to show the supplied glowing emblem without its surrounding black rectangle; hover shifts toward icy blue. Portfolio backgrounds alternate: Hero, Skills, Work and Contact have grids; the sections between are plain.

Validation: production build passed. All five browser suites passed (13.2 seconds), covering playback/pause, scroll entry, reduced-motion behavior, failed-video fallback, ignored legacy light preferences, absence of theme controls, photo/project interactions, pointer behavior, responsive headings and automated accessibility checks. Refreshed screenshots at 1440, 1024, 768 and 390px. Visually reviewed live-video opening captures at desktop and mobile, including the actual cursor asset. Earlier entries below are historical.

## Current follow-up: cinematic opening and scroll reveal

Replaced Bebas Neue/Inter with locally hosted Barlow Condensed (600/700) and Manrope. Removed the cursor's trailing dot and orbit; the bat silhouette remains.

Added a native-dialog opening with a gold bat signal, automatically closing after 1.5 seconds. It runs once per tab session and supports Skip and Escape; reduced-motion users and deep-link arrivals bypass it. The hero name fills from outline to gold across the first short native scroll and stays revealed. A button supports keyboard activation. Without JavaScript or with reduced motion, the name remains fully readable without the effect.

Validation: production build passed, and all four Playwright suites passed (21.6 seconds). New coverage verifies automatic opening dismissal, session replay suppression, Skip, scroll reveal, removal of the cursor orbit, and reduced-motion bypass. Existing navigation, photo, pointer, responsive heading-bounds and automated accessibility checks also passed. Refreshed four viewport screenshots and light-theme capture; visually reviewed opening, desktop before/after reveal and mobile revealed-name screenshots. Earlier typography and trailing-accent descriptions below are historical.

## Latest follow-up: hero grid, bat cursor and typography

The user requested the hero grid back and selected Bebas Neue + Inter. Hero and Work now use subtle grids; other sections remain plain. The gold bat-silhouette cursor is centered on the click location and scales on hover. Bebas Neue is used for headings, Inter for body text and controls, and JetBrains Mono for technical labels. New fonts are locally hosted through pinned Fontsource packages.

Production build and all three browser suites passed (11.7 seconds). Refreshed the four viewport screenshots and light-theme capture; visually reviewed desktop/mobile hero captures. Browser inspection confirmed both selected fonts loaded, the hero grid is present and the bat cursor is centered on the pointer. Earlier Work-only-grid and Syne/DM Sans descriptions below are historical.

## Previous revision

Implemented the approved design requirements in `ansh-portfolio-new`.

- Default charcoal/graphite theme with gold accents, plus a neutral light alternative. A new theme preference key makes the new default apply to returning visitors; subsequent choices persist.
- Four plain sections (Hero, About, Skills, Experience), followed by gridded Work. The remaining Education/Side Projects and Contact sections are plain. Portrait placeholders and footer have no grid.
- Hero depth uses non-repeating light planes and pointer lighting. The angular custom cursor retains its trailing accent and hover response. Reduced-motion and coarse-pointer fallbacks remain.
- Syne headings and DM Sans body text remain. The name heading was resized after screenshot review identified mobile clipping; the browser suite now checks text bounds, not just document overflow.
- Updated favicon and social-preview colors. Existing photo cards, portrait placeholder, project content and controls remain.
- Footer displays ©2026 Ansh Tiwari, the actual Next.js/React/TypeScript/CSS stack, and inspiration credits for Aahil Khan (linked) and Aditya Domle. No unverified deployment or source-marketplace claim was added.

Validation:

- Production build passed, including TypeScript checking.
- All three Playwright suites passed (10.2 seconds in the final run).
- Checked 1440, 1024, 768 and 390px layouts, heading bounds, mobile navigation, project details, photo controls, custom pointer/depth behavior, and reduced motion.
- Automated WCAG A/AA checks passed for both themes at 390 and 1440px. This is automated coverage, not a claim of complete accessibility certification.
- Computed-style inspection confirmed only Work uses a grid. Checked default dark appearance, exact footer text, and light-theme persistence after reload.
- Refreshed `screenshots/homepage-{1440,1024,768,390}.png` (default dark), `homepage-light.png` and `hero-{390,1440}.png`. Visually reviewed mobile full-page and mobile/desktop hero captures. Older screenshot names may reflect earlier iterations.

Local production preview: http://localhost:3005. No public deployment was made. MyPortfolio was not modified.

## Opening sequence revision (December 20, 2026)
Replaced the intro section with a modal rotating emblem and click/Enter bats-to-moon transition. Added procedural moon texture, skyline layers, left-to-right button fills, icon arrows and chevron bullets; standardized Resume. Narrow-screen opening validated from 320px through tablet sizes. Production build and SEO gate pass; all 8 browser tests pass. Refreshed responsive screenshots and added opening-mobile and opening-moon-mobile captures. Local preview only; live site unchanged.
