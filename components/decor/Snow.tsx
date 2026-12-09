import type { CSSProperties } from "react";
import { TbPointFilled, TbSnowflake } from "react-icons/tb";

/** Pseudo-aléatoire déterministe : même rendu côté serveur et navigateur. */
const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

export function Snow({ count = 36 }: { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`flocon ${i % 2 ? "max-sm:hidden" : ""}`}
          style={
            {
              "--x": `${Math.round(rand(i) * 100)}vw`,
              "--taille": `${0.6 + rand(i + 100) * 1.2}rem`,
              "--duree": `${9 + rand(i + 200) * 12}s`,
              "--delai": `${-rand(i + 300) * 20}s`,
            } as CSSProperties
          }
        >
          {i % 5 === 4 ? <TbPointFilled /> : <TbSnowflake />}
        </span>
      ))}
    </div>
  );
}
