import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
const root = resolve(import.meta.dirname, "..");
const config = JSON.parse(
  readFileSync(resolve(root, "site.config.json"), "utf8"),
);
const works = JSON.parse(
  readFileSync(resolve(root, "works-manifest.json"), "utf8"),
);
const hash = (data) => createHash("sha256").update(data).digest("hex");
const seen = new Set();
function get(url) {
  return execFileSync(
    "curl",
    [
      "--fail",
      "--location",
      "--silent",
      "--show-error",
      "--max-time",
      "45",
      "--retry",
      "3",
      "--retry-delay",
      "3",
      "--retry-all-errors",
      url,
    ],
    { maxBuffer: 20 * 1024 * 1024 },
  );
}
function checkResource(url) {
  if (seen.has(url)) return;
  const data = get(url);
  const relative = new URL(url).pathname.slice(config.base.length);
  const local = resolve(root, "dist", relative);
  if (existsSync(local) && hash(data) !== hash(readFileSync(local)))
    throw new Error(`Published bytes differ: ${url}`);
  if (
    data.subarray(0, 100).toString().toLowerCase().includes("<!doctype html>")
  )
    throw new Error(`Resource returned HTML: ${url}`);
  seen.add(url);
}
for (const item of [
  { path: "", title: "ИГОРЬ" },
  ...works.map((w) => ({ path: `works/${w.slug}/`, title: w.title })),
]) {
  const url = new URL(item.path, config.siteUrl).href;
  const data = get(url),
    html = data.toString("utf8");
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "";
  if (!title.toUpperCase().includes(item.title))
    throw new Error(`Wrong title at ${url}: ${title}`);
  const local = resolve(root, "dist", item.path, "index.html");
  if (existsSync(local) && hash(data) !== hash(readFileSync(local)))
    throw new Error(`Published HTML differs from local build: ${url}`);
  const resources = [
    ...html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)="([^"]+)"[^>]*>/g),
  ]
    .map((m) => new URL(m[1], url))
    .filter(
      (u) =>
        u.origin === new URL(config.siteUrl).origin &&
        /\.(?:js|css|svg)$/.test(u.pathname),
    );
  if (!resources.some((u) => u.pathname.endsWith(".js")))
    throw new Error(`No app script at ${url}`);
  for (const resource of resources) checkResource(resource.href);
  console.log(`VERIFIED ${url}`);
}
for (const w of works)
  checkResource(new URL(`images/${w.slug}.jpg`, config.siteUrl).href);
for (const file of [
  "social.png",
  "metal.png",
  "yoggu-cashew.jpg",
  ...["shoe", "b3", "asus", "ballet", "tdc", "pot", "redmi", "poco", "dpn"].map(
    (name) => name + ".webp",
  ),
]) {
  checkResource(new URL("images/" + file, config.siteUrl).href);
}
for (const file of ["room-hero.webp", "rooms-reception.webp"]) {
  checkResource(
    new URL("works/gorodskoy-dom/images/" + file, config.siteUrl).href,
  );
}
console.log(
  `All seven live pages and ${seen.size} resources verified. No publication is claimed until this command passes.`,
);
