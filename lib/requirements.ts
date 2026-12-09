import type { Choices, Gift, Requirement, Wish } from "./types";

export type WishListIndex = {
  wishes: readonly Wish[];
  wishById: ReadonlyMap<string, { wish: Wish; number: number }>;
  giftById: ReadonlyMap<string, { gift: Gift; wish: Wish }>;
};

export type WishStatus = "done" | "open" | "locked" | "offPath";
export type GiftStatus = "chosen" | "available" | "locked" | "offPath";

function forEachId(req: Requirement | undefined, fn: (id: string) => void) {
  if (req === undefined) return;
  if (typeof req === "string") fn(req);
  else if (Array.isArray(req)) req.forEach((r) => forEachId(r, fn));
  else req.any.forEach((r) => forEachId(r, fn));
}

/**
 * Indexe les vœux et vérifie les données : ids uniques, conditions connues,
 * et chaque condition ne pointe que vers un vœu PRÉCÉDENT (donc jamais de boucle).
 */
export function buildIndex(wishes: readonly Wish[]): WishListIndex {
  const wishById = new Map<string, { wish: Wish; number: number }>();
  const giftById = new Map<string, { gift: Gift; wish: Wish }>();
  const claim = (id: string) => {
    if (wishById.has(id) || giftById.has(id)) throw new Error(`Id en double : « ${id} »`);
  };

  wishes.forEach((wish, i) => {
    claim(wish.id);
    wishById.set(wish.id, { wish, number: i + 1 });
    if (wish.gifts.length === 0) throw new Error(`Le vœu « ${wish.id} » n'a aucun cadeau`);
    for (const gift of wish.gifts) {
      claim(gift.id);
      giftById.set(gift.id, { gift, wish });
    }
  });

  const wishNumberOf = (id: string) => {
    const owner = giftById.get(id)?.wish.id ?? id;
    return wishById.get(owner)?.number;
  };
  wishes.forEach((wish, i) => {
    const check = (where: string, req?: Requirement) =>
      forEachId(req, (id) => {
        const n = wishNumberOf(id);
        if (n === undefined) throw new Error(`« ${where} » : condition inconnue « ${id} »`);
        if (n > i) throw new Error(`« ${where} » : « ${id} » doit être dans un vœu précédent`);
      });
    check(wish.id, wish.requires);
    wish.gifts.forEach((gift) => check(gift.id, gift.requires));
  });

  return { wishes, wishById, giftById };
}

/** La condition est-elle remplie avec les choix actuels ? */
export function isMet(index: WishListIndex, choices: Choices, req?: Requirement): boolean {
  if (req === undefined) return true;
  if (typeof req === "string") {
    if (index.wishById.has(req)) return choices[req] !== undefined;
    const owner = index.giftById.get(req)?.wish;
    return owner !== undefined && choices[owner.id] === req;
  }
  if (Array.isArray(req)) return req.every((r) => isMet(index, choices, r));
  return req.any.some((r) => isMet(index, choices, r));
}

/** La condition peut-elle encore être remplie sans revenir sur un choix déjà fait ? */
export function isPossible(index: WishListIndex, choices: Choices, req?: Requirement): boolean {
  if (req === undefined) return true;
  if (typeof req === "string") {
    const asWish = index.wishById.get(req)?.wish;
    if (asWish) {
      if (choices[asWish.id] !== undefined) return true;
      return (
        isPossible(index, choices, asWish.requires) &&
        asWish.gifts.some((g) => isPossible(index, choices, g.requires))
      );
    }
    const entry = index.giftById.get(req);
    if (!entry) return false;
    const chosen = choices[entry.wish.id];
    if (chosen !== undefined) return chosen === req;
    return (
      isPossible(index, choices, entry.wish.requires) &&
      isPossible(index, choices, entry.gift.requires)
    );
  }
  if (Array.isArray(req)) return req.every((r) => isPossible(index, choices, r));
  return req.any.some((r) => isPossible(index, choices, r));
}

export function wishStatus(index: WishListIndex, choices: Choices, wish: Wish): WishStatus {
  if (choices[wish.id] !== undefined) return "done";
  const met = (req?: Requirement) => isMet(index, choices, req);
  if (met(wish.requires) && wish.gifts.some((g) => met(g.requires))) return "open";
  const possible = (req?: Requirement) => isPossible(index, choices, req);
  if (possible(wish.requires) && wish.gifts.some((g) => possible(g.requires))) return "locked";
  return "offPath";
}

export function giftStatus(
  index: WishListIndex,
  choices: Choices,
  wish: Wish,
  gift: Gift,
): GiftStatus {
  if (choices[wish.id] === gift.id) return "chosen";
  if (isMet(index, choices, wish.requires) && isMet(index, choices, gift.requires)) {
    return "available";
  }
  if (isPossible(index, choices, wish.requires) && isPossible(index, choices, gift.requires)) {
    return "locked";
  }
  return "offPath";
}

/**
 * Retire les choix devenus invalides (ex. on change de branche : la suite de
 * l'ancienne branche se referme). Un seul passage suffit car les conditions
 * pointent toujours vers des vœux précédents.
 */
export function prune(
  index: WishListIndex,
  choices: Choices,
): { choices: Choices; closed: Wish[] } {
  const kept: Record<string, string> = {};
  const closed: Wish[] = [];
  for (const wish of index.wishes) {
    const chosenId = choices[wish.id];
    if (chosenId === undefined) continue;
    const gift = wish.gifts.find((g) => g.id === chosenId);
    if (gift && isMet(index, kept, wish.requires) && isMet(index, kept, gift.requires)) {
      kept[wish.id] = chosenId;
    } else {
      closed.push(wish);
    }
  }
  return { choices: kept, closed };
}

/** Texte lisible d'une condition : « n°1 et n°2 », « Tapis de sol » ou « Hamac »… */
export function describe(index: WishListIndex, req: Requirement, nested = false): string {
  if (typeof req === "string") {
    const asWish = index.wishById.get(req);
    if (asWish) return `n°${asWish.number}`;
    return `« ${index.giftById.get(req)?.gift.name ?? req} »`;
  }
  const parts = Array.isArray(req) ? req : req.any;
  const text = parts
    .map((r) => describe(index, r, true))
    .join(Array.isArray(req) ? " et " : " ou ");
  return nested && parts.length > 1 ? `(${text})` : text;
}

/** Pourquoi un vœu est encore fermé : sa propre condition, sinon celles de ses cadeaux. */
export function lockReason(index: WishListIndex, choices: Choices, wish: Wish): string {
  if (wish.requires !== undefined && !isMet(index, choices, wish.requires)) {
    return describe(index, wish.requires);
  }
  const giftReqs = wish.gifts.flatMap((g) => (g.requires === undefined ? [] : [g.requires]));
  return giftReqs.length > 0 ? describe(index, { any: giftReqs }) : "";
}

/** Numéros des vœux que ce cadeau (ou son vœu) fait avancer. */
export function leadsTo(index: WishListIndex, wish: Wish, gift: Gift): number[] {
  const numbers = new Set<number>();
  index.wishes.forEach((other, i) => {
    const reqs = [other.requires, ...other.gifts.map((g) => g.requires)];
    reqs.forEach((req) =>
      forEachId(req, (id) => {
        if (id === gift.id || id === wish.id) numbers.add(i + 1);
      }),
    );
  });
  return [...numbers].sort((a, b) => a - b);
}
