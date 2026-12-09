# Mes lettres au Père Noël 🎄

Mini-site statique (Next.js, export en HTML). L'accueil montre des **enveloppes** (une par thème : rando/bivouac, high-tech…). Chaque enveloppe ouvre sa page avec une liste de vœux : photo, prix indicatif, liens boutique. Une **seule hotte** regroupe les cadeaux choisis dans toutes les enveloppes.

Pas de base de données : tout est écrit dans le code, et les choix du visiteur restent dans son navigateur (localStorage).

## Lancer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # génère le site dans out/
```

## Ajouter / modifier une enveloppe

Tout se passe dans [`data/envelopes/`](data/envelopes/) :

1. Copier [`tech.ts`](data/envelopes/tech.ts) en `mon-theme.ts`, changer `slug` (l'adresse : `/enveloppes/<slug>/`), `title`, `icon` (le cachet de cire, voir `data/icons.ts`), `description`, et la liste `wishes`.
2. L'ajouter dans `ENVELOPES` dans [`index.ts`](data/envelopes/index.ts) (l'ordre = l'ordre sur l'accueil).

Dans une liste (`wishes`), vœu par vœu :

| Besoin | Comment |
| --- | --- |
| Cadeau simple | un vœu avec **1** cadeau |
| « Soit… soit… » | un vœu avec **plusieurs** cadeaux (on n'en choisit qu'un) |
| Chaîne (pas le 3 sans le 1 et le 2) | `requires: ["voeu-1", "voeu-2"]` sur le vœu |
| Branche (proposé seulement si on a pris X) | `requires: "id-du-cadeau-x"` sur le cadeau |
| Branches qui se rejoignent | `requires: "voeu-5"` (n'importe quel choix du n°5), ou `{ any: ["a", "b"] }` |

Une condition ne peut viser qu'un vœu **précédent** de la même enveloppe. Une erreur dans les données (slug ou id en double, condition inconnue…) fait échouer le build.

**Photos** : `photo: PHOTOS.xxx` (fichiers dans `public/cadeaux/`, déclarés dans [`data/photos.ts`](data/photos.ts)). Sans photo, mettre `icon: "casque"` : l'icône s'affiche sur du papier cadeau. Les icônes (cadeaux et cachets des enveloppes) sont nommées dans [`data/icons.ts`](data/icons.ts), à partir du jeu Tabler de [react-icons](https://react-icons.github.io/react-icons/icons/tb/).

**Liens** : pour l'instant des placeholders (`placeholderLinks()` dans [`data/links.ts`](data/links.ts)), à remplacer par `{ shop: "Nom", url: "https://..." }`.

## Structure

```
app/                     accueil (enveloppes), enveloppes/[slug] (une page par enveloppe), 404
components/
  envelopes/             les enveloppes de l'accueil
  wishlist/              la lettre, les vœux, les cartes cadeaux
  basket/                la hotte commune
  decor/                 neige, guirlande
data/                    le contenu, en dur
lib/                     types, conditions (chaînes / branches), hotte (localStorage)
```

## Déploiement Netlify

`netlify.toml` est prêt : build `npm run build`, dossier publié `out`, Node 22.
