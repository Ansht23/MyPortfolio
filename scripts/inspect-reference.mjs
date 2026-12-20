import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
const root = new URL("../reference-analysis/", import.meta.url);
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: "reduce",
});
const observations = [];
for (const route of ["", "canvas"]) {
  await page
    .goto("https://www.aahil-khan.xyz/" + route, {
      waitUntil: "networkidle",
      timeout: 60000,
    })
    .catch(() => {});
  await page.waitForTimeout(1500);
  if (route === "canvas") {
    await page
      .getByRole("button", { name: "Skip", exact: true })
      .click()
      .catch(() => {});
    await page
      .getByRole("button", { name: "Fit all", exact: true })
      .click()
      .catch(() => {});
    await page.waitForTimeout(800);
  }
  observations.push({
    route,
    url: page.url(),
    title: await page.title(),
    headings: await page.locator("h1,h2,h3").allTextContents(),
    buttons: await page
      .locator("button")
      .evaluateAll((xs) =>
        xs.map((x) => ({
          text: x.textContent,
          label: x.getAttribute("aria-label"),
        })),
      ),
    styles: await page.evaluate(() => {
      const s = getComputedStyle(document.body);
      return {
        font: s.fontFamily,
        background: s.backgroundColor,
        variables: [
          "--canvas-base",
          "--ink",
          "--accent",
          "--bw",
          "--radius",
          "--ease-out",
        ].map((k) => [
          k,
          getComputedStyle(document.documentElement).getPropertyValue(k),
        ]),
      };
    }),
  });
  for (const width of [1440, 1024, 768, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.waitForTimeout(500);
    await page.screenshot({
      path: new URL(`${route || "home"}-${width}.png`, root).pathname.replace(
        /^\/(\w:)/,
        "$1",
      ),
      fullPage: route === "",
    });
  }
}
const mobile = await browser.newPage({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 1,
});
await mobile.goto("https://www.aahil-khan.xyz/canvas", {
  waitUntil: "networkidle",
});
await mobile.screenshot({
  path: new URL("canvas-touch-390.png", root).pathname.replace(
    /^\/(\w:)/,
    "$1",
  ),
  fullPage: true,
});
await fs.writeFile(
  new URL("browser-observations.json", root),
  JSON.stringify(observations, null, 2),
);
await browser.close();
