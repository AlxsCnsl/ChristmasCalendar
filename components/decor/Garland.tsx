import type { CSSProperties } from "react";

const COLORS = ["#ff3b3b", "#f5c842", "#3bff7a", "#3bb4ff", "#ff7af5"];

export function Garland({ bulbs = 24 }: { bulbs?: number }) {
  return (
    <div aria-hidden className="relative h-10 overflow-hidden">
      <div className="absolute inset-x-0 top-1 h-3 rounded-[50%] border-b-2 border-[#1f2a1f]" />
      <div className="absolute inset-x-0 top-3 flex justify-around">
        {Array.from({ length: bulbs }, (_, i) => (
          <span
            key={i}
            className={`ampoule ${i % 2 ? "max-sm:hidden" : ""}`}
            style={
              {
                "--couleur": COLORS[i % COLORS.length],
                "--delai": `${(i % 4) * 0.4}s`,
                marginTop: i % 4 === 2 ? 6 : 0,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
