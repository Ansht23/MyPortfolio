# Ansh Tiwari · Portfolio

[Visit the portfolio](https://anshtiwari.vercel.app) · [GitHub profile](https://github.com/Ansht23)

A Next.js portfolio with TypeScript, Tailwind CSS, Motion, locally bundled fonts and a Radix-based button.

## Run locally

Use Node.js 24+ and npm. From this directory run `npm ci`, then `npm run dev`. Open http://localhost:3000. For a production preview run `npm run build` followed by `npm start`.

## Content and demos

Edit the project list, work history, contact information and photo deck in `app/page.tsx`. The portrait is sourced from Ansh’s GitHub profile. The other slides are screenshots of the standalone apps.

- [Maison](https://github.com/Ansht23/maison) connects a furniture storefront and seller dashboard to Neon PostgreSQL. [Try the store](https://maison-ansht23.vercel.app) or [open Studio](https://maison-ansht23.vercel.app/admin).
- [Flowdesk](https://github.com/Ansht23/flowdesk) manages collaborative tasks, briefs and calendars with workspace permissions.
- [DevLens](https://github.com/Ansht23/devlens) explores public GitHub activity and exports repository reports.
- [Pulse](https://github.com/Ansht23/pulse-next) tracks sample sales over a fixed period.
- [Forma](https://github.com/Ansht23/forma-next) demonstrates a print shop and simulated checkout.
- [Relay](https://github.com/Ansht23/relay-next) organizes tasks across three stages.

The embedded versions in `app/demos` use in-memory state and reset on close. The standalone apps validate updates through Node.js and save them in browser storage on Vercel or SQLite in local development. Update embedded components and screenshots manually when changing the standalone apps.

## Deployment

The homepage downloads `public/Ansh_Tiwari_Resume.pdf`. Keep the root copy identical for older GitHub links and bump the version in the download URL in `app/page.tsx` when replacing the PDF.

Use this directory as the Next.js project root. No secrets or database required. The email link opens the visitor’s default mail client. The copy button uses the Clipboard API on HTTPS or localhost.
