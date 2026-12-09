import type { ShopLink } from "@/lib/types";

/**
 * TODO : liens provisoires, à remplacer par les vraies boutiques / vrais produits.
 * Format d'un lien : { shop: "Nom de la boutique", url: "https://..." }
 */
export const placeholderLinks = (): ShopLink[] => [
  { shop: "Boutique 1", url: "https://example.com" },
  { shop: "Boutique 2", url: "https://example.com" },
];
