import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";

const root = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(root, "screens");
const capture = pathToFileURL(path.join(root, "capture.html")).href;
const ids = [
  ["01", "programs"],
  ["02", "episodes"],
  ["03", "player"],
  ["04", "speed"],
  ["05", "favorites"],
  ["06", "language"],
  ["07", "menu"],
  ["08", "options"],
  ["09", "quality"],
];

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome-stable",
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--font-render-hinting=none"],
  defaultViewport: { width: 520, height: 980, deviceScaleFactor: 2 },
});

await mkdir(outDir, { recursive: true });
const page = await browser.newPage();

for (const [num, id] of ids) {
  for (const theme of ["light", "dark"]) {
    await page.goto(`${capture}?id=${id}&theme=${theme}`, { waitUntil: "networkidle0", timeout: 60000 });
    await page.waitForSelector(".device");
    await new Promise((r) => setTimeout(r, 400));
    const el = await page.$(".device");
    const file = path.join(outDir, `${num}-${id}-${theme}.png`);
    await el.screenshot({ path: file, type: "png" });
    console.log("wrote", file);
  }
}

await browser.close();
