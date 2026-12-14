import { test, expect } from "vitest";
import { Run, decode, bank, buy, fresh, segment, type Action } from "./game";
test("jump, land, slide and steer independently", () => {
  const r = new Run(fresh());
  r.action("jump");
  for (let i = 0; i < 50; i++) r.step(1);
  expect(r.y).toBeGreaterThan(1);
  expect(r.x).toBeGreaterThan(1);
  for (let i = 0; i < 75; i++) r.step();
  expect(r.y).toBe(0);
  expect(r.speed).toBeGreaterThan(9);
  r.action("slide");
  r.step();
  expect(r.slide).toBeGreaterThan(0.7);
});
test("saving and purchases", () => {
  const s = fresh(),
    r = new Run(s);
  r.d = 160;
  r.coins = 200;
  bank(s, r);
  buy(s, 1, true);
  buy(s, 0);
  expect(s.hero).toBe(1);
  expect(s.coins).toBe(75);
  expect(decode(JSON.stringify(s))).toEqual(s);
  expect(decode("{")).toEqual(fresh());
  expect(decode('{"coins":4}').coins).toBe(4);
});
test("missed turn, revive cost and protection", () => {
  const r = new Run(fresh());
  r.d = 119.99;
  r.step();
  expect(r.dead).toBeTruthy();
  r.gems = 1;
  r.revive();
  expect(r.dead).toBe("");
  expect(r.cost).toBe(2);
  expect(r.gems).toBe(0);
  r.energy = r.charge;
  r.action("power");
  expect(r.shield).toBe(6);
  for (let i = 0; i < 730; i++) r.step();
  expect(r.shield).toBe(0);
});
test("replay of timed input", () => {
  const actions = new Map<number, Action>([
    [425, "jump"],
    [735, "slide"],
  ]);
  function play() {
    const r = new Run(fresh(), 343);
    for (let i = 0; i < 980; i++) {
      if (actions.has(i)) r.action(actions.get(i)!);
      r.step();
    }
    return r;
  }
  const a = play();
  expect(a.dead).toBe("");
  expect(play()).toEqual(a);
});
test("seeded routes survive at maximum speed with timed actions", () => {
  for (let seed = 1; seed <= 32; seed++) {
    const r = new Run(fresh(), seed);
    let last = -1;
    while (r.d < 2600 && !r.dead) {
      const p = segment(seed, r.n),
        ahead = (12 - (r.d % 24)) / r.speed;
      if (r.until < 6) r.action(r.dir === 1 ? "right" : "left");
      if (ahead > 0 && ahead < 0.39 && last !== r.n) {
        if (p.kind === "jump" || p.kind === "gap") r.action("jump");
        if (p.kind === "slide") r.action("slide");
        last = r.n;
      }
      const target = p.trail - r.x - r.vx / 15;
      r.step(Math.abs(target) < 0.04 ? 0 : Math.sign(target));
    }
    expect(r.dead, "seed " + seed + " metre " + r.d).toBe("");
    expect(r.coins).toBeGreaterThan(500);
    expect(r.gems).toBeGreaterThan(3);
  }
}, 30000);
import { record, replay } from "./replay";
test("tape stores steering and simultaneous actions", () => {
  const r = new Run(fresh(), 441);
  const tape = record(r);
  tape.frames = [
    [0, 1],
    [0, "jump"],
    [20, 0],
    [45, "slide"],
  ];
  tape.ticks = 54;
  const result = replay(tape);
  expect(result.x).toBeGreaterThan(0.8);
  expect(result.slide).toBeGreaterThan(0.5);
  expect(result.tick).toBe(54);
});
test("rewards can only be claimed once and invalid preferences are bounded", () => {
  const s = decode('{"quality":55,"tilt":1000,"coins":-1,"levels":[4]}');
  expect(s.quality).toBe(2);
  expect(s.tilt).toBe(100);
  expect(s.coins).toBe(0);
  const r = new Run(s);
  r.coins = 8;
  bank(s, r);
  bank(s, r);
  expect(s.coins).toBe(8);
});
test("stumbles, second hit and shield break", () => {
  const r = new Run(fresh());
  r.activate("Shield");
  r.hit("rock", true);
  expect(r.shield).toBe(0);
  expect(r.safe).toBeGreaterThan(0);
  r.safe = 0;
  r.hit("rock", true);
  expect(r.stumble).toBeGreaterThan(0);
  r.hit("rock", true);
  expect(r.dead).toBeTruthy();
});
