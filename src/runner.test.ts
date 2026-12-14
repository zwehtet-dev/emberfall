import { expect, test } from "vitest";
import { Run, fresh } from "./game";
import { Runner } from "./runner";
import { Vector3 } from "three";
test("the arms and legs alternate on opposite sides of the body", () => {
  const run = new Run(fresh()),
    avatar = new Runner(0);
  const [left, right] = avatar.limbs;
  avatar.pose(run);
  expect(right.thigh.rotation.x).toBeGreaterThan(left.thigh.rotation.x);
  expect(right.arm.rotation.x).toBeLessThan(left.arm.rotation.x);
  run.tick = 48;
  avatar.pose(run);
  expect(right.thigh.rotation.x).toBeLessThan(left.thigh.rotation.x);
  expect(right.arm.rotation.x).toBeGreaterThan(left.arm.rotation.x);
});
test("each courier grips the overhead bar and stays under the slide gate", () => {
  const run = new Run(fresh());
  for (let i = 0; i < 4; i++) {
    const avatar = new Runner(i);
    run.d = 155;
    run.slide = 0;
    avatar.pose(run);
    for (const { elbow } of avatar.limbs) {
      const grip = elbow.localToWorld(new Vector3(0, -0.309, 0));
      expect(Math.abs(grip.y - 2.62)).toBeLessThan(0.055);
      expect(Math.abs(grip.x)).toBeLessThan(0.49);
    }
    run.d = 60;
    run.slide = 0.5;
    avatar.pose(run);
    expect(avatar.head.localToWorld(new Vector3(0, 0.412, 0)).y).toBeLessThan(
      1.53,
    );
  }
});

test("hands remain planted on the moving trolley through the swing", () => {
  const r = new Run(fresh()),
    avatar = new Runner(0);
  for (let i = 0; i <= 96; i++) {
    r.d = 144 + i * 0.5;
    r.tick = 1800 + i * 6;
    avatar.pose(r);
    for (const { elbow, s } of avatar.limbs) {
      const grip = elbow.localToWorld(new Vector3(0, -0.309, 0));
      expect(grip.distanceTo(new Vector3(s * 0.313, 2.62, 0))).toBeLessThan(
        0.006,
      );
    }
  }
});
test("slide eases down, stays low and recovers continuously", () => {
  const r = new Run(fresh()),
    avatar = new Runner(0);
  r.action("slide");
  let last = 0.93;
  for (let i = 0; i < 108; i++) {
    avatar.pose(r);
    const y = avatar.pelvis.position.y;
    expect(Math.abs(y - last)).toBeLessThan(0.07);
    if (i >= 21 && i <= 73) expect(y).toBeLessThan(0.2);
    last = y;
    r.step();
  }
  expect(last).toBeGreaterThan(0.84);
});
