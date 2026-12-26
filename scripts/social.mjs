import { chromium } from "@playwright/test";
import { resolve } from "node:path";
import config from "../site.config.json" with { type: "json" };
const origin = process.env.SCREENSHOT_ORIGIN ?? "http://127.0.0.1:5191";
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
  });
  await page.goto(new URL(config.base, origin).href, {
    waitUntil: "networkidle",
  });
  await page
    .locator(".scene img")
    .evaluateAll((images) => Promise.all(images.map((img) => img.decode())));
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({
    content:
      ".header-inner{height:82px}.hero{padding:0;min-height:548px} .section,footer{display:none}",
  });
  await page.screenshot({
    path: resolve(import.meta.dirname, "../public/images/social.png"),
  });
} finally {
  await browser.close();
}
