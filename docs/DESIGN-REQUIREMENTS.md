# Portfolio design requirements

Updated: 20 December 2026. Project: `ansh-portfolio-new`.

Latest control/credit override: remove the visible animation pause/resume button. Preserve automatic reduced-motion, offscreen and hidden-tab pausing. Footer must say “Coded with Codex” and credit “Idea and design inspiration: Aahil Khan,” linked to the supplied reference. This replaces the earlier Aditya credit and manual pause-control requirements below.

Status: implemented and checked locally. This document supersedes the earlier cobalt/lavender palette and grid-on-every-section direction. Older reports and screenshots describe historical iterations. See [revision validation](SIGNAL-REVISION.md) for current results.

Latest override: remove both the video and static Batman/Gotham picture from the experience. Restore an emblem-first, full-screen opening with the supplied glowing emblem turning 360 degrees, a small identity label and Scroll to Visit link. Place the name and portfolio introduction after this opening. Pause rotation through its control and while offscreen/hidden; reduced-motion users see a stationary emblem. Use charcoal/gunmetal surfaces, muted brass and steel-blue accents. This supersedes earlier media and first-screen layout requirements below. Source files remain on disk but video is not requested by the site.

## Visual identity

- Create a Batman-inspired identity reflecting Ansh's alter ego: near-black, charcoal and graphite surfaces, restrained signal-yellow/gold accents, and clear off-white text.
- Dark theme only. Remove the theme switch and saved-theme preference handling; keep the document background and native controls dark too.
- Use cinematic lighting, angular details and subtle depth while keeping portfolio content readable.
- Use Barlow Condensed for cinematic headings and Manrope for body text and controls. This replaces the rejected Bebas Neue/Inter pairing. Retain JetBrains Mono technical labels. Host the fonts locally.
- Carry the new identity through navigation, buttons, cards, custom cursor, favicon and social preview image.
- Hero redesign: introduce Ansh immediately with one prominent name heading, developer role, Selected Work and contact links. Use Gotham imagery as atmosphere behind the content. Follow with a concise design/engineering statement instead of repeating the name.
- Use a dedicated mobile stack with the artwork above the identity, a tablet composition with generous text spacing, and a wide desktop layout. Disable sticky behavior on phones and short landscape screens. Keep hero actions clear of the bottom information strip and at least 44px tall.

## Grid coverage: alternating sections

The latest direction supersedes the original 4:1 ratio. Alternate gridded and plain portfolio sections after the cinematic opening.

Current page backgrounds:

| Section | Background |
| --- | --- |
| Hero | Subtle moving grid, with lighting/depth effects |
| About | Plain |
| Skills | Subtle grid |
| Experience | Plain |
| Work | Subtle grid |
| Education and side projects | Plain |
| Contact | Subtle grid |

- Keep the header, footer, portrait placeholders and card interiors free of decorative grids.
- Plain backgrounds may use soft light or gradients, but no repeated grid lines.
- Keep grid contrast subdued so project screenshots and text remain the focus.

## Interaction and imagery

- Keep the scrolling portfolio; do not restore the canvas route or workspace interface.
- Use the supplied glowing Batman emblem image in the centered cursor. Crop its display with an SVG viewport and blend away its black background without altering the source file. Keep the trailing dot and orbit removed. Use icy-blue hover accents.
- Replace the temporary Three.js opening with the supplied video (`Btamn logo motion.mp4`) blended over the supplied Gotham still (`batman1.jpg`). Keep the source files intact in `public/media`.
- Use a sticky, scroll-responsive opening with a visible Scroll to Visit link. Fade the video into Gotham as the user scrolls into the portfolio. Remove the rejected outline-to-gold name reveal and timed opening dialog.
- Keep playback muted with a keyboard-accessible pause/play button; pause offscreen and in hidden tabs. Do not load the video for reduced-motion users. If video fails or JavaScript is unavailable, keep the still image and entry link usable.
- Retain subtle pointer-responsive background depth and lighting without a full-page grid.
- Preserve native cursor behavior for touch/coarse pointers and reduced-motion users; stop unnecessary animation in hidden tabs.
- Keep the multiple-card photo presentation inspired by MyPortfolio, keyboard controls and the portrait placeholder until Ansh supplies photos.
- Preserve recognizable technology logos rather than generic substitute icons.
- Preserve existing portfolio facts, projects, links, resume download and working controls. Leave the separate MyPortfolio project untouched.

## Footer and attribution

Use the compact, dot-separated structure requested by the user, with copyright, actual build details and clearly separated inspiration credits.

Proposed copy based on the current project:

> ©2026 Ansh Tiwari · Built with Next.js, React, TypeScript and CSS
>
> Design inspiration: Aahil Khan · Aditya Domle

- Link Aahil Khan to `https://www.aahil-khan.xyz/`, the supplied design reference.
- Credit Aditya Domle as inspiration, as requested; do not label him as the developer of Ansh's implementation.
- Add an Aditya attribution link when the intended original source/profile URL is available; do not invent one.
- The example's shadcn/ui, Tailwind CSS, Cursor, Vercel deployment and Topmate source availability are not established facts about this implementation. They are not required dependencies or deployment instructions.
- Include specific tool, hosting or source claims only if they accurately describe the completed project. Link source availability only to a verified destination for the relevant source, clearly distinguishing the inspiration's source from Ansh's code.

## Implementation acceptance checks

- Confirm the permanent dark appearance has readable contrast and no theme control remains, including when an old light preference was saved.
- Confirm Hero, Skills, Work and Contact use grids, with plain sections between them.
- Review layouts at 1440, 1024, 768 and 390 pixels, including horizontal overflow and footer wrapping.
- Verify photo controls, navigation, theme persistence, project details, copy-email action and resume links.
- Verify keyboard focus, reduced motion and coarse-pointer behavior remain usable.
- Run the production build and relevant existing browser/accessibility checks; refresh screenshots and report actual results without reusing historical validation claims.

## Current opening override (December 20, 2026)
The rotating emblem is a modal opening overlay, never a section above the portfolio. Click or Enter triggers flying bats, a full-moon skyline, then the portfolio. Run once per tab session; deep links bypass it. Support Skip intro, Escape and reduced motion. Use Resume spelling, left-to-right button fills and consistent icon arrows and chevron bullets. Keep Codex and Aahil Khan footer credits.


Latest opening override: moon and skyline visible immediately, with the supplied bat emblem rotating in the moon projection. Click or Enter releases bats and fades straight to the portfolio. Replay on refresh, including fragment URLs. No rectangular focus outline on the emblem or programmatically focused name; retain an underlined keyboard focus cue on the entry prompt. Bat coordinates use fixed decimal precision to avoid hydration differences.

Motion correction: the bat emblem revolves around the moon's center on a circular orbit while remaining upright. It does not spin around its own axis. Reduced-motion mode keeps it centered and still.

Final motion clarification: emblem stays centered and upright, turning 360 degrees around its vertical Y axis like a standing coin. No orbital translation or flat rotation.
