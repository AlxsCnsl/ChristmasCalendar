import { buildIndex } from "@/lib/requirements";
import type { Envelope } from "@/lib/types";
import { bivouac } from "./bivouac";
import { drones } from "./drones";
import { tech } from "./tech";

/**
 * Les enveloppes affichées sur l'accueil, dans cet ordre.
 * Ajouter une enveloppe : créer un fichier à côté (copier `tech.ts`) et l'ajouter ici.
 *
 * Dans chaque enveloppe, `wishes` = la liste, vœu par vœu (n°1, n°2…) :
 * - Un vœu avec 1 cadeau = cadeau simple.
 * - Un vœu avec plusieurs cadeaux = « soit… soit… », on en choisit UN seul.
 * - `requires` sur un vœu    = il reste fermé tant que la condition n'est pas remplie.
 * - `requires` sur un cadeau = ce cadeau n'est proposé que sur cette branche.
 * Une condition ne peut viser qu'un vœu précédent de la même enveloppe.
 * Syntaxe des conditions : voir `Requirement` dans lib/types.ts.
 */
export const ENVELOPES: Envelope[] = [bivouac, tech, drones];

export const getEnvelope = (slug: string) => ENVELOPES.find((e) => e.slug === slug);

// Vérifié au chargement : une erreur dans les données fait échouer le build (voulu).
const slugs = new Set<string>();
for (const envelope of ENVELOPES) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(envelope.slug)) {
    throw new Error(`Slug invalide « ${envelope.slug} » : minuscules, chiffres et tirets seulement`);
  }
  if (slugs.has(envelope.slug)) throw new Error(`Slug en double : « ${envelope.slug} »`);
  slugs.add(envelope.slug);
  try {
    buildIndex(envelope.wishes);
  } catch (error) {
    throw new Error(`Enveloppe « ${envelope.slug} » : ${(error as Error).message}`);
  }
}
