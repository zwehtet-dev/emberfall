import { slideDuration, type Run } from "./game";
import { MathUtils } from "three";

export const handleHeight = 2.62;
export const cableHeight = 2.98;
const { smoothstep } = MathUtils;

/** Blend in distance space so the grab and release coincide with the two platforms. */
export function motion(r: Run) {
  const route = r.d % 600;
  const reach = smoothstep(route, 140, 144) * (1 - smoothstep(route, 192, 196));
  const landing =
    smoothstep(route, 192, 194) * (1 - smoothstep(route, 194, 197));
  const slide = r.dead
    ? 1
    : smoothstep(slideDuration - r.slide, 0, 0.165) *
      smoothstep(r.slide, 0, 0.205);
  return { reach, landing, slide: slide * (1 - reach), route };
}
