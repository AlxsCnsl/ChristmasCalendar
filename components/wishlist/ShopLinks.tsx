import { TbArrowUpRight, TbShoppingCart } from "react-icons/tb";
import type { ShopLink } from "@/lib/types";

export function ShopLinks({ links, compact = false }: { links: ShopLink[]; compact?: boolean }) {
  if (links.length === 0) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${compact ? "" : "mt-3"}`}>
      {links.map((link) => (
        <li key={`${link.shop}-${link.url}`}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-sapin px-4 text-sm font-semibold text-sapin transition hover:bg-sapin hover:text-neige active:bg-sapin active:text-neige"
          >
            <TbShoppingCart aria-hidden /> {link.shop} <TbArrowUpRight aria-hidden />
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
