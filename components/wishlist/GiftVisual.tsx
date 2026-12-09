import Image from "next/image";
import type { Gift } from "@/lib/types";
import { Icon } from "@/components/Icon";

/**
 * La photo du cadeau, ou à défaut son icône sur du papier cadeau.
 * Remplit son conteneur (qui doit être `relative` et dimensionné).
 */
export function GiftVisual({
  gift,
  sizes,
  decorative = false,
  className = "",
}: {
  gift: Gift;
  sizes: string;
  decorative?: boolean;
  className?: string;
}) {
  if (gift.photo) {
    return (
      <Image
        src={gift.photo.src}
        alt={decorative ? "" : gift.name}
        fill
        sizes={sizes}
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <span
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : gift.name}
      aria-hidden={decorative || undefined}
      className={`papier-cadeau absolute inset-0 grid place-items-center ${className}`}
    >
      <Icon name={gift.icon ?? "cadeau"} className="text-[min(4.5rem,60cqmin)] text-neige drop-shadow-md" />
    </span>
  );
}
