"use client";

import { useId, useRef, useState } from "react";
import { METRO_STATIONS } from "@/lib/metroData";
import { LINE_COLORS } from "@/lib/route";

// One entry per station name, with every line that stops there.
const STATIONS = [...new Set(METRO_STATIONS.map((s) => s.name))].sort().map((name) => ({
  name,
  lines: METRO_STATIONS.filter((s) => s.name === name).map((s) => s.line),
}));

const simplify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

function search(query: string) {
  const q = simplify(query);
  const hits = STATIONS.filter((s) => simplify(s.name).includes(q));
  // Names that start with the query come first
  return hits.sort((a, b) => Number(simplify(b.name).startsWith(q)) - Number(simplify(a.name).startsWith(q)));
}

interface StationPickerProps {
  label: string;
  value: string;
  onChange: (station: string) => void;
}

export default function StationPicker({ label, value, onChange }: StationPickerProps) {
  const id = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState<string | null>(null); // null = closed
  const [active, setActive] = useState(0);

  const isOpen = query !== null;
  const results = isOpen ? search(query) : [];

  const pick = (name: string) => {
    onChange(name);
    setQuery(null);
  };

  const moveTo = (index: number) => {
    setActive(index);
    listRef.current?.children[index]?.scrollIntoView({ block: "nearest" });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!isOpen) {
        setQuery("");
        setActive(0);
      } else if (results.length) {
        moveTo((active + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length);
      }
    } else if (e.key === "Enter" && isOpen) {
      e.preventDefault(); // choose a station, don't submit the form
      if (results[active]) pick(results[active].name);
    } else if (e.key === "Escape") {
      setQuery(null);
    }
  };

  return (
    <div className="relative">
      <label htmlFor={id} className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
      <input
        id={id}
        type="text"
        role="combobox"
        aria-expanded={isOpen}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        aria-activedescendant={isOpen && results[active] ? `${id}-${active}` : undefined}
        autoComplete="off"
        required
        placeholder={value || "Type a station name"}
        className="w-full rounded-lg bg-black/50 border border-gray-700 p-3 text-white placeholder:text-gray-300 focus:border-blue-500 focus:outline-none"
        value={query ?? value}
        onFocus={() => { setQuery(""); setActive(0); }}
        onClick={() => { if (!isOpen) { setQuery(""); setActive(0); } }}
        onBlur={() => setQuery(null)}
        onChange={(e) => { setQuery(e.target.value); setActive(0); }}
        onKeyDown={handleKeyDown}
      />

      {isOpen && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          aria-label={label}
          className="absolute z-30 mt-1 w-full max-h-56 overflow-y-auto rounded-lg border-2 border-slate-900 bg-white text-slate-900 shadow-[4px_4px_0px_#000]"
        >
          {results.map((station, i) => (
            <li
              key={station.name}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === active}
              // mousedown keeps focus on the input, so blur doesn't close the list before the click lands
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(station.name)}
              onMouseEnter={() => setActive(i)}
              className={`flex items-center justify-between gap-3 px-3 py-2.5 text-sm cursor-pointer ${i === active ? "bg-yellow-100" : ""}`}
            >
              <span>{station.name}</span>
              <span className="flex gap-1 shrink-0">
                {station.lines.map((line) => (
                  <span
                    key={line}
                    title={`${line} Line`}
                    className="w-3 h-3 rounded-full border border-slate-900"
                    style={{ backgroundColor: LINE_COLORS[line] }}
                  />
                ))}
              </span>
            </li>
          ))}
          {results.length === 0 && <li className="px-3 py-2.5 text-sm text-slate-500">No station found</li>}
        </ul>
      )}
    </div>
  );
}
