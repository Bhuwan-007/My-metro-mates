import { LINE_COLORS } from "@/lib/route";

export default function LineDot({ line }: { line?: string }) {
  if (!line) return null;
  return (
    <span
      title={`${line} Line`}
      className="inline-block w-2.5 h-2.5 rounded-full border border-slate-900 dark:border-white mr-1.5 shrink-0 self-center"
      style={{ backgroundColor: LINE_COLORS[line] }}
    />
  );
}
