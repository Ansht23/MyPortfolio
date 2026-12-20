# Ansh Tiwari — Portfolio

Personal portfolio built with Next.js, React and TypeScript. The dark-only interface opens with a moonlit bat signal turning around its vertical axis. Click or press Enter to reveal the portfolio; refreshing replays the intro. Reduced-motion preferences are respected.

## Development

```sh
npm ci
npm run dev
```

Open http://localhost:3005. Run `npm run check` for the production build, SEO gate, TypeScript and browser/accessibility checks. Browser tests require Google Chrome (`npx playwright install chrome`).

## Content and design

- Responsive project, experience, skills and contact sections.
- Custom bat cursor, directional button fills and alternating grid backgrounds.
- Portrait placeholder and project screenshot cards.
- Public Resume download, server-rendered project content and structured metadata.
- Coded with Codex. Idea and design inspiration: [Aahil Khan](https://www.aahil-khan.xyz/).

## Deployment

Repository: [Ansht23/MyPortfolio](https://github.com/Ansht23/MyPortfolio).
Production: [anshtiwari.vercel.app](https://anshtiwari.vercel.app).

The existing Vercel project is `ansh-portfolio`, with `main` as its production branch. Production environment variables in Vercel set `SITE_INDEXABLE=true` and `NEXT_PUBLIC_SITE_URL=https://anshtiwari.vercel.app` at build time. Preview deployments remain noindex. GitHub Actions checks production and preview configurations.

Environment files, Vercel credentials, build output and dependencies are excluded from Git.