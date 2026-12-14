import { motion, handleHeight, cableHeight } from "./motion";
import { surfaces } from "./surfaces";
import * as T from "three";
import { Runner } from "./runner";
import { Run, segment, hash } from "./game";
const { sin, cos, PI } = Math;
export class View {
  runners: Runner[] = [];
  renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  scene = new T.Scene();
  camera = new T.PerspectiveCamera(61, 1, 0.1, 160);
  batches = surfaces();
  obj = new T.Object3D();
  tint = new T.Color();
  yaw = 0;
  cx = 0;
  cz = 0;
  cy = 0;
  sun = new T.DirectionalLight(0xffdeab, 3.35);
  constructor() {
    const sun = this.sun;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = T.PCFShadowMap;
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, {
      left: -9,
      right: 9,
      top: 10,
      bottom: -10,
      near: 0.5,
      far: 54,
    });
    sun.shadow.normalBias = 0.022;
    sun.shadow.bias = -0.00045;
    this.scene.add(sun.target);
    this.scene.add(sun, new T.HemisphereLight(0xfff4ec, 0xaa95a9, 1.61));
    this.scene.fog = new T.FogExp2(0xffe3c4, 0.018);
    for (const b of this.batches) {
      this.scene.add(b);
    }
    document.body.prepend(this.renderer.domElement);
  }
  resize(level: number) {
    this.renderer.shadowMap.enabled = level > 0;
    this.renderer.setPixelRatio(
      Math.min(devicePixelRatio, [0.75, 1.3, 2][level] || 1),
    );
    this.renderer.setSize(innerWidth, innerHeight);
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
  }
  put(
    i: number,
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    l: number,
    pitch = 0,
    roll = 0,
    spin = 0,
  ) {
    const b = this.batches[i],
      o = this.obj,
      a = this.yaw;
    o.position.set(
      this.cx + cos(a) * x + sin(a) * z,
      this.cy + y,
      this.cz + sin(a) * x - cos(a) * z,
    );
    o.rotation.set(pitch, -a + spin, roll, "YXZ");
    o.scale.set(w, h, l);
    o.updateMatrix();
    b.setMatrixAt(b.count, o.matrix);
    b.setColorAt(b.count++, this.tint.setHex(c));
  }
  anchor(d: number) {
    const j = Math.floor(d / 120),
      p = d % 120,
      k = j % 2;
    this.yaw = (k * PI) / 2;
    this.cx = Math.floor(j / 2) * 120 + p * k;
    this.cz = -Math.ceil(j / 2) * 120 - p * (1 - k);
    const curve = (2 * PI * p) / 120;
    const offset = 2.3 * (1 - cos(curve));
    this.cx += offset * (1 - k);
    this.cz += offset * k;
    this.yaw += Math.atan(0.12 * sin(curve));
    this.cy = 1.35 * sin(d / 19);
  }
  draw(r: Run) {
    const f = this.put.bind(this),
      t = r.tick / 120,
      d = r.d;
    this.batches.forEach((b) => (b.count = 0));
    this.anchor(d);
    const { reach, landing, slide, route } = motion(r);
    const offsetX = r.x * (1 - reach),
      lift = r.y * (1 - reach);
    const a = r.angle + Math.atan(0.12 * sin((2 * PI * d) / 120)),
      dist = 4.85 + Math.min(1, r.boost) * 1.4 + Math.max(0, 2 - t);
    const x = this.cx + offsetX * 0.48 * cos(a),
      z = this.cz + offsetX * 0.48 * sin(a);
    this.sun.target.position.set(x + sin(a) * 4, this.cy, z - cos(a) * 4);
    this.sun.position.set(
      this.sun.target.position.x + 12,
      this.cy + 18,
      this.sun.target.position.z - 10,
    );
    const side =
      1.7 *
      T.MathUtils.smoothstep(route, 138, 146) *
      (1 - T.MathUtils.smoothstep(route, 190, 198));
    const dip = 0.4 * slide + 0.12 * landing;
    this.camera.position.set(
      x - sin(a) * dist + side * cos(a),
      this.cy + 2.67 + lift * 0.24 - dip,
      z + cos(a) * dist + side * sin(a),
    );
    this.camera.lookAt(
      x + sin(a) * 7,
      this.cy + 1.26 + lift * 0.2 - dip * 0.56 + reach * 0.19,
      z - cos(a) * 7,
    );
    for (
      let n = Math.max(0, r.n - 1);
      n <= r.n + (r.s.quality === 0 ? 2 : 4);
      n++
    ) {
      const part = segment(r.seed, n),
        { kind, theme, mode, trail } = part,
        cart = mode === "Mine cart",
        wood = theme === 1;
      const base = n * 24;
      const far = base > d + 29;
      for (let j = 0; j < 24; j++) {
        if (base + j < d - 10 || base + j > d + (r.s.quality === 0 ? 40 : 73))
          continue;
        this.anchor(base + j + 0.5);
        if (mode === "Zip line") {
          f(
            4,
            0x382722,
            0,
            cableHeight,
            0,
            0.05,
            1.026,
            0.05,
            PI / 2 + 0.071 * cos((base + j + 0.5) / 19),
          );
          continue;
        }
        if (kind === "gap" && (j === 11 || j === 12)) continue;
        const pitch = 0.071 * cos((base + j + 0.5) / 19);
        f(0, wood ? 0x462b23 : 0x514841, 0, -0.36, 0, 5, 0.47, 1.035, pitch);
        if (wood) {
          for (const k of [-1, 1])
            f(
              7,
              k > 0 ? 0xfad8ad : 0xdac7ba,
              0,
              -0.1,
              k * 0.25,
              4.88,
              0.2,
              0.483,
              pitch,
            );
        } else {
          const tiles = far ? 1 : j % 2 === 0 ? 3 : 4;
          for (let k = 0; k < tiles; k++) {
            const color = [0xede2d3, 0xe6dfdb, 0xeee1cc, 0xd4cdcb][
              hash(n, j * 7 + k) % 4
            ];
            const short = tiles === 4 && (k === 0 || k === 3);
            const x =
              (k - (tiles - 1) / 2) * 1.57 -
              (short ? (k === 0 ? -1 : 1) * 0.39 : 0);
            f(
              16,
              color,
              x,
              -0.103,
              0,
              far ? 4.71 : short ? 0.775 : 1.559,
              0.206,
              0.993,
              pitch,
              0,
              ((k + j) % 2) * PI,
            );
          }
        }
        for (const s of [-1, 1]) {
          if (cart) {
            const fork = 1.26 * Math.sin((PI * (j + 0.5)) / 24) ** 2;
            for (const branch of [-1, 1]) {
              if (
                Math.abs(j - 11.5) < 2 &&
                ((kind === "left" && branch === 1) ||
                  (kind === "right" && branch === -1))
              )
                continue;
              f(
                0,
                0x263041,
                s * 0.62 + branch * fork,
                0.1,
                0,
                0.13,
                0.19,
                1.08,
                0,
                0,
                -branch * 0.165 * sin((PI * (j + 0.5)) / 12),
              );
            }
            if (j % 2 === 0) f(7, 0xa48568, 0, 0.025, 0, 4.2, 0.1, 0.3);
            if (j % 6 === 0) {
              f(7, 0x88634c, s * 2.4, 2.3, 0, 0.42, 4.6, 0.42);
              f(7, 0x997657, s * 1.25, 4.54, 0, 2.6, 0.5, 0.53);
              f(10, 0xffb72b, s * 2, 3.35, 0, 0.4, 0.78, 0.4);
              f(1, 0xd9bda3, s * 2, 8, 0, 11, 7.3, 12);
            }
          }
          if (
            theme !== 2 &&
            !(n % 5 === 0 && j < 3) &&
            !(n % 5 === 4 && j >= 21)
          ) {
            const edge = s * 2.46;
            f(
              wood ? 7 : 16,
              wood ? 0xbb8868 : 0xafa290,
              edge,
              0.05,
              0,
              0.34,
              0.34,
              1,
              pitch,
            );
            if (j % 4 === 0) {
              f(wood ? 8 : 16, 0xbba492, edge, 0.55, 0, 0.315, 1.08, 0.315);
              if (!far)
                for (const y of [0.24, 1.04])
                  f(6, 0xbea68a, edge, y, 0, 0.415, 0.139, 0.415);
              f(4, 0x47342a, edge, 1.147, 0, 0.29, 0.076, 0.29);
              if (!far) f(14, 0xc59548, edge, 1.27, 0, 0.213, 0.28, 0.213);
            }
            for (const y of [0.42, 0.82])
              f(
                wood ? 8 : 7,
                wood ? 0xf4d9a9 : 0x987660,
                edge,
                y,
                0,
                0.145,
                0.125,
                1.025,
                pitch,
              );
          }
        }
      }
      if (n % 5 === 0 && n > 0) {
        this.anchor(base);
        f(6, 0xd6bda5, 0, -0.24, 0, 5.05, 0.42, 5.05);
      }
      if (base + 24 < d - 8 || base > d + 70) continue;
      this.anchor(base + 12);
      for (const s of [-1, 1]) {
        const h = hash(r.seed + n, s + 3);
        if ((theme === 2 && s < 0 && base < d + 30) || cart)
          f(1, 0xd7bba7, s * 10, -2, 0, 14, 14, 32);
        if (mode === "Running" && !wood) {
          for (let j = 0; j < (theme === 4 ? 5 : 2); j++) {
            const b = s * (4.1 + (j % 2)),
              q = j * 4 - 8 + (h % 3);

            const H = 4.3 + ((h + j * 19) % 37) / 11;
            f(1, 0xbcc3b1, b + s * 0.7, -5, q, 5.3, 11, 6.8);
            f(2, 0x3a271c, b, H * 0.38, q, 0.49, H * 0.9, 0.5, 0.07, s * 0.035);
            const tint =
              (j + n + (s === 1 ? 1 : 0)) % 3 === 1 ? 0xff5416 : 0x60934d;
            for (let k = 0; k < 8; k += far ? 2 : 1) {
              const ang = k * 2.4 + h,
                dx = cos(ang) * (1.5 - k * 0.12),
                dz = sin(ang) * 1.4,
                y = H * (0.51 + 0.069 * k);
              f(
                2,
                0x402a1e,
                b + dx / 2,
                y - 0.56,
                q + dz / 2,
                0.152,
                Math.hypot(dx, dz, 1.4),
                0.152,
                -Math.atan2(Math.hypot(dx, dz), 1.25),
                0,
                -Math.atan2(dx, dz),
              );
              for (let l = 0; l < 2; l++)
                f(
                  9,
                  tint,
                  b + dx,
                  y,
                  q + dz,
                  3.4 - k * 0.14,
                  1.8,
                  1,
                  -0.24 + l * 0.53,
                  0,
                  l * 1.45 + k * 0.51,
                );
            }
            for (let l = 0; l < 3; l++)
              f(9, 0x719a34, b, 0.3, q, 2.83, 1.79, 1, -0.3, 0, l);
          }
        }
        if (mode !== "Zip line" && theme !== 2) {
          const X = s * 2.46;
          f(8, 0xc6865b, X, 1.96, -8, 0.18, 3.95, 0.18);
          f(7, 0x965337, X - s * 0.29, 3.91, -8, 1.18, 0.16, 0.18);
          f(7, 0xa1834e, X - s * 0.24, 3.56, -8, 0.13, 0.81, 0.13, 0, 0.64 * s);
          const L = X - s * 0.66;
          f(4, 0x432316, L, 3.65, -8, 0.033, 0.47, 0.033);
          f(10, 0xff7c1a, L, 3.09, -8, 0.62, 0.86, 0.62);
          for (const k of [-1, 1]) {
            f(4, 0x3b241c, L, 3.09 + k * 0.399, -8, 0.352, 0.102, 0.352);
            f(4, 0xffb53d, L, 3.09 + k * 0.34, -8, 0.39, 0.035, 0.39);
          }
          if (!far)
            for (let k = -3; k <= 3; k++) {
              const w = 0.623 * Math.sqrt(1 - (k * 0.203) ** 2);
              f(4, 0xad3618, L, 3.09 + k * 0.087, -8, w, 0.012, w);
            }
          f(4, 0xf2a941, L, 2.56, -8, 0.046, 0.24, 0.046);
          f(2, 0xc2230c, L, 2.38, -8, 0.094, 0.28, 0.094);
        }
      }
      if (kind === "jump" || (kind === "slide" && d < base + 13.1)) {
        const y = kind === "jump" ? 0.48 : 2.03;

        for (const k of [-1, 1]) {
          f(8, 0xffe6c9, 0, y + 0.195 * k, 0, 5, 0.38, 0.5);
          f(7, 0x6d4834, 0, y + 0.434 * k, 0, 5, 0.099, 0.61);
          f(0, 0xe3a444, 0, y + 0.37 * k, -0.27, 4.9, 0.033, 0.04);
          f(7, 0x8d5f43, 2.23 * k, y * 0.55, 0, 0.32, y + 1, 0.77);
          f(8, 0xd3b0a1, 2.23 * k, y + 0.55, 0, 0.46, 0.13, 0.88);
        }
        for (let i = -2; i <= 2; i++) {
          f(0, 0x4d3228, i, y, -0.274, 0.1, 0.83, 0.069);
          for (const k of [-1, 1])
            f(
              11,
              0xffcc5f,
              i,
              y + 0.27 * k,
              -0.321,
              0.084,
              0.047,
              0.084,
              PI / 2,
            );
        }
        for (const i of [-1.5, -0.5, 0.5, 1.5])
          for (const k of [-1, 1]) {
            const up = kind === "jump" ? 1 : -1;
            f(
              15,
              0xffdc69,
              i + 0.143 * k,
              y,
              -0.3,
              0.389,
              0.104,
              0.061,
              0,
              -0.72 * k * up,
            );
          }
      }
      if (kind === "rock") {
        f(1, 0xc8af90, 1.36 * part.side, 0.65, 0, 3.17, 2.39, 2.4);
        f(1, 0x9e9678, 0.61 * part.side, 0.26, -0.62, 1.12, 0.95, 1.22);
      }
      if (kind === "left" || kind === "right") {
        const X = kind === "left" ? 1.23 : -1.23;
        for (let k = 0; k < 5; k++)
          f(7, 0xd5b89b, X, k * 0.397 + 0.2, 0, 2.44, 0.38, 1);
        for (const k of [-1, 1])
          f(8, 0xffdc96, X, 1, -0.6, 0.245, 2.84, 0.16, 0, k * 0.86);
      }
      for (let j = 0; j < 10; j++) {
        if (n * 12 + j <= r.lastItem) continue;
        const pos = base + 3 + j * 2;
        if (pos < d + 0.1 || pos > d + 47) continue;
        this.anchor(pos);
        const y =
          1 +
          0.08 * sin(j + t * 5) +
          (kind === "jump" || kind === "gap"
            ? Math.max(0, 1.6 - Math.abs(12 - j * 2 - 3) * 0.39)
            : 0);
        const bx = r.magnet
          ? trail + (r.x - trail) * Math.max(0, 1 - (pos - d) / 6)
          : trail;

        const spin = sin(t * 3 + j * 0.29) * 0.89;
        if (part.bonus && j === 3) {
          f(
            13,
            part.bonus === "Gem" ? 0x00ffb3 : 0xa783ff,
            bx,
            y,
            0,
            0.87,
            1.09,
            0.87,
            0,
            0,
            t * 2,
          );
          f(12, 0xffb927, bx, y, 0, 1, 1.43, 1, 0, 0, t * 2);
        } else {
          f(11, 0xffac16, bx, y, 0, 0.51, 0.072, 0.51, PI / 2, 0, spin);
          if (pos > d + 22) continue;
          for (const k of [1]) {
            f(
              12,
              0xffed72,
              bx + k * 0.039 * sin(spin),
              y,
              -k * 0.039 * cos(spin),
              0.53,
              0.53,
              0.53,
              0,
              0,
              spin,
            );
          }
          f(15, 0xffed72, bx, y, 0, 0.183, 0.183, 0.106, 0, PI / 4, spin);
        }
      }
    }
    // Anchor the cable to a timber frame at each lip of the ravine.
    for (const end of [144, 192]) {
      if (route < end - 62 || route > end + 7) continue;
      this.anchor(d + end - route);
      for (const s of [-1, 1]) {
        f(8, 0xe3b69c, 2.31 * s, 1.84, 0, 0.31, 3.8, 0.31);
        f(7, 0x987653, 1.89 * s, 3.01, 0, 0.19, 1.44, 0.23, 0, s * 0.77);
        for (const y of [0.23, 3.63])
          f(4, 0xc89242, 2.31 * s, y, 0, 0.49, 0.17, 0.49);
      }
      f(7, 0x815238, 0, 3.49, 0, 5.64, 0.31, 0.46);
      f(0, 0x432820, 0, 3.24, 0, 0.146, 0.36, 0.15);
    }
    // Park the trolley at the entry until the runner grabs it, then leave
    // it at the landing platform on release.
    if (route >= 118 && route < 202) {
      this.anchor(d + T.MathUtils.clamp(route, 144, 192) - route);
      f(4, 0x432e22, 0, cableHeight, 0, 0.25, 0.13, 0.25, 0, PI / 2);
      for (const s of [-1, 1]) {
        f(4, 0xd19044, s * 0.084, cableHeight, 0, 0.18, 0.048, 0.18, 0, PI / 2);
        f(
          0,
          0x5e3820,
          s * 0.081,
          (cableHeight + handleHeight) / 2,
          0,
          0.05,
          0.38,
          0.068,
        );
        f(
          4,
          0x442419,
          s * 0.313,
          handleHeight,
          0,
          0.084,
          0.278,
          0.084,
          0,
          PI / 2,
        );
        f(
          4,
          0xfac061,
          s * 0.461,
          handleHeight,
          0,
          0.108,
          0.027,
          0.108,
          0,
          PI / 2,
        );
      }
      f(4, 0xb57c3c, 0, handleHeight, 0, 0.055, 1, 0.055, 0, PI / 2);
    }
    this.anchor(d);
    this.yaw = a;
    const offset =
      r.part.mode === "Mine cart"
        ? Math.sign(r.x) *
          Math.min(Math.abs(r.x) * 2, 1) *
          1.26 *
          sin((PI * (d % 24)) / 24) ** 2
        : offsetX;
    this.cx += cos(a) * offset;
    this.cz += sin(a) * offset;
    const zip = r.part.mode === "Zip line",
      cart = r.part.mode === "Mine cart";
    if (!zip) f(5, 0x100719, 0, 0.041, 0, 0.84, 0.03, 0.57 + 0.94 * slide);
    if (cart) {
      for (const s of [-1, 1])
        for (const z of [-0.6, 0.6]) {
          f(4, 0x191729, s * 0.78, 0.3, z, 0.52, 0.19, 0.52, 0, PI / 2);
          f(0, 0xc69154, s * 0.89, 0.3, z, 0.08, 0.1, 0.39, d * 3);
        }

      f(0, 0x292631, 0, 0.354, 0, 1.69, 0.13, 1.49);
      for (const s of [-1, 1]) {
        for (let j = 0; j < 3; j++) {
          f(7, 0xc79369, 0, 0.482 + j * 0.189, 0.699 * s, 1.55, 0.18, 0.088);
          f(7, 0xb09479, 0.76 * s, 0.482 + j * 0.189, 0, 0.084, 0.18, 1.35);
        }
        for (const h of [0.385, 0.968]) {
          f(0, 0x3a3840, 0, h, s * 0.71, 1.736, 0.122, 0.134);
          f(0, 0x3a3840, s * 0.81, h, 0, 0.122, 0.122, 1.36);
        }
        for (const k of [-1, 1]) {
          f(0, 0x46434c, s * 0.69, 0.68, k * 0.735, 0.13, 0.65, 0.096);
          for (const h of [0.478, 0.872])
            f(11, 0xe8b564, s * 0.69, h, k * 0.79, 0.068, 0.035, 0.068, PI / 2);
        }
      }
      f(15, 0xc68e54, 0, 0.68, -0.76, 0.322, 0.322, 0.055, 0, PI / 4);
      f(0, 0x623420, 0, 0.68, -0.793, 0.213, 0.213, 0.035, 0, PI / 4);
    }
    let runner = this.runners[r.s.hero];
    if (!runner) {
      runner = this.runners[r.s.hero] = new Runner(r.s.hero);
      this.scene.add(runner.model);
    }
    this.runners.forEach((p) => (p.model.visible = p === runner));
    runner.model.position.set(this.cx, this.cy + lift, this.cz);
    runner.model.rotation.y = -a;
    runner.pose(r);
    if (r.shield || r.boost || r.safe || r.magnet)
      f(
        5,
        r.boost ? 0xff7f21 : r.magnet ? 0xdd47ff : 0x39efff,
        0,
        1,
        0,
        2.6,
        2.8,
        2.6,
      );
    if ((t < 2 || r.stumble || r.dead) && !zip) {
      // A swept pair of feather fans frames the storm spirit.
      const b = r.dead ? -1 : -1.52 - 0.65 * (t < 2 ? t : 4 - r.stumble);
      const x = -1.46 + 0.12 * sin(t * 5),
        y = 1.08 + 0.16 * sin(t * 9);
      f(14, 0x201827, x, y, b, 0.85, 0.84, 1.18);
      f(14, 0x221b2a, x, y + 0.21, b + 0.34, 0.737, 0.655, 0.76);
      for (const s of [-1, 1]) {
        f(
          3,
          0x2b1d31,
          x + s * 0.235,
          y + 0.601,
          b + 0.34,
          0.257,
          0.51,
          0.281,
          0,
          -s * 0.43,
        );
        f(
          14,
          0xa17747,
          x + s * 0.184,
          y + 0.256,
          b + 0.03,
          0.347,
          0.082,
          0.102,
          0,
          -s * 0.28,
        );
        f(
          10,
          0xff4609,
          x + s * 0.153,
          y + 0.184,
          b + 0.01,
          0.143,
          0.081,
          0.052,
          0,
          s * 0.2,
        );
        for (let j = 0; j < 9; j++) {
          const angle = 1.24 + 0.37 * sin(9 * t) + j * 0.064;
          const len = 1.32 - j * 0.082;
          f(
            14,
            j % 2 ? 0x352543 : 0x272039,
            x + s * (0.22 + 0.51 * len * sin(angle)),
            y + 0.48 * len * cos(angle),
            b + 0.23 - j * 0.088,
            0.148,
            len,
            0.237,
            -0.19,
            -s * angle,
          );
        }
      }
      for (let i = -2; i <= 2; i++)
        f(
          14,
          0x281d2b,
          x + i * 0.09,
          y - 0.21,
          b - 0.63,
          0.125,
          0.119,
          1 - i * i * 0.055,
          -0.32,
          0,
          i * 0.12,
        );
    }
    for (const b of this.batches) {
      b.instanceMatrix.needsUpdate = true;
      if (b.instanceColor) b.instanceColor.needsUpdate = true;
    }
    this.renderer.render(this.scene, this.camera);
  }
}
