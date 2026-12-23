import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4291, strictPort: true },
});
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(4000);
  p.on("pageerror", (e) => console.log(e.message));
  await p.route("https://**", (r) => r.abort());
  const go = async (path) => {
    await p.goto("http://127.0.0.1:4291" + path, { waitUntil: "domcontentloaded" });
    await p.waitForSelector("h1");
  };
  for (let width of [1440, 390]) {
    await p.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await go("/");
    await p.waitForTimeout(1500);
    await p.screenshot({ path: "dist/home" + width + ".png" });
    await p.click("[aria-label=Next]");
    await p.waitForSelector('h1:has-text("Quality")');
    await go("/products");
    await p.fill("input[type=search]", "616-47-7");
    await p.click("[aria-label=Table]");
    await p.click("td a");
    await p.click("main .btn");
    console.log(width, await p.inputValue("dialog select[name=Product]"));
  }
  for (const [, path] of fs.readFileSync("dist/sitemap.xml", "utf8").matchAll(/\.com([^<]+)</g)) {
    await go(path);
    if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth))
      console.log("overflow", path);
  }
  console.log("Routes complete");
} finally {
  await browser.close();
  await server.close();
}
