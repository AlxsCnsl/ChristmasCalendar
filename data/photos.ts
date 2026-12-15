import type { Photo } from "@/lib/types";

/**
 * Photos des cadeaux, dans /public/cadeaux.
 * Source : Wikimedia Commons (licences libres, crédits affichés en pied de page).
 * Pour une photo à toi : pose le fichier dans /public/cadeaux et ajoute une
 * entrée ici (le crédit est facultatif). Une URL complète marche aussi.
 */
export const PHOTOS = {
  matelas: {
    src: "/cadeaux/matelas.png",
    credit: {
      author: "decathlon",
      license: "ché pas",
      source: "https://commons.wikimedia.org/wiki/File:Petzl_Headlamp.jpg",
    },
  },
  fairphone: {
    src: "/cadeaux/fairphone.png",
  },

  batteriesLava320: {
    src: "/cadeaux/lava320mAh.png",
  },

  lunettesdrones: {
    src: "/cadeaux/lunettes-drones.png",
  },

  tapis: {
    src: "/cadeaux/tapis.png",
    credit: {
      author: "Pierrelagrange",
      license: "CC BY 3.0",
      source: "https://commons.wikimedia.org/wiki/File:Self-inflating_mat.jpg",
    },
  },

  sacDeCouchage: {
    src: "/cadeaux/sac-couchage.png",
    credit: {
      author: "Smack",
      license: "Domaine public",
      source: "https://commons.wikimedia.org/wiki/File:Mummy_bag.jpg",
    },
  },

  tente: {
    src: "/cadeaux/tente.png",
    credit: {
      author: "Eden Aviv",
      license: "CC0",
      source: "https://commons.wikimedia.org/wiki/File:Camping_tent_on_tarp.jpg",
    },
  },
} satisfies Record<string, Photo>;
