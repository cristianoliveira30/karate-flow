// Video timestamps as written in the YAML: "m:ss" or "h:mm:ss".
export const TIME_RE = /^(?:\d+:[0-5]\d|\d+:[0-5]\d:[0-5]\d)$/;

/** "1:23" -> 83, "1:02:03" -> 3723; NaN if malformed. */
export function parseTime(s: string): number {
  if (!TIME_RE.test(s)) return NaN;
  return s.split(':').reduce((acc, part) => acc * 60 + Number(part), 0);
}
