import type { CSSProperties } from "react";
import { TbArrowRight, TbCircleCheckFilled, TbGift, TbLeaf } from "react-icons/tb";
import type { Gift } from "@/lib/types";
import { GiftVisual } from "./GiftVisual";
import { PriceTag } from "./PriceTag";
import { ShopLinks } from "./ShopLinks";

type GiftCardProps = {
  gift: Gift;
  chosen: boolean;
  /** Condition propre au cadeau, déjà mise en texte (« Tapis de sol »…). */
  condition?: string;
  /** Numéros des vœux que ce choix fait avancer. */
  leadsTo: number[];
  tilt: number;
  onChoose: () => void;
  onCancel: () => void;
};

export function GiftCard({ gift, chosen, condition, leadsTo, tilt, onChoose, onCancel }: GiftCardProps) {
  return (
    <article
      className={`flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-md ring-4 transition sm:flex-row ${
        chosen ? "ring-or" : "ring-transparent"
      }`}
    >
      <div
        className="polaroid relative w-full shrink-0 self-center bg-white p-2 pb-8 sm:w-48"
        style={{ "--penche": `${tilt}deg` } as CSSProperties}
      >
        <div className="relative aspect-4/3 overflow-hidden bg-neige">
          <GiftVisual gift={gift} sizes="(max-width: 640px) 90vw, 192px" />
        </div>
        <PriceTag price={gift.price} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <h4 className="font-noel text-2xl leading-tight font-bold text-balance text-houx sm:text-3xl">
          {gift.name}
        </h4>
        <p className="mt-1 text-encre/80">{gift.pitch}</p>
        {condition && (
          <p className="mt-2 text-sm font-semibold text-sapin">
            <TbLeaf aria-hidden /> Proposé parce que {condition} a été choisi
          </p>
        )}
        {leadsTo.length > 0 && (
          <p className="mt-1 text-sm text-sapin">
            <TbArrowRight aria-hidden /> débloque la suite : {leadsTo.map((n) => `n°${n}`).join(", ")}
          </p>
        )}

        <ShopLinks links={gift.links} />

        <div className="mt-auto pt-4">
          {chosen ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-sapin">
                <TbCircleCheckFilled aria-hidden /> Dans la hotte&nbsp;!
              </span>
              <button
                type="button"
                onClick={onCancel}
                className="-mr-2 inline-flex min-h-11 items-center rounded-full px-3 text-sm text-houx underline underline-offset-2 hover:bg-houx/10"
              >
                Changer d&apos;avis
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onChoose}
              className="min-h-12 w-full rounded-full bg-houx px-5 py-3 text-lg font-bold text-neige shadow-[0_4px_0_var(--color-houx-fonce)] transition hover:brightness-110 active:translate-y-1 active:shadow-none sm:w-auto"
            >
              <TbGift aria-hidden /> Je choisis ce cadeau
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
