import type { IconName } from "@/data/icons";

/**
 * Une condition pour débloquer un vœu ou un cadeau.
 *
 * - `"voeu-3"`              → le vœu n°3 doit avoir un cadeau choisi (n'importe lequel)
 * - `"tapis"`               → le cadeau « tapis » doit avoir été choisi
 * - `["voeu-1", "voeu-2"]`  → TOUTES les conditions (chaîne : pas le 3 sans le 1 et le 2)
 * - `{ any: ["a", "b"] }`   → AU MOINS UNE des conditions (deux branches qui se rejoignent)
 */
export type Requirement = string | Requirement[] | { any: Requirement[] };

export type ShopLink = {
  shop: string;
  url: string;
};

export type Photo = {
  /** Chemin dans /public (ex. "/cadeaux/tente.jpg") ou URL complète. */
  src: string;
  credit?: {
    author: string;
    license: string;
    source: string;
  };
};

export type Gift = {
  id: string;
  name: string;
  pitch: string;
  /** Prix indicatif en euros. */
  price: number;
  /** Sans photo, on affiche l'icône sur un papier cadeau (un cadeau par défaut). */
  photo?: Photo;
  icon?: IconName;
  links: ShopLink[];
  /** Condition propre à ce cadeau, en plus de celle de son vœu. */
  requires?: Requirement;
};

/** Une ligne de la liste au Père Noël. */
export type Wish = {
  id: string;
  title: string;
  /** 1 cadeau = vœu simple, 2+ cadeaux = un seul à choisir parmi eux (« soit… soit… »). */
  gifts: Gift[];
  requires?: Requirement;
};

/** Une enveloppe = un thème = une page avec sa propre liste. */
export type Envelope = {
  /** Adresse de la page : /enveloppes/<slug>/ (minuscules, chiffres, tirets). */
  slug: string;
  title: string;
  /** Affichée sur le cachet de cire (voir data/icons.ts). */
  icon: IconName;
  /** Une ligne sur l'enveloppe. */
  description: string;
  /** Phrase d'ouverture de la lettre (sinon une phrase par défaut). */
  intro?: string;
  wishes: Wish[];
};

/** Cadeau choisi pour chaque vœu : { [wishId]: giftId }. */
export type Choices = Readonly<Record<string, string>>;
