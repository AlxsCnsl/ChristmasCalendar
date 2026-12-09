"use client";

import { useMemo } from "react";
import { picksOf } from "@/lib/picks";
import { buildIndex } from "@/lib/requirements";
import type { Envelope } from "@/lib/types";
import { NO_CHOICES, useAllChoices } from "@/lib/useChoices";

/** Pastille « 3 » à côté de « Ma hotte » : les cadeaux choisis, toutes enveloppes confondues. */
export function BasketCount({ envelopes }: { envelopes: Envelope[] }) {
  const all = useAllChoices();
  const indexes = useMemo(
    () => envelopes.map((e) => ({ slug: e.slug, index: buildIndex(e.wishes) })),
    [envelopes],
  );
  const count = indexes.reduce((n, { slug, index }) => n + picksOf(index, all[slug] ?? NO_CHOICES).length, 0);
  if (count === 0) return null;
  return (
    <span className="grid h-6 min-w-6 place-items-center rounded-full bg-or px-1.5 text-xs font-black text-encre">
      {count}
      <span className="sr-only"> cadeau{count > 1 ? "x" : ""} dedans</span>
    </span>
  );
}
