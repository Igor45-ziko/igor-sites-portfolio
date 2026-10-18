import { chromium } from "@playwright/test";
import { readFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
const root = resolve(import.meta.dirname, "..");
const config = JSON.parse(
  readFileSync(resolve(root, "site.config.json"), "utf8"),
);
const works = JSON.parse(
  readFileSync(resolve(root, "works-manifest.json"), "utf8"),
);
const origin = process.env.SCREENSHOT_ORIGIN ?? "http://127.0.0.1:5191";
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  mkdirSync(resolve(root, "public", "images"), { recursive: true });
  for (const work of works) {
    const failed = [];
    const onResponse = (r) => {
      if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
    };
    page.on("response", onResponse);
    await page.goto(`${origin}${config.base}works/${work.slug}/`, {
      waitUntil: "networkidle",
    });
    await page.locator("h1").waitFor();
    if (!(await page.title()).toUpperCase().includes(work.title))
      throw new Error("Wrong site at " + work.slug);
    await page.evaluate(() => document.fonts.ready);
    await page.locator("img").evaluateAll(async (images) => {
      await Promise.all(
        images
          .filter((i) => i.getBoundingClientRect().top < 1000)
          .map((i) => i.decode()),
      );
    });
    if (failed.length) throw new Error(failed.join("\n"));
    await page.screenshot({
      type: "jpeg",
      quality: 88,
      path: resolve(root, "public", "images", `${work.slug}.jpg`),
    });
    page.off("response", onResponse);
    console.log(`Captured actual website: ${work.slug}`);
  }
} finally {
  await browser.close();
}
