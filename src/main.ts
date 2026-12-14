import { record, replay, type Tape } from "./replay";
import "@fontsource/cinzel/latin-900.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "./style.css";
import {
  Settings,
  Volume2,
  VolumeX,
  Trophy,
  ChevronsUp,
  Footprints,
  ChartNoAxesColumn,
  CircleHelp,
  X,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Flame,
  Check,
  createElement,
  type IconNode,
} from "lucide";
import {
  Run,
  bank,
  buy,
  decode,
  fresh,
  dt,
  goals,
  controls,
  heroes,
  colors,
  powers,
  type Action,
} from "./game";
import { unlock, music, sound } from "./audio";
import { View } from "./view";
const ui = document.querySelector("main")!;
const key = "emberfall-v1";
let s = fresh();
try {
  s = decode(localStorage.getItem(key) || "");
} catch {}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(s));
  } catch {
    document.title = "Emberfall • Storage unavailable";
  }
}
let view: View | undefined,
  r = new Run(s),
  screen = "",
  back = "Home",
  binding = "",
  tilt = 0,
  neutral: number | undefined,
  elapsed = 0,
  last = 0;
let tape: Tape | undefined,
  recordedAxis = 0;
if (import.meta.env.DEV) {
  Object.assign(window, {
    ember: {
      get run() {
        return r;
      },
      get tape() {
        return tape;
      },
      replay,
      get stats() {
        return view?.renderer.info.render;
      },
      seek(d: number) {
        if (!view) return;
        r.d = d;
        r.dead = "";
        r.angle = ((Math.floor(d / 120) % 2) * Math.PI) / 2;
        r.lastItem = -1;
        view.draw(r);
        show("Paused");
      },
    },
  });
}
const held = new Set<string>();
const icon = (i: IconNode) => createElement(i).outerHTML;
const coin = '<i class="coin"></i>',
  gem = '<i class="gem"></i>';
const btn = (id: string, label: string, cls = "") =>
  `<button data-id="${id}" class="${cls}">${label}</button>`;
const round = (id: string, i: IconNode, label = id) =>
  `<button class="circle" aria-label="${label}" title="${label}" data-id="${id}">${icon(i)}</button>`;
const wallet = () =>
  `<div class="wallet"><span>${coin}${s.coins.toLocaleString()}</span><span>${gem}${s.gems}</span></div>`;
const mute = () =>
  round(
    "Sound",
    s.muted ? VolumeX : Volume2,
    s.muted ? "Enable sound" : "Mute sound",
  );
const crest = `<svg class="crest" viewBox="0 0 220 60" fill="currentColor"><path d="M4 45l78-2 14 6-17-3zM216 45l-78-2-14 6 17-3zM58 39l27-1 10 7-12-4zM162 39l-27-1-10 7 12-4zM110 1c4 15-16 20-9 35 2-9 10-10 12-20 14 12 2 17 10 21 3-5 4-8 3-12 11 19-7 26-12 28 7-9-2-12-2-20-3 6-13 11-5 20-15-6-22-15-14-29-1 7 1 9 3 10C92 19 106 17 110 1Z"/><path d="M110 46l4 9-4 5-4-5z"/></svg>`;
function home() {
  return `<div class="top">${wallet()}<div>${mute()}${round("Settings", Settings)}</div></div>
 <section class="title">${crest}<h1>Emberfall</h1><div class="subtitle">Sky Runner</div>
 ${btn("Play", icon(Play) + " Play", "play")}
 <nav>${[
   ["Runners", Footprints],
   ["Upgrades", ChevronsUp],
   ["Objectives", Trophy],
 ]
   .map(([label, i]) =>
     btn(String(label), "<span>" + icon(i as IconNode) + "</span>" + label),
   )
   .join("")}</nav></section>
 <footer>${btn("How to play", icon(CircleHelp) + "How to play")}${btn("Statistics", icon(ChartNoAxesColumn) + "Stats")}</footer>`;
}
const row = (a: string, b: string | number) =>
  `<div class="row"><span>${a}</span><strong>${b}</strong></div>`;
const actionNames = {
  left: "Turn left",
  right: "Turn right",
  west: "Move left",
  east: "Move right",
  slide: "Slide",
  jump: "Jump",
  pause: "Pause",
  restart: "Restart",
  power: "Use power",
};
const keys = Object.keys(controls) as Action[];
function panel(id: string) {
  switch (id) {
    case "Paused":
      return (
        btn("Resume", "Resume", "primary") +
        btn("Settings", "Settings") +
        btn("End", "End run")
      );
    case "Runners":
      return heroes
        .map((h, i) =>
          row(
            `<b style="color:#${colors[i].toString(16)}">◆</b> ${h}<small>${powers[i]}</small>`,
            btn(
              "hero" + i,
              s.hero === i
                ? "Selected"
                : s.owned.includes(i)
                  ? "Select"
                  : coin + i * 150,
              s.hero === i ? "active" : "",
            ),
          ),
        )
        .join("");
    case "Upgrades":
      return ["Energy • 3 fewer coins", "Duration • +2 seconds", "Score • +10%"]
        .map((v, i) =>
          row(
            v + "<small>Level " + s.levels[i] + " / 3</small>",
            s.levels[i] === 3
              ? "Max"
              : btn("level" + i, coin + 75 * (1 + s.levels[i])),
          ),
        )
        .join("");
    case "Objectives":
      return goals
        .map((g, i) =>
          row(g, s.goals.includes(i) ? icon(Check) : "+50 " + coin),
        )
        .join("");
    case "Statistics":
      return (
        row("Best score", s.best) +
        row("Longest run", s.longest + " m") +
        row("Total distance", s.total + " m") +
        row("Runs", s.runs)
      );
    case "How to play":
      return (
        "<p>Outrun the storm. Follow the gold and turn at the arrows.</p>" +
        row("Jump / slide", "Swipe up / down") +
        row("Turn", "Swipe left / right") +
        row("Steer / lean", "Hold side buttons") +
        row("Charged power", "Tap flame") +
        "<h3>Keyboard</h3>" +
        keys.map((k) => row(actionNames[k], s.keys[k])).join("")
      );
    case "Settings":
      return (
        row("Sound", mute()) +
        (["music", "sfx", "tilt"] as const)
          .map((k) =>
            row(
              k === "music"
                ? "Music"
                : k === "sfx"
                  ? "Effects"
                  : "Tilt sensitivity",
              `<input aria-label="${k}" type="range" data-key="${k}" value="${s[k]}">`,
            ),
          )
          .join("") +
        btn("Tilt", "Enable & calibrate tilt") +
        row("Steering buttons", btn("touch", s.touch ? "On" : "Off")) +
        row("Run tips", btn("hints", s.hints ? "On" : "Off")) +
        row("Graphics", btn("quality", ["Low", "Medium", "High"][s.quality])) +
        btn("Keyboard", "Keyboard controls") +
        btn("Reset", "Reset progress")
      );
    case "Keyboard":
      return (
        keys
          .map((k) =>
            row(
              actionNames[k],
              btn("key" + k, binding === k ? "Press a key" : s.keys[k]),
            ),
          )
          .join("") + btn("defaults", "Restore defaults")
      );
    case "Revive":
      return (
        "<p>" +
        r.dead +
        "</p>" +
        btn("Continue", "Revive " + gem + r.cost, "primary") +
        btn("End", "Finish run")
      );
    case "Results":
      return (
        "<p>" +
        r.dead +
        "</p>" +
        row("Score", r.score) +
        row("Distance", Math.floor(r.d) + " m") +
        row("Collected", coin + r.coins + "　" + gem + r.gems) +
        row("Best", s.best) +
        (r.rewards ? row("Objectives", coin + 50 * r.rewards) : "") +
        btn("Play", "Run again", "primary") +
        btn("Home", "Main menu")
      );
    default:
      return "<p>WebGL 2 is unavailable. Enable hardware acceleration to play.</p>";
  }
}
function show(id: string) {
  screen = id;
  music(s, id === "Run", r.tick === 0);
  binding = "";
  held.clear();
  touches.clear();
  elapsed = 0;
  document.body.className =
    ["Run", "Paused", "Revive", "Results"].includes(id) ||
    (back === "Paused" && id !== "Home")
      ? "world"
      : "";
  if (id === "Home") {
    back = "Home";
    ui.innerHTML = home();
    return;
  }
  if (id === "Run") {
    ui.innerHTML = `<div class="top"><div id="score"></div>${round("Paused", Pause, "Pause")}</div><div id="hint"></div><div class="bottom">${s.touch ? round("west", ChevronLeft, "Move left") : ""}<button data-id="power" id="energy"></button>${s.touch ? round("east", ChevronRight, "Move right") : ""}</div>`;
    last = performance.now();
    hud();
    return;
  }
  ui.innerHTML = `<div class="shade"><article>${round("close", X, "Close")}<h2>${id}</h2>${["Runners", "Upgrades", "Objectives", "Statistics"].includes(id) ? wallet() : ""}${panel(id)}<output></output></article></div>`;
}
function hud() {
  ui.dataset.pose = r.y > 0.03 ? "jump" : r.slide ? "slide" : r.part.mode;
  ui.dataset.side = r.x < -0.4 ? "left" : r.x > 0.4 ? "right" : "center";
  const p = r.part,
    until = 12 - (r.d % 24);
  let hint = p.mode === "Running" ? "" : p.mode;
  if (
    s.hints &&
    until > 0 &&
    until < r.speed * (["jump", "gap", "slide"].includes(p.kind) ? 0.79 : 1.4)
  )
    hint =
      (
        {
          jump: "↑  Jump",
          gap: "↑  Jump",
          rock: p.side === 1 ? "Move left" : "Move right",
          slide: "↓  Slide",
          left: "Lean left",
          right: "Lean right",
        } as Record<string, string>
      )[p.kind] || hint;
  if (r.until <= r.speed * 1.55)
    hint =
      r.turn === r.dir ? "✓" : r.dir === 1 ? "Turn right  →" : "←  Turn left";
  else if (r.stumble > 2) hint = "Storm closing in!";
  else if (!hint && s.hints && r.d < 17) hint = "Follow the coins";
  else if (!hint && s.hints && r.energy === r.charge && r.d < 81)
    hint = "Tap flame or press " + s.keys.power.replace("Key", "");
  const set = (q: string, v: string) => {
    const el = document.querySelector<HTMLElement>(q)!;
    if (el.dataset.value !== v) {
      el.dataset.value = v;
      el.innerHTML = v;
    }
  };
  set("#hint", hint);
  set(
    "#score",
    `<strong>${r.score}</strong>　${Math.floor(r.d)} m<br>${coin}${r.coins}　${gem}${r.gems}`,
  );
  const active = r.boost
    ? "Boost"
    : r.magnet
      ? "Magnet"
      : r.shield
        ? "Shield"
        : r.safe
          ? "Safe"
          : "";
  set(
    "#energy",
    icon(Flame) +
      (active
        ? active + " " + Math.ceil(r.boost || r.magnet || r.shield || r.safe)
        : r.energy === r.charge
          ? "Activate"
          : powers[s.hero]) +
      `<progress max="${r.charge}" value="${r.energy}"></progress>`,
  );
}
function end() {
  bank(s, r);
  save();
  show("Results");
}
function input(k: Action) {
  if (screen === "Run") {
    if (k === "pause") show("Paused");
    else {
      tape?.frames.push([r.tick, k]);
      r.action(k);
    }
  } else if (k === "pause" && screen !== "Home") click("close");
  else if (k === "restart" && screen === "Results") click("Play");
}
async function click(id: string) {
  if (id === "close" && screen === "Revive") return end();
  if (id === "close")
    return show(
      screen === "Keyboard"
        ? "Settings"
        : screen === "Paused"
          ? "Run"
          : screen === "Results"
            ? "Home"
            : back,
    );
  if (id === "Play") {
    try {
      view ??= new View();
      view.resize(s.quality);
    } catch {
      return show("Graphics unavailable");
    }
    r = new Run(s, Date.now() >>> 0);
    if (import.meta.env.DEV) {
      tape = record(r);
      recordedAxis = 0;
    }
    back = "Home";
    show("Run");
    return;
  }
  if (id === "Resume") return show("Run");
  if (id === "End") return end();
  if (id === "Continue") {
    tape = undefined;
    r.revive();
    save();
    return show("Run");
  }
  if (id === "power") return input("power");
  if (id === "west" || id === "east") return;
  if (id === "Settings") {
    back = screen === "Paused" ? "Paused" : "Home";
    return show("Settings");
  }
  if (id === "Sound") s.muted = !s.muted;
  else if (id === "touch" || id === "hints") s[id] = !s[id];
  else if (id === "quality") {
    s.quality = (s.quality + 1) % 3;
    view?.resize(s.quality);
  } else if (id === "defaults") s.keys = { ...controls };
  else if (id.startsWith("key")) {
    show("Keyboard");
    binding = id.slice(3);
    document.querySelector('[data-id="' + id + '"]')!.textContent =
      "Press a key";
    return;
  } else if (id === "Tilt") {
    try {
      const sensor = DeviceOrientationEvent as typeof DeviceOrientationEvent & {
        requestPermission?: () => Promise<string>;
      };
      if (
        sensor.requestPermission &&
        (await sensor.requestPermission()) !== "granted"
      )
        throw Error();
      neutral = undefined;
      s.tilt ||= 50;
      save();
      window.ondeviceorientation = (e) => {
        if (e.gamma === null) return;
        const a = ((window.screen.orientation?.angle || 0) * Math.PI) / 180,
          v = e.gamma * Math.cos(a) + (e.beta || 0) * Math.sin(a);
        neutral ??= v;
        tilt =
          Math.abs(v - neutral) < 3
            ? 0
            : Math.max(-1, Math.min(1, ((v - neutral) * s.tilt) / 900));
      };
    } catch {
      document.querySelector("output")!.textContent =
        "Tilt unavailable. Use the side buttons.";
      return;
    }
  } else if (id === "Reset") {
    if (confirm("Erase all saved progress and settings?")) {
      s = fresh();
      tilt = 0;
      save();
      return show("Home");
    }
  } else if (id.startsWith("hero") || id.startsWith("level")) {
    const i = Number(id.slice(-1)),
      hero = id.startsWith("hero"),
      before = s.coins;
    buy(s, i, hero);
    if (before === s.coins && (!hero || s.hero !== i)) {
      document.querySelector("output")!.textContent =
        "Collect more coins to unlock";
      return;
    }
  } else return show(id);
  save();
  show(screen);
}
const touches = new Map<number, { x: number; y: number; id: string }>();
function target(e: Event) {
  return (e.target as HTMLElement).closest("button")?.dataset.id || "";
}
ui.onclick = (e) => {
  unlock();
  const id = target(e);
  if (id) {
    sound(s, "turn");
    void click(id);
  }
};
ui.oninput = (e) => {
  const el = e.target as HTMLInputElement;
  s[el.dataset.key as "music" | "sfx" | "tilt"] = +el.value;
  save();
};
window.onkeydown = (e) => {
  if (binding) {
    const k = binding as Action,
      other = keys.find((a) => s.keys[a] === e.code);
    if (other) s.keys[other] = s.keys[k];
    s.keys[k] = e.code;
    save();
    show("Keyboard");
    e.preventDefault();
    return;
  }
  const k =
    keys.find((a) => s.keys[a] === e.code) ||
    (e.code === "Space" ? "jump" : undefined);
  if (!k || e.repeat) return;
  if (screen === "Run") e.preventDefault();
  held.add(k);
  input(k);
};
window.onkeyup = (e) => {
  for (const k of keys) if (s.keys[k] === e.code) held.delete(k);
};
ui.onpointerdown = (e) => {
  if (screen === "Run") {
    const id = target(e);
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY, id });
    if (!id) ui.setPointerCapture(e.pointerId);
  }
};
ui.onpointermove = (e) => {
  const p = touches.get(e.pointerId);
  if (!p || p.id) return;
  const x = e.clientX - p.x,
    y = e.clientY - p.y;
  if (Math.max(Math.abs(x), Math.abs(y)) > 32) {
    touches.delete(e.pointerId);
    input(
      Math.abs(x) > Math.abs(y)
        ? x > 0
          ? "right"
          : "left"
        : y > 0
          ? "slide"
          : "jump",
    );
  }
};
window.onpointerup = window.onpointercancel = (e) => {
  touches.delete(e.pointerId);
};
window.onblur = () => {
  if (screen === "Run") show("Paused");
};
document.onvisibilitychange = () => {
  if (document.hidden && screen === "Run") show("Paused");
};
window.onresize = () => view?.resize(s.quality);
function frame(now: number) {
  if (screen === "Run") {
    elapsed += Math.min(0.15, Math.max(0, now - last) / 1000);
    const pressing = (k: string) =>
      held.has(k) || Array.from(touches.values()).some((p) => p.id === k);
    const axis = Number(pressing("east")) - Number(pressing("west")) || tilt;
    while (elapsed >= dt && !r.dead) {
      if (tape) {
        if (axis !== recordedAxis) {
          tape.frames.push([r.tick, axis]);
          recordedAxis = axis;
        }
        tape.ticks++;
      }
      r.step(axis);
      elapsed -= dt;
    }
    r.events.forEach((e) => sound(s, e));
    r.events.length = 0;
    view!.draw(r);
    hud();
    if (r.dead) {
      if (s.gems + r.gems >= r.cost) show("Revive");
      else end();
    }
  }
  last = now;
  requestAnimationFrame(frame);
}
show("Home");
requestAnimationFrame(frame);
