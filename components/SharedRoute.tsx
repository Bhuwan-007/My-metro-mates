import { LINE_COLORS, groupByLine, type SharedRoute as Shared } from "@/lib/route";

const plural = (n: number) => `${n} ${n === 1 ? "stop" : "stops"}`;

// Their journey as a metro line: grey where they ride alone, coloured where you ride together.
export default function SharedRoute({ shared, meetAt }: { shared: Shared | null; meetAt?: string }) {
  if (!shared) {
    if (!meetAt) return null;
    return (
      <p className="mb-4 font-hand text-base">
        Different route, same stop: <span className="underline decoration-wavy decoration-green-500">{meetAt}</span>
      </p>
    );
  }

  const legs = groupByLine(shared.steps);
  const alone = "h-0 border-t-[3px] border-dashed border-slate-300 dark:border-slate-600 min-w-3";

  return (
    <div className="mb-4">
      <p className="font-hand text-lg leading-tight mb-2">🚇 {plural(shared.steps.length)} together</p>

      <div className="flex items-center" aria-hidden="true">
        {shared.before > 0 && <div className={alone} style={{ flex: shared.before }} />}
        {legs.map((leg, i) => (
          <div
            key={i}
            className="relative h-2.5 border-y-2 border-slate-900 dark:border-slate-300 min-w-4"
            style={{ flex: leg.stops, backgroundColor: LINE_COLORS[leg.line] }}
          >
            <Dot side="left" />
            {i === legs.length - 1 && <Dot side="right" />}
          </div>
        ))}
        {shared.after > 0 && <div className={alone} style={{ flex: shared.after }} />}
      </div>

      <div className="flex justify-between gap-4 mt-2 text-[11px] font-mono leading-tight">
        <span>{legs[0].from}</span>
        <span className="text-right">{legs[legs.length - 1].to}</span>
      </div>
    </div>
  );
}

function Dot({ side }: { side: "left" | "right" }) {
  return (
    <span
      className={`absolute top-1/2 -translate-y-1/2 z-10 w-4 h-4 rounded-full bg-white border-[3px] border-slate-900 ${side === "left" ? "-left-1" : "-right-1"}`}
    />
  );
}
