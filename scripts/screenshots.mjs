// Phone-size screenshots for social posts.
// Usage: npm run demo   (in one terminal, shows sample gifts)
//        add SHOT_URL="http://localhost:5192/?theme=ocean" to capture another theme
//        npm run screenshots   (in another; saves PNGs to ./social)
// Needs Google Chrome installed. Set CHROME_PATH if it's somewhere else.
import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const URL = process.env.SHOT_URL ?? "http://localhost:5192/";
const CHROME = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
mkdirSync("social", { recursive: true });

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
await page.goto(URL, { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
// A fixed background goes blank in clipped captures; let it scroll for screenshots.
await page.addStyleTag({ content: "body { background-attachment: scroll !important; }" });

const pad = 18;
async function shot(name, selector, extra = {}) {
  const box = await page.evaluate((sel) => {
    const els = sel.split(",").map((s) => document.querySelector(s.trim())).filter(Boolean);
    const top = Math.min(...els.map((e) => e.getBoundingClientRect().top + scrollY));
    const bottom = Math.max(...els.map((e) => e.getBoundingClientRect().bottom + scrollY));
    return { top, bottom };
  }, selector);
  const y = Math.max(0, box.top - (extra.above ?? pad));
  await page.screenshot({ path: `social/${name}.png`, clip: { x: 0, y, width: 390, height: box.bottom - y + pad }, captureBeyondViewport: true });
  console.log("saved", name);
}

await page.screenshot({ path: "social/01-phone-screen.png" });
console.log("saved 01-phone-screen");
await shot("02-hero", ".hero", { above: 0 });
await shot("03-first-quest", "#quests, .cards .card:first-child");
await shot("04-last-quest", ".cards .card:last-child");
await shot("05-thank-you-wall", ".wall-section");
await page.screenshot({ path: "social/06-full-page.png", fullPage: true });
console.log("saved 06-full-page");
await browser.close();
