"use client";

import Link from "next/link";
import { useMemo } from "react";
import { TbDeer, TbSleigh, TbX } from "react-icons/tb";
import { picksOf } from "@/lib/picks";
import { buildIndex, prune } from "@/lib/requirements";
import type { Envelope } from "@/lib/types";
import { NO_CHOICES, clearAllChoices, saveChoices, useAllChoices } from "@/lib/useChoices";
import { Icon } from "@/components/Icon";
import { GiftVisual } from "@/components/wishlist/GiftVisual";
import { formatPrice } from "@/components/wishlist/PriceTag";
import { ShopLinks } from "@/components/wishlist/ShopLinks";

/**
 * « Ma hotte » : une seule hotte pour toutes les enveloppes,
 * avec les cadeaux choisis rangés par enveloppe et le total général.
 */
export function Basket({ envelopes }: { envelopes: Envelope[] }) {
  const all = useAllChoices();
  const indexes = useMemo(
    () => new Map(envelopes.map((e) => [e.slug, buildIndex(e.wishes)])),
    [envelopes],
  );
  const groups = envelopes
    .map((envelope) => {
      const index = indexes.get(envelope.slug)!;
      return { envelope, index, picks: picksOf(index, all[envelope.slug] ?? NO_CHOICES) };
    })
    .filter((g) => g.picks.length > 0);

  const count = groups.reduce((n, g) => n + g.picks.length, 0);
  const total = groups.reduce((sum, g) => sum + g.picks.reduce((s, p) => s + p.gift.price, 0), 0);

  function remove(slug: string, wishId: string) {
    const index = indexes.get(slug)!;
    const current = all[slug] ?? NO_CHOICES;
    const next = Object.fromEntries(Object.entries(current).filter(([id]) => id !== wishId));
    saveChoices(slug, prune(index, next).choices);
  }

  function reset() {
    if (window.confirm("Vider toute la hotte (toutes les enveloppes) ?")) clearAllChoices();
  }

  return (
    <section id="hotte" aria-labelledby="hotte-titre" className="sucre-orge scroll-mt-20 rounded-3xl p-2.5">
      <div className="rounded-2xl bg-neige p-5 text-encre sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="hotte-titre" className="font-noel text-4xl font-bold text-houx sm:text-5xl">
            <TbSleigh aria-hidden /> Ma hotte
          </h2>
          <p className="font-bold text-sapin">
            {count} cadeau{count > 1 ? "x" : ""} · total {formatPrice(total)}
          </p>
        </div>
        <p className="mt-1 text-sm text-encre/60">Une seule hotte pour toutes les enveloppes.</p>

        {groups.length === 0 ? (
          <p className="mt-4 text-encre/70">
            La hotte est vide. Ouvre une enveloppe pour commencer&nbsp;!{" "}
            <TbDeer aria-hidden />
          </p>
        ) : (
          groups.map(({ envelope, picks }) => (
            <div key={envelope.slug} className="mt-6">
              <h3 className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-or pb-1">
                <Link
                  href={`/enveloppes/${envelope.slug}/`}
                  className="font-noel text-2xl font-bold text-sapin hover:underline"
                >
                  <Icon name={envelope.icon} /> {envelope.title}
                </Link>
                <span className="text-sm text-encre/60">
                  {formatPrice(picks.reduce((s, p) => s + p.gift.price, 0))}
                </span>
              </h3>
              <ol className="divide-y-2 divide-dashed divide-sapin/20">
                {picks.map(({ wish, number, gift }) => (
                  <li key={wish.id} className="flex items-start gap-3 py-4 sm:gap-4">
                    {/* La photo, avec le numéro du vœu en pastille. */}
                    <div className="relative mt-1 shrink-0">
                      <div className="relative size-16 overflow-hidden rounded-lg ring-2 ring-or">
                        <GiftVisual gift={gift} sizes="64px" decorative />
                      </div>
                      <span className="absolute -top-2 -left-2 grid size-7 place-items-center rounded-full bg-houx font-noel text-base font-bold text-neige shadow">
                        {number}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="leading-snug font-bold">{gift.name}</p>
                      <p className="text-sm text-encre/60">
                        {wish.title} · {formatPrice(gift.price)}
                      </p>
                      <div className="mt-2">
                        <ShopLinks links={gift.links} compact />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(envelope.slug, wish.id)}
                      aria-label={`Retirer ${gift.name} de la hotte`}
                      title="Retirer (et ce qui en dépend)"
                      className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full text-xl text-houx hover:bg-houx/10 active:bg-houx/10"
                    >
                      <TbX aria-hidden />
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          ))
        )}

        {count > 0 && (
          <button
            type="button"
            onClick={reset}
            className="mt-3 -ml-3 inline-flex min-h-11 items-center rounded-full px-3 text-sm text-houx underline underline-offset-2 hover:bg-houx/10 hover:text-houx-fonce"
          >
            Vider toute la hotte
          </button>
        )}
      </div>
    </section>
  );
}
