import { METRO_STATIONS } from "@/lib/metroData";

export type RouteStep = { from: string; to: string; line: string };
export type SharedRoute = {
  before: number; // stops they ride before you are together
  after: number; // stops they ride after you part
  steps: RouteStep[];
};

export const LINE_COLORS: Record<string, string> = {
  Yellow: "#facc15",
  Blue: "#2563eb",
  Red: "#dc2626",
  Magenta: "#c026d3",
  Pink: "#f472b6",
  Violet: "#7c3aed",
  Green: "#16a34a",
};

export const MIN_SHARED_STOPS = 4;
const CHANGE_COST = 4; // changing lines "costs" as much as riding 4 stops

// Neighbours in the list that are not really connected, because the line splits there.
const NOT_CONNECTED = new Set(["bl-38|bl-39", "gl-1|gl-2"]);
const BRANCHES = [
  ["bl-27", "bl-39"], // Yamuna Bank -> Laxmi Nagar
  ["gl-1", "gl-3"], // Inderlok -> Ashok Park Main
];
// The same interchange, spelled differently on its two lines.
const SAME_STATION = [["bl-42", "pl-29"]]; // Karkar Duma / Karkarduma

type Edge = { to: string; cost: number };
const stations = new Map(METRO_STATIONS.map((s) => [s.id, s]));
const edges = new Map<string, Edge[]>(METRO_STATIONS.map((s) => [s.id, []]));

function connect(a: string, b: string, cost: number) {
  edges.get(a)!.push({ to: b, cost });
  edges.get(b)!.push({ to: a, cost });
}

METRO_STATIONS.forEach((s, i) => {
  const next = METRO_STATIONS[i + 1];
  if (next?.line === s.line && !NOT_CONNECTED.has(`${s.id}|${next.id}`)) connect(s.id, next.id, 1);
  for (const other of METRO_STATIONS.slice(i + 1)) {
    if (other.name === s.name) connect(s.id, other.id, CHANGE_COST);
  }
});
BRANCHES.forEach(([a, b]) => connect(a, b, 1));
SAME_STATION.forEach(([a, b]) => connect(a, b, CHANGE_COST));

// Best route between two stations, one step per stop. Null if a station is unknown.
export function findRoute(home: string, college: string): RouteStep[] | null {
  const starts = METRO_STATIONS.filter((s) => s.name === home);
  if (!starts.length || !METRO_STATIONS.some((s) => s.name === college)) return null;

  const cost = new Map(starts.map((s) => [s.id, 0]));
  const previous = new Map<string, string>();
  const done = new Set<string>();

  while (true) {
    let current: string | undefined;
    for (const [id, c] of cost) {
      if (!done.has(id) && (current === undefined || c < cost.get(current)!)) current = id;
    }
    if (current === undefined) return null;
    done.add(current);

    if (stations.get(current)!.name === college) {
      const steps: RouteStep[] = [];
      for (let id = current; previous.has(id); id = previous.get(id)!) {
        const to = stations.get(id)!;
        const from = stations.get(previous.get(id)!)!;
        if (from.line === to.line) steps.unshift({ from: from.name, to: to.name, line: to.line });
      }
      return steps;
    }

    for (const edge of edges.get(current)!) {
      const total = cost.get(current)! + edge.cost;
      if (total < (cost.get(edge.to) ?? Infinity)) {
        cost.set(edge.to, total);
        previous.set(edge.to, current);
      }
    }
  }
}

// The longest stretch both people ride on the same line, in the same direction.
export function findShared(mine: RouteStep[] | null, theirs: RouteStep[] | null): SharedRoute | null {
  if (!mine || !theirs) return null;
  let best = { start: 0, length: 0 };
  for (let i = 0; i < mine.length; i++) {
    for (let j = 0; j < theirs.length; j++) {
      let n = 0;
      while (
        i + n < mine.length &&
        j + n < theirs.length &&
        mine[i + n].from === theirs[j + n].from &&
        mine[i + n].to === theirs[j + n].to &&
        mine[i + n].line === theirs[j + n].line
      ) n++;
      if (n > best.length) best = { start: j, length: n };
    }
  }
  if (!best.length) return null;
  return {
    before: best.start,
    after: theirs.length - best.start - best.length,
    steps: theirs.slice(best.start, best.start + best.length),
  };
}

// Groups steps into one block per line, e.g. [{ line: "Yellow", stops: 7 }, ...]
export function groupByLine(steps: RouteStep[]) {
  const legs: { line: string; from: string; to: string; stops: number }[] = [];
  for (const step of steps) {
    const last = legs[legs.length - 1];
    if (last?.line === step.line) {
      last.stops++;
      last.to = step.to;
    } else {
      legs.push({ ...step, stops: 1 });
    }
  }
  return legs;
}
