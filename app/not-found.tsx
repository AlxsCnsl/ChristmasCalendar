import Link from "next/link";
import { TbArrowLeft, TbSnowflake, TbSnowman } from "react-icons/tb";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <Header
      kicker={
        <>
          <TbSnowman />
          <TbSnowflake />
          <TbSnowman />
        </>
      }
      title="Enveloppe perdue dans la neige"
    >
      <p className="mx-auto mt-4 max-w-md text-lg">Les lutins l&apos;ont cherchée partout. Rien.</p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-houx px-6 py-3 font-bold text-neige shadow-[0_4px_0_var(--color-houx-fonce)] hover:brightness-110"
      >
        <TbArrowLeft aria-hidden /> Retour aux enveloppes
      </Link>
    </Header>
  );
}
