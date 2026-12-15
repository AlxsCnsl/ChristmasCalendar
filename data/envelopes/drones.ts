import { PHOTOS } from "@/data/photos";
import type { Envelope } from "@/lib/types";

export const drones: Envelope = {
  slug: "drones",
  title: "Drones",
  icon: "drone",
  description: "De quoi rester en l'air plus longtemps.",
  wishes: [
    {
      id: "voeu-1",
      title: "Voler plus longtemps",
      gifts: [
        {
          id: "batteries-lava-320",
          name: "Lot de 5 batteries LAVA 1S 320 mAh",
          pitch:
            "Attention, d'autres batteries leur ressemblent beaucoup ! Vérifie qu'il y a bien écrit 320 dessus, et c'est tout bon.",
          price: 29,
          photo: PHOTOS.batteriesLava320,
          links: [
            {
              shop: "Amazon",
              url: "https://www.amazon.fr/BETAFPV-Connector-Compatible-Quadcopter-Brushless/dp/B0GF193MP7/ref=pd_ci_mcx_mh_mcx_views_0_image",
            },
          ],
        },
      ],
    },
  ],
};
