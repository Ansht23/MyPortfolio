import { chromium } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ reducedMotion: "reduce" });
await page.addLocatorHandler(page.getByRole("button", {name: "Skip intro"}), async button => button.click());
for (const width of [1440, 1024, 768, 390]) {
  await page.setViewportSize({ width, height: 1000 });
  await page.goto("http://localhost:3005/", { waitUntil: "networkidle" });
  await page
    .locator("img")
    .evaluateAll((imgs) => imgs.forEach((i) => (i.loading = "eager")));
  await page.waitForFunction(() =>
    Array.from(document.images).every((i) => i.complete && i.naturalWidth > 0),
  );
  await page.waitForTimeout(300);
  await page.screenshot({
    path: `docs/screenshots/homepage-${width}.png`,
    fullPage: true,
  });
}
await browser.close();
