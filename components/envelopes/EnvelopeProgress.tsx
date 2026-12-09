"use client";

import { useMemo } from "react";
import { TbCheck } from "react-icons/tb";
import { picksOf } from "@/lib/picks";
import { buildIndex } from "@/lib/requirements";
import type { Wish } from "@/lib/types";
import { NO_CHOICES, useAllChoices } from "@/lib/useChoices";

/** « 2 dans la hotte » sur une enveloppe (lu dans la hotte du navigateur). */
export function EnvelopeProgress({ slug, wishes }: { slug: string; wishes: Wish[] }) {
  const index = useMemo(() => buildIndex(wishes), [wishes]);
  const count = picksOf(index, useAllChoices()[slug] ?? NO_CHOICES).length;
  if (count === 0) return null;
  return (
    <span className="rounded-full bg-or px-2 py-0.5 text-xs font-black text-encre">
      <TbCheck aria-hidden strokeWidth={3} /> {count} dans la hotte
    </span>
  );
}
