export const slideDuration = 0.82;
export const heroes = ["Ren", "Sora", "Jin", "Mei"];
export const powers = ["Shield", "Magnet", "Boost", "Coin bonus"];
export const colors = [0x23607e, 0x8e2440, 0x28724d, 0x724894];
export const controls = {
  left: "ArrowLeft",
  right: "ArrowRight",
  jump: "ArrowUp",
  slide: "ArrowDown",
  west: "KeyA",
  east: "KeyD",
  power: "KeyE",
  pause: "Escape",
  restart: "KeyR",
};
export type Action = keyof typeof controls;
export const fresh = () => ({
  version: 1,
  coins: 0,
  gems: 0,
  best: 0,
  longest: 0,
  total: 0,
  runs: 0,
  hero: 0,
  owned: [0],
  levels: [0, 0, 0],
  goals: [] as number[],
  muted: false,
  music: 35,
  sfx: 65,
  quality: 1,
  tilt: 0,
  touch: true,
  hints: true,
  keys: { ...controls },
});
export type Save = ReturnType<typeof fresh>;
export function decode(raw: string) {
  const d = fresh();
  try {
    const x = JSON.parse(raw);
    if (!x || x.version > 1) return d;
    for (const k of Object.keys(d) as (keyof Save)[]) {
      const v = x[k];
      if (
        (typeof d[k] === "number" && Number.isSafeInteger(v) && v >= 0) ||
        (typeof d[k] === "boolean" && typeof v === "boolean")
      )
        Object.assign(d, { [k]: v });
    }
    for (const k of ["owned", "levels", "goals"] as const)
      if (
        Array.isArray(x[k]) &&
        x[k].every((n: number) => Number.isInteger(n) && n >= 0 && n <= 3)
      )
        d[k] = x[k];
    for (const k of ["sfx", "music", "tilt"] as const)
      d[k] = Math.min(100, d[k]);
    d.quality = Math.min(2, d.quality);
    if (d.levels.length !== 3) d.levels = [0, 0, 0];
    if (!d.owned.includes(0)) d.owned.push(0);
    if (!d.owned.includes(d.hero)) d.hero = 0;
    if (
      x.keys &&
      Object.keys(controls).every(
        (k) =>
          typeof x.keys[k] === "string" &&
          /^[a-zA-Z0-9]{1,32}$/.test(x.keys[k]),
      )
    )
      d.keys = { ...x.keys };
  } catch {}
  return d;
}
export const goals = [
  "Run 100 m",
  "Collect 25 coins in one run",
  "Travel 1,000 m in total",
  "Score 5,000 points",
];
export function bank(s: Save, r: Run) {
  if (r.banked) return;
  r.banked = true;
  s.runs++;
  s.total += Math.floor(r.d);
  s.longest = Math.max(s.longest, Math.floor(r.d));
  s.best = Math.max(s.best, r.score);
  s.coins += r.coins;
  s.gems += r.gems;
  [r.d >= 100, r.coins >= 25, s.total >= 1000, r.score >= 5000].forEach(
    (yes, i) => {
      if (yes && !s.goals.includes(i)) {
        s.goals.push(i);
        s.coins += 50;
        r.rewards++;
      }
    },
  );
}
export function buy(s: Save, i: number, hero = false) {
  if (hero && s.owned.includes(i)) {
    s.hero = i;
    return;
  }
  const cost = hero ? i * 150 : 75 * (1 + s.levels[i]);
  if (cost > s.coins || (!hero && s.levels[i] >= 3)) return;
  s.coins -= cost;
  if (hero) {
    s.owned.push(i);
    s.hero = i;
  } else s.levels[i]++;
}
export const dt = 1 / 120;
export function hash(seed: number, n: number) {
  let v = Math.imul(n + 1, 0x9e3779b1) ^ seed;
  v = Math.imul(v ^ (v >>> 16), 0x7feb352d);
  v = Math.imul(v ^ (v >>> 15), 0x846ca68b);
  return (v ^ (v >>> 16)) >>> 0;
}
export function segment(seed: number, n: number) {
  const h = hash(seed, n),
    i = n % 25;
  const mode =
    i === 6 || i === 7
      ? "Zip line"
      : i >= 16 && i <= 18
        ? "Mine cart"
        : "Running";
  const kind =
    mode === "Zip line"
      ? "clear"
      : mode === "Mine cart"
        ? i === 17
          ? "slide"
          : i === 16
            ? "left"
            : "right"
        : n === 0
          ? "clear"
          : n === 1
            ? "jump"
            : n === 2
              ? "slide"
              : n === 3
                ? "rock"
                : n === 4
                  ? "clear"
                  : ["jump", "slide", "gap", "rock", "clear"][h % 5];
  const side = h & 1 ? 1 : -1;
  return {
    mode,
    kind,
    side,
    trail:
      mode === "Zip line" || n < 3
        ? 0
        : kind === "rock"
          ? -side * 1.35
          : kind === "left"
            ? -1.35
            : kind === "right"
              ? 1.35
              : (((h >>> 4) % 3) - 1) * 1.35,
    bonus: n % 9 === 4 ? "Gem" : n % 7 === 5 ? powers[(h >>> 10) % 3] : "",
    theme: Math.floor(n / 5) % 5,
  };
}
export type Signal =
  "coin" | "jump" | "slide" | "power" | "hit" | "death" | "turn";
export class Run {
  banked = false;
  d = 0;
  x = 0;
  vx = 0;
  y = 0;
  vy = 0;
  speed = 9;
  slide = 0;
  coins = 0;
  gems = 0;
  energy = 0;
  turn = 0;
  angle = 0;
  dead = "";
  stumble = 0;
  safe = 0;
  revives = 0;
  rewards = 0;
  shield = 0;
  magnet = 0;
  boost = 0;
  buffer = 0;
  tick = 0;
  lastItem = -1;
  events: Signal[] = [];
  seed: number;
  s: Save;
  constructor(s: Save, seed = 1) {
    this.s = s;
    this.seed = seed;
  }
  get score() {
    return Math.floor(
      (this.d * 5 + this.coins * 10) * (1 + 0.1 * this.s.levels[2]),
    );
  }
  get n() {
    return Math.floor(this.d / 24);
  }
  get part() {
    return segment(this.seed, this.n);
  }
  get dir() {
    return Math.floor(this.d / 120) % 2 ? -1 : 1;
  }
  get until() {
    return 120 - (this.d % 120);
  }
  get cost() {
    return 2 ** this.revives;
  }
  get charge() {
    return 25 - 3 * this.s.levels[0];
  }
  activate(p: string) {
    const t = 6 + this.s.levels[1] * 2;
    if (p === "Shield") this.shield = t;
    if (p === "Boost") this.boost = t;
    if (p === "Magnet") this.magnet = t;
    if (p === "Coin bonus") this.coins += 25;
    this.events.push("power");
  }
  action(a: Action) {
    if (this.dead) return;
    if (a === "power" && this.energy >= this.charge) {
      this.activate(powers[this.s.hero]);
      this.energy = 0;
    }
    if ((a === "left" || a === "right") && this.until <= this.speed * 1.55)
      this.turn = a === "left" ? -1 : 1;
    if (this.part.mode === "Zip line") return;
    if (a === "jump" && this.part.mode === "Running") {
      this.buffer = 0.15;
    }
    if (a === "slide") {
      this.slide = slideDuration;
      this.vy = -14;
      this.buffer = 0;
      this.events.push("slide");
    }
  }
  hit(reason: string, minor = false) {
    if (this.dead || this.safe || this.boost) return;
    if (this.shield) {
      this.shield = 0;
      this.safe = 1;
      return;
    }
    if (minor && !this.stumble) {
      this.stumble = 4;
      this.events.push("hit");
      return;
    }
    this.dead = minor ? "The storm caught you" : reason;
    this.events.push("death");
  }
  revive() {
    if (!this.dead || this.s.gems + this.gems < this.cost) return;
    const used = Math.min(this.gems, this.cost);
    this.gems -= used;
    this.s.gems -= this.cost - used;
    this.revives++;
    this.dead = "";
    this.safe = 3;
    this.stumble = 0;
    this.x = this.vx = 0;
  }
  step(axis = 0) {
    if (this.dead) return;
    this.tick++;
    for (const k of [
      "safe",
      "slide",
      "stumble",
      "magnet",
      "shield",
      "boost",
      "buffer",
    ] as const)
      this[k] = Math.max(0, this[k] - dt);
    this.speed +=
      (Math.min(17, 9 + this.d * 0.007) *
        (this.boost ? 1.4 : this.stumble > 3 ? 0.7 : 1) -
        this.speed) *
      dt *
      4;
    const old = this.d,
      part = this.part,
      n = this.n;
    this.d += this.speed * dt;
    const zip = part.mode === "Zip line";
    if (this.buffer && this.y === 0 && !zip) {
      this.vy = 9.8;
      this.slide = this.buffer = 0;
      this.events.push("jump");
    }
    this.vy -= 22 * dt;
    this.y = Math.max(0, this.y + this.vy * dt);
    if (zip) this.y = 0;
    if (!this.y) this.vy = 0;
    this.vx += ((zip ? 0 : axis * 6) - this.vx) * dt * 15;
    this.x = zip
      ? this.x * 0.94
      : Math.max(-2.15, Math.min(2.15, this.x + this.vx * dt));
    const p = this.d - n * 24;
    if (old - n * 24 < 12 && p >= 12) {
      const k = part.kind;
      if (k === "jump" && this.y < 0.65) this.hit("Jump over the barrier");
      if (k === "gap" && this.y < 0.5) this.hit("Jump across the gap");
      if (k === "slide" && (!this.slide || this.y > 0.32))
        this.hit("Slide under the gate");
      if (k === "rock" && this.x * part.side > -0.25 && this.y < 1.25)
        this.hit("Dodge the boulder", true);
      if ((k === "left" && this.x > -0.55) || (k === "right" && this.x < 0.55))
        this.hit("Lean toward the open rail");
    }
    if (part.theme === 2 && Math.abs(this.x) > 2.05 && !this.y)
      this.hit("You fell from the cliff");
    const j = Math.round((p - 3) / 2),
      id = n * 12 + j;
    if (
      j >= 0 &&
      j <= 9 &&
      id > this.lastItem &&
      Math.abs(p - 3 - 2 * j) < 0.55 &&
      (Math.abs(this.x - part.trail) < 0.78 || this.magnet || this.boost)
    ) {
      this.lastItem = id;
      if (j === 3 && part.bonus) {
        if (part.bonus === "Gem") {
          this.gems++;
          this.events.push("power");
        } else this.activate(part.bonus);
      } else {
        this.coins++;
        this.energy = Math.min(this.charge, this.energy + 1);
        this.events.push("coin");
      }
    }
    if (Math.floor(this.d / 120) !== Math.floor(old / 120)) {
      if (this.turn !== -this.dir) this.hit("Missed the turn");
      this.turn = 0;
      this.events.push("turn");
    }
    this.angle +=
      (((Math.floor(this.d / 120) % 2) * Math.PI) / 2 - this.angle) * dt * 9;
  }
}
