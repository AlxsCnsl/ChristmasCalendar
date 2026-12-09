import Link from "next/link";
import { TbArrowLeft, TbSleigh } from "react-icons/tb";
import { BasketCount } from "@/components/basket/BasketCount";
import type { Envelope } from "@/lib/types";

// Hauteur 44 px minimum : la taille d'un doigt (zone tactile recommandée sur mobile).
const PILL =
  "inline-flex min-h-11 items-center gap-2 rounded-full bg-sapin-fonce/80 px-4 text-sm font-bold text-neige ring-2 ring-or/60 transition hover:bg-houx active:bg-houx";

/** Barre collée en haut : retour aux enveloppes + raccourci vers la hotte (avec son compteur). */
export function TopNav({ envelopes }: { envelopes: Envelope[] }) {
  return (
    <nav className="sticky top-0 z-30 bg-sapin-fonce/85 shadow-md backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-3 py-2 sm:px-4">
        <Link href="/" className={PILL}>
          <TbArrowLeft aria-hidden />
          <span className="sm:hidden">Enveloppes</span>
          <span className="max-sm:hidden">Toutes les enveloppes</span>
        </Link>
        <a href="#hotte" className={PILL}>
          <TbSleigh aria-hidden /> Ma hotte
          <BasketCount envelopes={envelopes} />
        </a>
      </div>
    </nav>
  );
}
