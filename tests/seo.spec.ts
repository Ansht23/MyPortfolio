import { test, expect } from "@playwright/test";
import { siteUrl, indexable, siteTitle, siteDescription } from "../data/site";

test("SEO metadata and assets match the release configuration", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(siteTitle);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", siteDescription);
  expect(new URL((await page.locator('link[rel="canonical"]').getAttribute("href"))!).href).toBe(siteUrl.href);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", indexable ? "index, follow" : "noindex, follow");
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
  const og = await page.locator('meta[property="og:image"]').getAttribute("content");
  const asset = await request.get(new URL(og!).pathname);
  expect(asset.status()).toBe(200);
  expect(asset.headers()["content-type"]).toContain("image/png");
  const resume = await request.get("/Ansh_Tiwari_Resume.pdf");
  expect(resume.status()).toBe(200);
  expect((await resume.body()).subarray(0,5).toString()).toBe("%PDF-");
  expect((await request.get("/not-a-real-page")).status()).toBe(404);
});

test("crawler routes expose only the approved production URL", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  const rules = await robots.text();
  expect(rules).toContain("Allow: /");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml).not.toMatch(/localhost|#work|#about/);
  if (indexable) {
    expect(rules).toContain(`Sitemap: ${siteUrl.href}sitemap.xml`);
    expect(xml).toContain(`<loc>${siteUrl.href}</loc>`);
  } else {
    expect(rules).not.toContain("Sitemap:");
    expect(xml).not.toContain("<loc>");
  }
});

test("identity and engineering content remain readable without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveAccessibleName("Ansh Tiwari");
  await expect(page.locator("#work")).toContainText("PostgreSQL");
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() || "{}");
  expect(schema.mainEntity.sameAs).toContain("https://github.com/Ansht23");
  const ids = await page.locator("[id]").evaluateAll(es => es.map(e => e.id));
  const anchors = await page.locator('a[href^="#"]').evaluateAll(es => es.map(e => e.getAttribute("href")!.slice(1)));
  for (const id of anchors) expect(ids).toContain(id);
  await context.close();
});
