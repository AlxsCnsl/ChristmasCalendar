import Link from "next/link";
import { TbArrowLeft, TbSleigh } from "react-icons/tb";

const PILL =
  "rounded-full bg-sapin-fonce/80 px-4 py-2 text-sm font-bold text-neige ring-2 ring-or/60 transition hover:bg-houx";

/** Retour aux enveloppes + raccourci vers la hotte. */
export function TopNav() {
  return (
    <nav className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 pt-2">
      <Link href="/" className={PILL}>
        <TbArrowLeft aria-hidden /> Toutes les enveloppes
      </Link>
      <a href="#hotte" className={PILL}>
        <TbSleigh aria-hidden /> Ma hotte
      </a>
    </nav>
  );
}
