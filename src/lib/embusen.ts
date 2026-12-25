// The floor pattern (embusen) of a kata. No runtime imports: build, browser and embusen.test.ts share it.
export const DIRS = { n: 0, ne: 45, l: 90, se: 135, s: 180, so: 225, o: 270, no: 315 } as const;
export type Dir = keyof typeof DIRS;

/** Degrees to turn from one facing to the next, the short way: positive = clockwise; a half turn has no short way, so `giro` gives it. */
export const turn = (from: Dir, to: Dir) => ((DIRS[to] - DIRS[from] + 540) % 360) - 180 || 0;

/** Box around every position plus the start (0,0), in steps. Content has y forward; the screen flips it. */
export function bounds(seq: { pos: [number, number] }[]) {
  const xs = [0, ...seq.map((m) => m.pos[0])], ys = [0, ...seq.map((m) => m.pos[1])];
  return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
}
