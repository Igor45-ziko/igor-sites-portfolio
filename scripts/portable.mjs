// Produce a self-contained review file outside dist. The six independent
// sites still open via their published Pages URLs.
import { build } from "vite";
import { resolve, extname } from "node:path";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import config from "../site.config.json" with { type: "json" };

const root = resolve(import.meta.dirname, "..");
const target = resolve(process.argv[2] ?? "portfolio.local.html");
const mime = {
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};
const data = (file, buf) =>
  "data:" +
  mime[extname(file)] +
  ";base64," +
  Buffer.from(buf).toString("base64");
const files = [
  "favicon.svg",
  ...readdirSync(resolve(root, "public/images"))
    .filter((f) => f !== "social.png" && mime[extname(f)])
    .map((f) => "images/" + f),
  "works/gorodskoy-dom/images/room-hero.webp",
  "works/gorodskoy-dom/images/rooms-reception.webp",
];
const images = Object.fromEntries(
  files.map((file) => [
    file,
    data(file, readFileSync(resolve(root, "public", file))),
  ]),
);
const { output } = await build({
  root,
  mode: "portable",
  build: { write: false, copyPublicDir: false },
});
const item = (file) => output.find((e) => e.fileName === file);
let html = item("index.html").source;
const js = output.find((e) => e.type === "chunk" && e.isEntry).code;
const css = output
  .find((e) => e.fileName.endsWith(".css"))
  .source.replace(/url\(([^)]+)\)/g, (_, url) => {
    const name = url
      .replaceAll('"', "")
      .replaceAll("'", "")
      .slice(config.base.length);
    return "url(" + data(name, item(name).source) + ")";
  });
const license = readFileSync(resolve(root, "public/Onest-LICENSE.txt"), "utf8");
html = html
  .replace(
    /<link[^>]+rel="icon"[^>]*>/,
    '<link rel="icon" href="' + images["favicon.svg"] + '">',
  )
  .replace(
    /<link[^>]+rel="stylesheet"[^>]*>/,
    () => "<style>/*" + license + "*/" + css + "</style>",
  )
  .replace(
    /<script[^>]*src="[^"]+"[^>]*><\/script>/,
    () =>
      '<script type="module">const __portfolioImages=' +
      JSON.stringify(images) +
      ";\n" +
      js.replace(/<\/script/gi, "<\\/script") +
      "</script>",
  );
if (
  html.includes("crossorigin src=") ||
  !html.includes("const __portfolioImages=")
)
  throw new Error("Bundle could not be inlined");
writeFileSync(target, html);
console.log("Ready:", target);
