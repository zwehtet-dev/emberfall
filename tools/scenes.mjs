import { chromium } from "@playwright/test";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const page = await b.newPage({ viewport: { width: 880, height: 520 } });
page.on("pageerror", console.error);
await page.goto("http://localhost:5173");
await page.click(".play");
for (const d of [18, 113, 155, 293, 391, 447, 510]) {
  await page.evaluate((d) => {
    window.ember.run.tick = 480;
    window.ember.seek(d);
    document.querySelector("main").style.visibility = "hidden";
  }, d);
  await page.waitForTimeout(150);
  await page.screenshot({ path: "test-results/scene-" + d + ".jpg" });
  console.log(d, await page.evaluate(() => window.ember.stats));
}
await b.close();
