export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://anshtiwari.vercel.app");
if (siteUrl.protocol !== "https:" || siteUrl.username || siteUrl.password || siteUrl.pathname !== "/" || siteUrl.search || siteUrl.hash || /^(localhost|127\.|\[::1\])/.test(siteUrl.hostname)) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be a public HTTPS origin without a path, query or credentials.");
}
export const indexable = process.env.SITE_INDEXABLE === "true" && process.env.VERCEL_ENV !== "preview";
export const siteTitle = "Ansh Tiwari | Full-stack Developer · React & Next.js";
export const siteDescription = "Ansh Tiwari builds web apps with React, Next.js, TypeScript and PostgreSQL. Explore projects, source code and the engineering decisions behind them.";
