import { test, expect } from "@playwright/test";
test("menu, settings, progression, gameplay and results", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/");
  const click = (id: string) => page.locator('[data-id="' + id + '"]').click();
  await expect(page.locator("h1")).toHaveText("Emberfall");
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: info.outputPath("menu.png") });
  await page.evaluate(() =>
    localStorage.setItem("emberfall-v1", '{"coins":300,"gems":1}'),
  );
  await page.reload();
  await click("Runners");
  await click("hero1");
  await click("close");
  await click("Upgrades");
  await click("level1");
  await click("close");
  await click("Settings");
  await click("quality");
  await click("close");
  await page.reload();
  expect(
    await page.evaluate(() =>
      JSON.parse(localStorage.getItem("emberfall-v1")!),
    ),
  ).toMatchObject({ coins: 75, hero: 1, levels: [0, 1, 0] });
  await click("Play");
  await page.waitForSelector("#score");
  await page.keyboard.press("Space");
  await page.screenshot({ path: info.outputPath("running.png") });
  await page.keyboard.press("Escape");
  await click("Resume");
  const frames = await page.evaluate(
    () =>
      new Promise<number[]>((resolve) => {
        let start = performance.now();
        const samples: number[] = [];
        function tick(t: number) {
          samples.push(t - start);
          start = t;
          if (samples.length === 20) resolve(samples);
          else requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }),
  );
  console.log("20 animation intervals in ms", frames.map(Math.round));
  await click("Continue");
  await click("Paused");
  await click("End");
  await expect(page.locator("h2")).toHaveText("Results");
  await page.keyboard.press("r");
  await page.waitForSelector("#score");
  await page.reload();
  expect(
    await page.evaluate(() =>
      JSON.parse(localStorage.getItem("emberfall-v1")!),
    ),
  ).toMatchObject({ runs: 1, gems: 0 });
  expect(errors).toEqual([]);
});
test("phone layout and gesture input", async ({ browser }, info) => {
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  await p.goto("/");
  await p.waitForSelector("h1");
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: info.outputPath("mobile.png") });
  await p.tap(".play");
  await p.waitForSelector("#score");
  const session = await p.context().newCDPSession(p);
  for (const type of ["touchStart", "touchMove", "touchEnd"] as const)
    await session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints:
        type === "touchEnd"
          ? []
          : [{ x: 200, y: type === "touchStart" ? 500 : 300 }],
    });
  await expect(p.locator("main")).toHaveAttribute("data-pose", "jump");
  await p.screenshot({ path: info.outputPath("jump.png") });
  const button = await p.locator("[data-id=east]").boundingBox();
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: button!.x + 25, y: button!.y + 25 }],
  });
  await expect(p.locator("main")).toHaveAttribute("data-side", "right");
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await p.tap('[aria-label="Pause"]');
  await p.tap('[data-id="Resume"]');
  await expect(p.locator("#score")).toBeVisible();
  await p.close();
});

test("the supplied music loops, pauses with the run, resumes and respects mute", async ({
  page,
}) => {
  await page.goto("/");
  const click = (id: string) => page.locator('[data-id="' + id + '"]').click();
  await click("Play");
  const track = page.locator("audio");
  await expect(track).toHaveAttribute("src", "/assets/music/bg_music.ogg");
  await expect(track).toHaveJSProperty("loop", true);
  await page.waitForFunction(
    () => document.querySelector("audio")!.currentTime > 0.08,
  );
  await track.evaluate((el: HTMLAudioElement) => {
    el.currentTime = el.duration - 0.22;
  });
  await page.waitForFunction(
    () => document.querySelector("audio")!.currentTime < 2,
  );
  await page.keyboard.press("ArrowDown");
  await expect(page.locator("main")).toHaveAttribute("data-pose", "slide");
  await page.keyboard.press("Escape");
  await expect(track).toHaveJSProperty("paused", true);
  const paused = await track.evaluate((el: HTMLAudioElement) => el.currentTime);
  await click("Resume");
  await page.waitForFunction(
    (t) => document.querySelector("audio")!.currentTime > t + 0.05,
    paused,
  );
  await click("Paused");
  await click("Settings");
  await click("Sound");
  await click("close");
  await click("Resume");
  await expect(track).toHaveJSProperty("paused", true);
  await expect(track).toHaveCount(1);
});
