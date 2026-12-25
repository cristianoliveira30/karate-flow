// Build-time layout for the map, sister of The BJJ Flow's. One dot per situation, one column per category, and one more
// column for the strike that lands. All techniques of one kind between the same two situations share one line.
import type { ClientGraph, ClientState } from '../../lib/client-graph';
import { inStyle } from '../../scripts/explorer/match';

export type Family = 'strike' | 'block' | 'step' | 'throw' | 'hit';
export const families: Family[] = ['strike', 'block', 'step', 'throw', 'hit'];
const familyOf: Record<string, Family> = { tsuki: 'strike', uchi: 'strike', keri: 'strike', uke: 'block', sabaki: 'step', nage: 'throw', kumi: 'throw' };

export const END = '__fim';
export const W = 1240;
const ROW = 126;
const PAD = 34;
const ARC_ROOM = 60; // under the lowest row, for the lines that go back
const X = 30; // dot from the start of its column
const LINE = 17;

export interface MapNode { sit: string; name: string[]; col: number; x: number; y: number; roles: ClientState[]; n: string }
/** paths: "ad13 nx5": role it leaves from, role it gets to (x = it lands), and a bit mask of the views that have it. */
export interface MapEdge { from: string; to: string; family: Family; col: number; d: string; paths: string }

/** The map shows one style at a time; the last view is Kyokushin outside its tournament (traditional mode). */
export function viewsOf(g: ClientGraph) {
  const views = [...g.styles.map((s) => ({ style: s.id, trad: false })), { style: 'kyokushin' as const, trad: true }];
  return {
    count: (list: { estilos: string[]; livre?: true }[]) => views.map((v) => list.filter((x) => inStyle(x, v.style, v.trad)).length).join(' '),
    mask: (x: { estilos: string[]; livre?: true }) => views.reduce((m, v, i) => m | (inStyle(x, v.style, v.trad) ? 1 << i : 0), 0),
    stats: views.map((v) => {
      const list = Object.values(g.exits).flat().filter((e) => inStyle(e, v.style, v.trad));
      const n = (l: string[]) => new Set(l).size;
      return {
        p: n(Object.values(g.states).filter((s) => inStyle(s, v.style)).map((s) => s.sit)),
        t: n(list.map((e) => e.tec)),
        s: n(list.filter((e) => e.to === null).map((e) => e.tec)),
      };
    }),
  };
}

/** Two lines for the names that don't fit in a column; Inter 700 at 13.5px is ~7.4px per character. */
const wrap = (name: string, colW: number) => (name.length * 7.4 > colW - X - 14 ? name.split(/ (?=\S+$)/) : [name]);
const width = (n: MapNode) => Math.max(...n.name.map((l) => l.length)) * 7.4;

export function layoutMap(g: ClientGraph) {
  const { count, mask } = viewsOf(g);
  const colW = W / (g.cats.length + 1);
  const states = Object.values(g.states);
  const cols = g.cats.map((c) => [...new Set(states.filter((s) => s.cat === c.id).map((s) => s.sit))]);
  const rows = Math.max(...cols.map((c) => c.length));
  const H = rows * ROW + PAD * 2 + ARC_ROOM;
  const mid = PAD + (rows * ROW) / 2;

  const nodes = new Map<string, MapNode>();
  cols.forEach((sits, col) => {
    const gap = ROW * (sits.length < rows ? 1.45 : 1); // short columns spread out, so their rows don't line up with the full one
    sits.forEach((sit, i) => {
      const roles = states.filter((s) => s.sit === sit);
      nodes.set(sit, { sit, roles, col, name: wrap(roles[0].name, colW), x: col * colW + X, y: mid + (i - (sits.length - 1) / 2) * gap, n: count([roles[0]]) });
    });
  });
  const end = { x: cols.length * colW + X, y: mid, col: cols.length };

  const agg = new Map<string, { from: string; to: string; family: Family; paths: string[] }>();
  for (const [de, list] of Object.entries(g.exits))
    for (const e of list) {
      const a = g.states[de];
      const b = e.to ? g.states[e.to] : null;
      if (a.sit === b?.sit) continue; // a change of role inside one situation has no line; the explorer plays it
      const family = b ? familyOf[g.techs[e.tec].tipo] : 'hit';
      const to = b?.sit ?? END;
      const key = `${a.sit}>${to}>${family}`;
      (agg.get(key) ?? agg.set(key, { from: a.sit, to, family, paths: [] }).get(key)!).paths.push(`${a.role[0]}${b?.role[0] ?? 'x'}${mask(e)}`);
    }

  const edges = [...agg.values()].map(({ from, to, family, paths }): MapEdge => {
    const a = nodes.get(from)!;
    const b = nodes.get(to) ?? end;
    const off = (families.indexOf(family) - 2) * 4; // parallel kinds between the same pair don't overlap
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const base = { from, to, family, col: a.col, paths: paths.join(' ') };
    if (!dx) {
      // same column: bow out to the left, inside the page
      const bow = Math.min(24 + Math.abs(dy) * 0.24, a.col ? 90 : X * 1.25) - off;
      return { ...base, d: path(a.x, a.y, a.x - bow, a.y, b.x - bow, b.y, b.x, b.y) };
    }
    if (dx > 0) {
      const sx = a.x + 18 + width(a);
      const k = Math.max(20, (b.x - sx) * 0.5);
      const lift = (b.col - a.col - 1) * 20; // lines that skip columns arc upward, clear of the names on the same row
      return { ...base, d: path(sx, a.y, sx + k, a.y + off - lift, b.x - k, b.y + off - lift, b.x, b.y) };
    }
    // going back: an arc under the dots
    const bow = Math.min(H - Math.max(a.y, b.y) - 8, 34 + Math.abs(dx) * 0.2) / 0.75 + off;
    return { ...base, d: path(a.x, a.y, a.x, a.y + bow, b.x, b.y + bow, b.x, b.y) };
  });
  edges.sort((x, y) => families.indexOf(x.family) - families.indexOf(y.family)); // red on top

  return { colW, H, nodes: [...nodes.values()], end, edges, line: LINE };
}

const path = (...p: number[]) => {
  const [x, y, ...rest] = p.map((v) => Math.round(v * 10) / 10);
  return `M${x} ${y}C${rest.join(' ')}`;
};
