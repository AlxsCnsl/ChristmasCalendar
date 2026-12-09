import { Fragment } from "react";
import { TbSnowflake } from "react-icons/tb";
import {
  describe,
  giftStatus,
  leadsTo,
  lockReason,
  type WishListIndex,
  type WishStatus,
} from "@/lib/requirements";
import type { Choices, Gift, Wish } from "@/lib/types";
import { Bauble } from "./Bauble";
import { GiftCard } from "./GiftCard";
import { GiftVisual } from "./GiftVisual";

type WishItemProps = {
  index: WishListIndex;
  wish: Wish;
  number: number;
  status: WishStatus;
  choices: Choices;
  onChoose: (giftId: string) => void;
  onCancel: () => void;
};

const TILTS = [-3, 2, -1.5, 3];

export function WishItem({ index, wish, number, status, choices, onChoose, onCancel }: WishItemProps) {
  const isOpen = status === "open" || status === "done";
  const reachable = wish.gifts.filter((g) => {
    const s = giftStatus(index, choices, wish, g);
    return s === "available" || s === "chosen";
  });
  const elsewhere = wish.gifts.filter((g) => !reachable.includes(g));
  const chosen = wish.gifts.find((g) => g.id === choices[wish.id]);

  const subtitle = {
    open: reachable.length > 1 ? "Un seul parmi ceux-ci, à toi de choisir :" : "À offrir :",
    done: `Choisi : ${chosen?.name ?? ""}`,
    locked: `Il faut d'abord : ${lockReason(index, choices, wish)}`,
    offPath: "Pas sur ce chemin : ça dépend d'un autre choix plus haut.",
  }[status];

  return (
    // Mobile : la boule et le titre sur une ligne, les cadeaux en pleine largeur dessous.
    // Dès `sm:` : la boule a sa colonne, titre et cadeaux s'alignent à droite.
    <li
      aria-label={`Vœu n°${number} : ${wish.title}`}
      className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 border-b-2 border-dashed border-sapin/20 py-6 last:border-b-0 sm:items-start sm:gap-x-5 ${
        status === "offPath" ? "opacity-50" : ""
      }`}
    >
      <span className="sm:row-span-2">
        <Bauble number={number} status={status} />
      </span>

      <div>
        <h3 className="font-noel text-3xl leading-tight font-bold text-balance text-sapin sm:text-4xl">
          <span className="sr-only">n°{number} </span>
          {wish.title}
        </h3>
        <p className={`font-semibold ${status === "open" ? "text-houx" : "text-encre/70"}`}>
          {subtitle}
        </p>
      </div>

      <div className="col-span-2 sm:col-span-1 sm:col-start-2">
        {isOpen ? (
          <div className="mt-4 flex flex-col gap-3">
            {reachable.map((gift, i) => (
              <Fragment key={gift.id}>
                {i > 0 && <OrDivider />}
                <GiftCard
                  gift={gift}
                  chosen={gift === chosen}
                  condition={gift.requires === undefined ? undefined : describe(index, gift.requires)}
                  leadsTo={leadsTo(index, wish, gift)}
                  tilt={TILTS[(number + i) % TILTS.length]}
                  onChoose={() => onChoose(gift.id)}
                  onCancel={onCancel}
                />
              </Fragment>
            ))}
            {elsewhere.length > 0 && (
              <p className="text-sm text-encre/60">
                <TbSnowflake aria-hidden /> Sur l&apos;autre chemin :{" "}
                {elsewhere
                  .map((g) => `${g.name}${g.requires ? ` (avec ${describe(index, g.requires)})` : ""}`)
                  .join(", ")}
              </p>
            )}
          </div>
        ) : (
          <GiftChips gifts={wish.gifts} />
        )}
      </div>
    </li>
  );
}

function OrDivider() {
  return (
    <p className="flex items-center gap-3 font-noel text-2xl font-bold text-houx" aria-hidden>
      <span className="h-0.5 flex-1 bg-houx/30" /> ou bien <span className="h-0.5 flex-1 bg-houx/30" />
    </p>
  );
}

/** Aperçu compact des cadeaux d'un vœu encore fermé. */
function GiftChips({ gifts }: { gifts: Gift[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {gifts.map((gift) => (
        <li
          key={gift.id}
          className="flex items-center gap-2 rounded-full bg-white/80 py-1 pr-3 pl-1 text-sm text-encre shadow-sm"
        >
          <span className="relative size-8 overflow-hidden rounded-full grayscale">
            <GiftVisual gift={gift} sizes="32px" decorative />
          </span>
          {gift.name}
        </li>
      ))}
    </ul>
  );
}
