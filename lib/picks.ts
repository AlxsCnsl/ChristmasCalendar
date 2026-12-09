import { prune, type WishListIndex } from "./requirements";
import type { Choices, Gift, Wish } from "./types";

export type Pick = { wish: Wish; number: number; gift: Gift };

/** Les cadeaux choisis d'une liste, dans l'ordre des vœux (choix périmés ignorés). */
export function picksOf(index: WishListIndex, stored: Choices): Pick[] {
  const choices = prune(index, stored).choices;
  return index.wishes.flatMap((wish, i) => {
    const gift = wish.gifts.find((g) => g.id === choices[wish.id]);
    return gift ? [{ wish, number: i + 1, gift }] : [];
  });
}
