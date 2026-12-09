export const formatPrice = (euros: number) => `≈ ${euros} €`;

/** Étiquette de prix rouge, épinglée en bas de la photo. */
export function PriceTag({ price }: { price: number }) {
  return (
    <span className="absolute right-3 bottom-1 rotate-3 rounded-md bg-houx px-2 py-0.5 font-bold text-neige shadow">
      {formatPrice(price)}
    </span>
  );
}
