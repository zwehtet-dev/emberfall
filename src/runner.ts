import { motion, handleHeight } from "./motion";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { colors, type Run } from "./game";
const { sin, cos, PI } = Math;
const ink = 0x191726,
  hide = 0x552719,
  bronze = 0xe69a3e,
  red = 0xdf2712,
  boot = 0x321f1d;
const material = new T.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.76,
  side: T.DoubleSide,
});
function joint(parent: T.Group, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}
// Cross sections run from hem to neckline. Extra radial variation forms gathers in fabric.
type Ring = [height: number, width: number, depth: number, back?: number];
function profile(rows: Ring[], folds = 0) {
  const pos: number[] = [],
    index: number[] = [],
    N = 24;
  rows.forEach(([y, w, d, z = 0], j) => {
    for (let i = 0; i < N; i++) {
      const a = (i * 2 * PI) / N,
        r = 1 + folds * (0.6 * sin(7 * a + y * 13) + 0.4 * sin(4 * a - y * 9));
      pos.push(w * r * sin(a), y, z + d * r * cos(a));
      if (j) {
        const p = (j - 1) * N + i,
          q = (j - 1) * N + ((i + 1) % N);
        index.push(p, q, p + N, q, q + N, p + N);
      }
    }
  });
  for (let i = 1; i < N - 1; i++) {
    const last = N * (rows.length - 1);
    index.push(0, i + 1, i, last, last + i, last + i + 1);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}
class Part {
  pieces: T.BufferGeometry[] = [];
  add(
    c: number,
    g: T.BufferGeometry,
    x = 0,
    y = 0,
    z = 0,
    roll = 0,
    pitch = 0,
  ) {
    g.deleteAttribute("uv");
    g.rotateX(pitch);
    g.rotateZ(roll);
    g.translate(x, y, z);
    const tint = new T.Color(c),
      rgb = [];
    for (let i = 0; i < g.attributes.position.count; i++)
      rgb.push(...tint.toArray());
    g.setAttribute("color", new T.Float32BufferAttribute(rgb, 3));
    this.pieces.push(g);
  }
  oval(
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    roll = 0,
    pitch = 0,
  ) {
    this.add(
      c,
      new T.SphereGeometry(1, 14, 10).scale(w, h, d),
      x,
      y,
      z,
      roll,
      pitch,
    );
  }
  band(c: number, y: number, w: number, d: number, h: number) {
    this.add(
      c,
      profile([
        [y - h / 2, w, d],
        [y + h / 2, w, d],
      ]),
    );
  }
  finish(parent: T.Group) {
    const mesh = new T.Mesh(mergeGeometries(this.pieces), material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
  }
}
function limb(
  root: T.Group,
  chest: T.Group,
  s: number,
  suit: number,
  skin: number,
) {
  const thigh = joint(root, s * 0.099, 0),
    knee = joint(thigh, 0, -0.44),
    foot = joint(knee, 0, -0.425);
  const arm = joint(chest, s * 0.215, 0.49),
    elbow = joint(arm, 0, -0.31);
  let b = new Part();
  b.add(
    0x242638,
    profile(
      [
        [-0.477, 0.064, 0.076],
        [-0.42, 0.073, 0.079],
        [-0.38, 0.086, 0.093],
        [-0.358, 0.076, 0.084],
        [-0.325, 0.098, 0.095],
        [-0.29, 0.09, 0.097],
        [-0.15, 0.107, 0.124],
        [-0.04, 0.116, 0.123],
        [0.055, 0.097, 0.096],
      ],
      0.055,
    ),
  );
  b.finish(thigh);
  b = new Part();
  b.add(
    boot,
    profile([
      [-0.46, 0.05, 0.06],
      [-0.39, 0.051, 0.059],
      [-0.34, 0.063, 0.063],
      [-0.31, 0.056, 0.056],
      [-0.18, 0.077, 0.084, 0.012],
      [-0.09, 0.073, 0.079],
      [0, 0.065, 0.075],
      [0.044, 0.05, 0.05],
    ]),
  );
  b.band(hide, -0.113, 0.08, 0.091, 0.055);
  b.band(bronze, -0.09, 0.081, 0.093, 0.009);
  for (let i = 0; i < 5; i++)
    b.oval(
      i % 2 ? 0x81452b : hide,
      0,
      -0.18 - i * 0.038,
      0.006,
      0.084 - i * 0.004,
      0.024,
      0.092 - i * 0.004,
      0.22 * s,
    );
  b.finish(knee);
  b = new Part();
  b.add(
    0x1d1517,
    profile([
      [-0.094, 0.06, 0.134, -0.058],
      [-0.072, 0.069, 0.15, -0.06],
      [-0.057, 0.067, 0.15, -0.06],
    ]),
  );
  b.add(
    boot,
    profile([
      [-0.06, 0.069, 0.147, -0.06],
      [-0.015, 0.065, 0.143, -0.06],
      [0.014, 0.059, 0.094, -0.024],
      [0.073, 0.055, 0.06],
    ]),
  );
  b.band(hide, 0.045, 0.062, 0.067, 0.026);
  b.finish(foot);
  b = new Part();
  b.oval(skin, 0, -0.23, 0, 0.062, 0.13, 0.065);
  b.add(
    suit,
    profile(
      [
        [-0.22, 0.091, 0.093],
        [-0.18, 0.095, 0.099],
        [-0.14, 0.082, 0.089],
        [-0.055, 0.094, 0.099],
        [0.023, 0.093, 0.09],
        [0.076, 0.059, 0.056],
        [0.084, 0.02, 0.03],
      ],
      0.055,
    ),
  );
  b.band(bronze, -0.207, 0.095, 0.096, 0.012);
  b.oval(hide, s * 0.027, 0.015, 0.001, 0.092, 0.065, 0.109);
  b.oval(0x98512e, s * 0.036, 0.032, 0.001, 0.088, 0.055, 0.108);
  b.oval(bronze, s * 0.055, 0.03, 0.09, 0.014, 0.014, 0.013);
  b.finish(arm);
  b = new Part();
  b.add(
    skin,
    profile([
      [-0.26, 0.036, 0.04],
      [-0.13, 0.052, 0.059],
      [-0.074, 0.059, 0.061],
      [0, 0.048, 0.054],
      [0.03, 0.04, 0.044],
    ]),
  );
  b.add(
    hide,
    profile([
      [-0.252, 0.042, 0.046],
      [-0.105, 0.062, 0.065],
      [-0.083, 0.061, 0.066],
    ]),
  );
  for (const y of [-0.1, -0.226])
    b.band(
      bronze,
      y,
      y < -0.2 ? 0.048 : 0.065,
      y < -0.2 ? 0.052 : 0.068,
      0.014,
    );
  b.oval(boot, 0, -0.292, 0, 0.046, 0.069, 0.05);
  for (let i = 0; i < 4; i++)
    b.oval(skin, 0.018 * s, -0.338, -0.032 + i * 0.021, 0.03, 0.024, 0.014);
  b.oval(skin, -0.032 * s, -0.305, -0.027, 0.021, 0.038, 0.02);
  b.finish(elbow);
  return { s, thigh, knee, foot, arm, elbow };
}
// One leg over a complete gait cycle, in degrees. Each row gives hip,
// knee, ankle compensation, shoulder and elbow flexion.
const gait = [
  [36, -39, 3, -56, 78],
  [12, -31, 19, -28, 81],
  [-17, -15, 14, 11, 90],
  [-36, -35, 19, 44, 104],
  [-19, -96, 29, 55, 100],
  [20, -128, 32, 24, 92],
  [61, -107, 21, -12, 85],
  [61, -62, -5, -49, 76],
];
function angle(phase: number, k: number) {
  const i = Math.floor(phase),
    u = phase - i;
  const a = gait[(i + 7) % 8][k],
    b = gait[i][k],
    c = gait[(i + 1) % 8][k],
    d = gait[(i + 2) % 8][k];
  return (
    (PI / 360) *
    (2 * b +
      u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a))))
  );
}
export class Runner {
  model = new T.Group();
  pelvis = joint(this.model);
  chest = joint(this.pelvis);
  head = joint(this.chest, 0, 0.575);
  limbs: ReturnType<typeof limb>[];
  ribbon = new T.PlaneGeometry(1, 1, 28, 3);
  constructor(public hero: number) {
    const skin = [0xc1875c, 0xe3a075, 0x965235, 0xd69a76][hero],
      suit = colors[hero],
      hair = [0x1f171b, 0x59251f, 0x161119, 0x23152d][hero];
    this.model.scale.setScalar(1.12);
    this.limbs = [-1, 1].map((s) =>
      limb(this.pelvis, this.chest, s, suit, skin),
    );
    let b = new Part();
    b.add(
      suit,
      profile(
        [
          [-0.118, 0.232, 0.165, 0.025],
          [-0.074, 0.218, 0.155, 0.02],
          [0.017, 0.196, 0.143],
          [0.13, 0.159, 0.112],
          [0.178, 0.174, 0.123],
          [0.21, 0.163, 0.121],
          [0.28, 0.181, 0.125],
          [0.41, 0.217, 0.151],
          [0.48, 0.238, 0.14],
          [0.525, 0.219, 0.121],
          [0.58, 0.091, 0.081],
        ],
        0.043,
      ),
    );
    b.band(bronze, -0.108, 0.237, 0.177, 0.017);
    b.band(0x6d2418, 0.121, 0.186, 0.138, 0.112);
    b.band(hide, 0.118, 0.193, 0.143, 0.065);
    for (const s of [-1, 1]) {
      b.oval(0x76371c, 0.168 * s, 0.083, 0.088, 0.064, 0.072, 0.056);
      b.oval(bronze, 0.168 * s, 0.097, 0.143, 0.012, 0.012, 0.008);
    }
    // Leather shoulder strap and buckle follow the back.
    b.add(hide, new T.BoxGeometry(0.06, 0.544, 0.026), 0, 0.33, 0.144, -0.688);
    b.add(
      bronze,
      new T.BoxGeometry(0.069, 0.065, 0.031),
      0.068,
      0.41,
      0.149,
      -0.688,
    );
    b.add(
      hide,
      new T.BoxGeometry(0.045, 0.04, 0.034),
      0.068,
      0.41,
      0.15,
      -0.688,
    );
    b.add(
      skin,
      profile([
        [0.52, 0.076, 0.072],
        [0.665, 0.064, 0.068],
      ]),
    );
    for (let i = 0; i < 4; i++)
      b.oval(
        i % 2 ? 0xf33712 : 0xad150c,
        0,
        0.533 + i * 0.025,
        0,
        0.18 - i * 0.013,
        0.054,
        0.149 - i * 0.008,
        i % 2 ? 0.15 : -0.14,
      );
    b.finish(this.chest);
    b = new Part();
    b.add(
      skin,
      profile([
        [0.032, 0.041, 0.054, -0.052],
        [0.06, 0.076, 0.094, -0.025],
        [0.136, 0.097, 0.119, -0.008],
        [0.205, 0.094, 0.103],
        [0.239, 0.048, 0.065],
      ]),
    );
    b.oval(hair, 0, 0.174, 0.023, 0.115, 0.142, 0.131);
    for (const s of [-1, 1]) {
      b.oval(skin, s * 0.098, 0.123, 0, 0.021, 0.041, 0.023);
      b.oval(ink, s * 0.045, 0.135, -0.113, 0.016, 0.006, 0.005);
      b.oval(hair, s * 0.048, 0.155, -0.11, 0.027, 0.006, 0.009, -s * 0.18);
    }
    b.oval(skin, 0, 0.114, -0.123, 0.015, 0.028, 0.016);
    for (let i = -5; i <= 5; i++)
      b.oval(
        i % 2 ? hair : 0x261a1d,
        i * 0.018,
        0.158,
        0.11 - 0.002 * i * i,
        0.026,
        0.115,
        0.044,
        0.065 * i,
        -0.25,
      );
    if (hero === 2) {
      b.add(
        0xa85e27,
        profile([
          [0.218, 0.293, 0.29],
          [0.23, 0.296, 0.294],
          [0.371, 0.041, 0.04],
        ]),
      );
      b.band(bronze, 0.224, 0.298, 0.297, 0.012);
    } else {
      for (const s of hero === 1 ? [-1, 1] : [0]) {
        b.oval(red, s * 0.095, 0.286, 0.063, 0.068, 0.035, 0.063);
        b.oval(hair, s * 0.123, 0.337, 0.081, 0.077, 0.075, 0.085);
      }
      if (hero === 3) b.oval(hair, 0, 0.16, 0.19, 0.069, 0.23, 0.069, 0, -0.32);
    }
    b.finish(this.head);
    const silk = [];
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 29; i++) {
        const tint =
          i === 25 || i === 27
            ? 0xffad36
            : j === 0 || j === 3
              ? 0xb61b09
              : 0xff3813;
        silk.push(...new T.Color(tint).toArray());
      }
    this.ribbon.setAttribute("color", new T.Float32BufferAttribute(silk, 3));
    const scarf = new T.Mesh(
      this.ribbon,
      new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide }),
    );
    scarf.frustumCulled = false;
    scarf.castShadow = true;
    this.chest.add(scarf);
  }
  pose(r: Run) {
    // Mix elapsed time and distance so the stride lengthens as speed builds.
    const clock = r.tick / 120,
      phase = ((clock * 1.25 + r.d * 0.055) % 1) * 8,
      beat = (phase * PI) / 4;
    const { reach, landing, slide } = motion(r);
    const cart = r.part.mode === "Mine cart";
    const air = Math.min(1, r.y * 3);
    const free = 1 - reach;
    const running = cart ? 0 : (1 - air) * (1 - slide) * free;
    const lean = (cart ? r.x * 0.21 : r.vx * 0.038) * free;
    // Slide feet first, with the trailing palm bracing the upper body.
    const twist = 0.28 * slide;
    const drop = cart
      ? 0.64 - 0.34 * slide
      : 0.923 - 0.048 * cos(beat * 2 - 1.4) * running - 0.734 * slide;
    const swing = 0.12 * sin(clock * 3.9) + 0.04 * sin(clock * 7.8);
    this.pelvis.position.set(
      0.027 * sin(beat) * running,
      drop - 0.15 * landing,
      0,
    );
    this.pelvis.rotation.set(
      swing * reach,
      0.15 * cos(beat) * running + twist,
      0,
    );
    const pitch = cart
      ? -0.15 - 0.63 * slide
      : -0.19 * free +
        0.91 * slide -
        0.04 * cos(2 * beat) * running -
        0.32 * landing -
        (r.stumble > 3 ? 0.23 * free : 0);
    this.chest.rotation.set(
      pitch,
      -0.34 * cos(beat) * running - 0.48 * slide,
      -lean - 0.12 * slide,
    );
    this.head.rotation.set(
      -pitch * 0.81 - 0.24 * slide - swing * reach,
      0.15 * cos(beat) * running + 0.19 * slide,
      lean * 0.45,
    );
    const flex = 0.235 + 0.07 * cos(clock * 4.3);
    for (const { s, thigh, knee, foot, arm, elbow } of this.limbs) {
      const u = (phase + (s < 0 ? 4 : 0)) % 8;
      const blend = (k: number, jump: number, hang: number, ride: number) =>
        cart
          ? ride
          : T.MathUtils.lerp(
              T.MathUtils.lerp(angle(u, k), jump, air),
              hang,
              reach,
            );
      let hip =
        blend(
          0,
          s > 0 ? 1.28 : 0.15,
          0.39 + s * 0.24 + 0.14 * sin(clock * 4 + s),
          1.43,
        ) +
        0.45 * landing;
      let leg =
        blend(
          1,
          s > 0 ? -1.24 : -1.83,
          -0.92 + s * 0.21 + 0.11 * cos(clock * 4 + s),
          -1.58,
        ) -
        0.96 * landing;
      const boot = blend(2, 0.04, -0.18, -0.05) + 0.51 * landing;
      if (slide > 0 && !cart) {
        // Blend ankle targets, then solve the knee. Interpolating the angles
        // directly would drive the boots through the floor as the hips drop.
        const a = 0.44,
          b = 0.425;
        const forward = T.MathUtils.lerp(
          a * sin(hip) + b * sin(hip + leg),
          s > 0 ? 0.52 : 0.845,
          slide,
        );
        const down = T.MathUtils.lerp(
          a * cos(hip) + b * cos(hip + leg),
          0.069,
          slide,
        );
        leg = -Math.acos(
          T.MathUtils.clamp(
            (forward * forward + down * down - a * a - b * b) / (2 * a * b),
            -1,
            1,
          ),
        );
        hip =
          Math.atan2(forward, down) -
          Math.atan2(b * sin(leg), a + b * cos(leg));
      }
      thigh.rotation.set(hip, 0, s * (0.047 + slide * 0.13));
      knee.rotation.x = leg;
      foot.rotation.x = cart
        ? boot
        : T.MathUtils.lerp(boot, 0.27 - hip - leg, slide);
      arm.rotation.set(
        T.MathUtils.lerp(
          blend(3, s > 0 ? -0.92 : 1.04, PI - flex, 0.65),
          s > 0 ? -0.04 : 0.68,
          slide,
        ),
        0,
        s * (0.22 + 0.43 * air + 0.31 * slide) * (1 - reach) -
          s * 0.106 * reach,
        "ZXY",
      );
      elbow.rotation.x = T.MathUtils.lerp(
        blend(4, 1.38, 2 * flex, 0.97),
        s > 0 ? 0.26 : 0.81,
        slide,
      );
    }
    if (reach > 0) {
      // Rotate the body about the grip. Counter the changing shoulder-to-hand
      // distance as the elbows flex so neither fist slips off the crossbar.
      const up = 0.49 + (0.31 + 0.309) * cos(flex) * cos(0.106);
      const back = (0.309 - 0.31) * sin(flex);
      const height =
        handleHeight / this.model.scale.y - up * cos(swing) + back * sin(swing);
      this.pelvis.position.y =
        T.MathUtils.lerp(drop, height, reach) - 0.15 * landing;
      this.pelvis.position.z = -(up * sin(swing) + back * cos(swing)) * reach;
    }
    const p = this.ribbon.attributes.position;
    for (let j = 0; j < 4; j++)
      for (let i = 0; i <= 28; i++) {
        const u = i / 28,
          v = j / 3 - 0.5,
          w = clock * 13 - u * 10;
        p.setXYZ(
          j * 29 + i,
          -0.07 - u * 0.59 + 0.085 * u * sin(w) + v * 0.08 * cos(w),
          0.572 -
            (0.31 - 0.76 * slide) * u +
            u * 0.102 * cos(w) +
            v * 0.142 * (1 - 0.4 * u),
          0.123 +
            u * 0.84 +
            v * 0.04 * sin(w) -
            Math.max(0, u - 0.86) * (0.5 - Math.abs(v)),
        );
      }
    p.needsUpdate = true;
    this.ribbon.computeVertexNormals();
  }
}
