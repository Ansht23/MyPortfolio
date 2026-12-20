import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto("http://localhost:3005", { waitUntil: "networkidle" });
const urls = new Set(
  await page
    .locator('a[href^="http"]')
    .evaluateAll((links) => links.map((l) => l.href)),
);

const results = await Promise.all(
  [...urls].map(async (url) => {
    try {
      const r = await page.request.get(url, { timeout: 25000 });
      return { url, status: r.status(), ok: r.ok() };
    } catch (e) {
      return { url, error: e.message.split("\n")[0], ok: false };
    }
  }),
);
await fs.writeFile("docs/link-results.json", JSON.stringify(results, null, 2));
console.log(results);
await browser.close();
