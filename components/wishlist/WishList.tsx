"use client";

import { type ReactNode, useMemo, useRef, useState } from "react";
import { TbConfetti } from "react-icons/tb";
import { buildIndex, prune, wishStatus } from "@/lib/requirements";
import type { Choices, Envelope, Wish } from "@/lib/types";
import { NO_CHOICES, saveChoices, useAllChoices } from "@/lib/useChoices";
import { Letter } from "./Letter";
import { WishItem } from "./WishItem";

/** La liste interactive d'une enveloppe : vœux, choix et branches. */
export function WishList({ envelope }: { envelope: Envelope }) {
  const { slug, wishes } = envelope;
  const index = useMemo(() => buildIndex(wishes), [wishes]);
  const stored = useAllChoices()[slug] ?? NO_CHOICES;
  // Les choix enregistrés peuvent être périmés si la liste a changé depuis.
  const choices = useMemo(() => prune(index, stored).choices, [index, stored]);

  const [notice, setNotice] = useState<{ icon?: ReactNode; text: string } | null>(null);
  const noticeTimer = useRef<number | undefined>(undefined);

  const numberOf = (wish: Wish) => index.wishById.get(wish.id)?.number ?? 0;
  const listNumbers = (list: Wish[]) => list.map((w) => `n°${numberOf(w)}`).join(", ");
  const statuses = new Map(index.wishes.map((w) => [w.id, wishStatus(index, choices, w)]));

  function announce(text: string, icon?: ReactNode) {
    setNotice({ icon, text });
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(null), 6000);
  }

  /** Enregistre, referme ce qui ne tient plus, et raconte ce qui a changé. */
  function commit(next: Choices, message: string, icon?: ReactNode) {
    const { choices: kept, closed } = prune(index, next);
    const opened = index.wishes.filter(
      (w) => statuses.get(w.id) !== "open" && wishStatus(index, kept, w) === "open",
    );
    saveChoices(slug, kept);
    announce(
      [
        message,
        opened.length > 0 && `Ça débloque : ${listNumbers(opened)} !`,
        closed.length > 0 && `Retiré (ça dépendait de l'ancien choix) : ${listNumbers(closed)}.`,
      ]
        .filter(Boolean)
        .join(" "),
      icon,
    );
  }

  function choose(wish: Wish, giftId: string) {
    const gift = wish.gifts.find((g) => g.id === giftId);
    if (gift) {
      commit({ ...choices, [wish.id]: giftId }, `« ${gift.name} » est dans la hotte.`, <TbConfetti aria-hidden />);
    }
  }

  function cancel(wish: Wish) {
    const next = Object.fromEntries(Object.entries(choices).filter(([id]) => id !== wish.id));
    commit(next, `Vœu n°${numberOf(wish)} retiré de la hotte.`);
  }

  return (
    <>
      <Letter intro={envelope.intro}>
        <ol>
          {index.wishes.map((wish) => (
            <WishItem
              key={wish.id}
              index={index}
              wish={wish}
              number={numberOf(wish)}
              status={statuses.get(wish.id) ?? "locked"}
              choices={choices}
              onChoose={(giftId) => choose(wish, giftId)}
              onCancel={() => cancel(wish)}
            />
          ))}
        </ol>
      </Letter>

      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4"
      >
        {notice && (
          <p className="max-w-lg rounded-2xl border-4 border-or bg-houx px-5 py-3 text-center font-bold text-neige shadow-xl">
            {notice.icon} {notice.text}
          </p>
        )}
      </div>
    </>
  );
}
