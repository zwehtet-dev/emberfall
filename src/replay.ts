import { Run, type Action, type Save } from "./game";
export type Tape = {
  seed: number;
  save: Save;
  frames: [number, number | Action][];
  ticks: number;
};
export function record(r: Run): Tape {
  return { seed: r.seed, save: structuredClone(r.s), frames: [], ticks: 0 };
}
export function replay(t: Tape) {
  const r = new Run(structuredClone(t.save), t.seed);
  let index = 0,
    axis = 0;
  for (let i = 0; i < t.ticks && !r.dead; i++) {
    while (t.frames[index]?.[0] === i) {
      const cmd = t.frames[index++][1];
      if (typeof cmd === "number") axis = cmd;
      else r.action(cmd);
    }
    r.step(axis);
    r.events.length = 0;
  }
  return r;
}
