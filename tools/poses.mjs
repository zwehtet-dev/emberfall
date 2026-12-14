import { chromium } from "@playwright/test";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({ viewport: { width: 640, height: 480 } });
page.on("pageerror", console.error);
await page.goto("http://localhost:5173");
await page.click(".play");
await page.waitForTimeout(850);
const stats = await page.evaluate(() => {
  const { run, seek } = window.ember;
  document.querySelector("main").style.visibility = "hidden";
  const screen = document.querySelector("canvas");
  const sheet = document.createElement("canvas");
  sheet.width = 960;
  sheet.height = 774;
  const context = sheet.getContext("2d");
  let counts = [];
  for (let i = 0; i < 12; i++) {
    run.seed = 628;
    run.tick = 480;
    run.slide = i === 9 ? 0.55 : 0;
    run.y = i === 8 ? 1.3 : 0;
    seek(i === 10 ? 161 : i === 11 ? 391 : (1 + (i % 8) / 8) / 0.055);
    context.drawImage(
      screen,
      i === 10 ? 115 : 200,
      i === 8 ? 76 : 167,
      240,
      258,
      (i % 4) * 240,
      Math.floor(i / 4) * 258,
      240,
      258,
    );
    counts.push(window.ember.stats.triangles);
  }
  document.body.replaceChildren(sheet);
  return counts;
});
console.log(stats);
await page.setViewportSize({ width: 960, height: 774 });
await page.screenshot({ path: "test-results/poses.jpg" });
await browser.close();
