# SEO and developer-facing content

Updated 20 December 2026. Changes apply only to `ansh-portfolio-new`; no live site or GitHub repository was changed.

## Required checks

- `npm.cmd run build` automatically runs `postbuild`, which fails on missing/invalid title, description, canonical, social metadata, indexing directive, heading, structured data or rendered project content.
- `npm.cmd run check` builds, checks TypeScript and runs the complete browser suite, including SEO tests. Start with port 3005 free; a reused local server must be serving the same build and configuration.
- `npm.cmd run seo:check` runs the focused browser SEO tests against an existing matching build.
- `.github/workflows/quality.yml` runs the complete gate for preview and production configurations on future pushes and pull requests. This local folder is not yet a Git repository, so the workflow is prepared but not active. When moving the code to GitHub, require both workflow jobs in branch protection. These settings cannot be enforced by local files alone.

## Canonical and indexing policy

`NEXT_PUBLIC_SITE_URL` defaults to the existing intended production domain, `https://anshtiwari.vercel.app`. It must be a public HTTPS origin with no path, credentials, query or fragment. Canonical, Open Graph, structured-data identity and production sitemap derive from this value.

Local/review builds default to `noindex, follow`. `SITE_INDEXABLE=true` enables indexing for an approved release, unless `VERCEL_ENV=preview`, which always remains non-indexable. These values are evaluated at build time; rebuild after changing them. Copy `.env.example` for local configuration as needed.

Robots allows crawling so crawlers can read the noindex directive. Preview sitemap is empty and unadvertised. Production advertises a sitemap containing only the homepage; section anchors are not separate URLs, and no artificial last-modified timestamps are supplied. Noindex is not access control.

## Content decisions

- Lead search/social titles with Ansh's name and developer role. Describe the real stack and projects instead of the visual theme.
- Explain observable engineering decisions: server-side price validation, order/inventory transactions, role-based access, concurrent edits and API limits.
- Keep source-code links, technical details and an invitation to discuss tradeoffs. Preserve existing experience and education facts; do not add invented metrics, awards, endorsements or expertise claims.
- Use ProfilePage/Person JSON-LD with the visible name, role, location and verified supplied profile URLs. Do not mark the Batman artwork or portrait placeholder as Ansh's photo.
- Keep the page readable and navigable without JavaScript. Retain one H1 and descriptive project headings.

## Validation and release boundary

The preview build gate and all eight browser suites passed. The production indexing configuration was also built and its three SEO suites passed. Checks cover actual metadata, crawler routes, social-image response, resume PDF, missing-page 404s, structured identity, anchor targets and server-rendered content without JavaScript, plus existing responsive/accessibility/interactions checks.

Before the approved live update: run the complete gate with the final production origin and indexing enabled, then verify the live canonical, robots directive and sitemap after deployment. Use Search Console and the Rich Results Test against the deployed URL; inspect real mobile performance separately. These automated tests do not establish search rankings, rich-result eligibility, traffic improvements or developer reception.

References: [Google's SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [title links](https://developers.google.com/search/docs/appearance/title-link), [snippets](https://developers.google.com/search/docs/appearance/snippet), and [ProfilePage guidance](https://developers.google.com/search/docs/appearance/structured-data/profile-page).
