import Link from "next/link";
import type { CSSProperties } from "react";
import { TbChristmasTree, TbScript } from "react-icons/tb";
import { Icon } from "@/components/Icon";
import type { Envelope } from "@/lib/types";
import { EnvelopeProgress } from "./EnvelopeProgress";

/** Une enveloppe « par avion du Pôle Nord », fermée par un cachet de cire. */
export function EnvelopeCard({ envelope, tilt }: { envelope: Envelope; tilt: number }) {
  const giftCount = envelope.wishes.length;

  return (
    <Link
      href={`/enveloppes/${envelope.slug}/`}
      className="par-avion group block rotate-(--penche) rounded-lg p-1.5 shadow-xl transition hover:-translate-y-1.5 hover:rotate-0 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-or"
      style={{ "--penche": `${tilt}deg` } as CSSProperties}
    >
      <div className="enveloppe relative min-h-56 overflow-hidden rounded-sm bg-neige px-4 pt-28 pb-4 text-encre">
        <span aria-hidden className="timbre absolute top-3 right-3 z-10 grid size-12 place-items-center text-2xl text-neige">
          <TbChristmasTree />
        </span>
        <span aria-hidden className="cachet absolute top-(--rabat) left-1/2 z-10 grid size-16 -translate-1/2 place-items-center text-3xl text-or transition group-hover:scale-110">
          <Icon name={envelope.icon} />
        </span>

        <div className="relative z-10 text-center">
          <h2 className="font-noel text-3xl leading-tight font-bold text-houx">{envelope.title}</h2>
          <p className="text-sm text-encre/70">{envelope.description}</p>
          <p className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-sapin">
            <span>
              <TbScript aria-hidden /> {giftCount} vœu{giftCount > 1 ? "x" : ""}
            </span>
            <EnvelopeProgress slug={envelope.slug} wishes={envelope.wishes} />
          </p>
        </div>
      </div>
    </Link>
  );
}
