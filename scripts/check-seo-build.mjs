import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";

// Adapters may relocate HTML into immutable assets or deployment output.
// Inspect the generated homepage itself; never skip validation on Vercel.
const preferred = [".next/server/app/index.html", ".vercel/output/static/index.html"];
function htmlFiles(directory) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    if (entry.isSymbolicLink() || ["cache", "node_modules"].includes(entry.name)) return [];
    const path = join(directory, entry.name);
    return entry.isDirectory() ? htmlFiles(path) : entry.isFile() && entry.name.endsWith(".html") ? [path] : [];
  });
}
const standard = preferred.find(existsSync);
const candidates = standard ? [standard] : [...new Set([...htmlFiles(".next"), ...htmlFiles(".vercel/output")])];
const homepages = candidates.map(path => ({ path, html: readFileSync(path, "utf8") }))
  .filter(page => page.html.includes('"@type":"ProfilePage"') && page.html.includes("Ansh Tiwari"));
assert.ok(homepages.length > 0, `Generated portfolio HTML was not found (${candidates.length} HTML files inspected).`);
const html = homepages[0].html;
console.log(`SEO artifact: ${homepages[0].path}`);
const tags = [...html.matchAll(/<(?:meta|link)\b[^>]*>/g)].map(m => m[0]);
const attr = (tag, key) => tag.match(new RegExp(`\\b${key}="([^"]*)"`))?.[1];
const meta = name => attr(tags.find(t => attr(t, "name") === name || attr(t, "property") === name) || "", "content");
const canonical = attr(tags.find(t => attr(t, "rel") === "canonical") || "", "href");
assert.match(html.match(/<title>(.*?)<\/title>/)?.[1] || "", /Ansh Tiwari.*Full-stack Developer/);
assert.ok(meta("description")?.includes("PostgreSQL"), "Missing meaningful description");
assert.ok(canonical?.startsWith("https://") && !canonical.includes("localhost"), "Invalid canonical");
assert.equal(meta("og:url"), canonical, "Canonical and social URL differ");
assert.ok(meta("og:image")?.startsWith("https://"), "Missing absolute social image");
assert.equal(meta("twitter:card"), "summary_large_image");
const expectedRobots = process.env.SITE_INDEXABLE === "true" && process.env.VERCEL_ENV !== "preview" ? "index, follow" : "noindex, follow";
assert.equal(meta("robots"), expectedRobots, "Generated indexing policy does not match the release environment");
assert.equal([...html.matchAll(/<h1\b/g)].length, 1, "Expected one clear page heading");
assert.match(html, /<html[^>]+lang="en"/);
const raw = html.match(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)?.[1];
assert.ok(raw, "Missing server-rendered structured data");
const profile = JSON.parse(raw);
assert.equal(profile["@type"], "ProfilePage");
assert.equal(profile.mainEntity.name, "Ansh Tiwari");
assert.equal(new URL(profile.url).href, new URL(canonical).href);
for (const name of ["Maison", "Flowdesk", "DevLens"]) assert.ok(html.includes(name), `Missing server-rendered project: ${name}`);
console.log("SEO build gate passed: metadata, canonical, social card, indexing policy, heading, structured data and rendered project content.");
