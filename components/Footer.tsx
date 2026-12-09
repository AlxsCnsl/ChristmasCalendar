import { TbDeer } from "react-icons/tb";
import { PHOTOS } from "@/data/photos";

export function Footer() {
  const credits = Object.values(PHOTOS).flatMap((p) => ("credit" in p ? [p.credit] : []));

  return (
    <footer className="bg-sapin-fonce/80 px-4 py-8 text-center text-sm text-neige/70">
      <p className="font-noel text-3xl text-or">
        Joyeux Noël&nbsp;! <TbDeer aria-hidden />
      </p>
      <details className="mx-auto mt-4 max-w-2xl text-left">
        <summary className="cursor-pointer py-2 text-center">Crédits photos (Wikimedia Commons)</summary>
        <ul className="mt-3 space-y-1">
          {credits.map((c) => (
            <li key={c.source}>
              <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline">
                {c.author}
              </a>{" "}
              · {c.license}
            </li>
          ))}
        </ul>
      </details>
    </footer>
  );
}
