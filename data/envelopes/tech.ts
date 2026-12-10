import { PHOTOS } from "@/data/photos";
import type { Envelope } from "@/lib/types";

export const tech: Envelope = {
  slug: "tech",
  title: "High-tech",
  icon: "portable",
  description: "Des lunettes pour voler, un téléphone qui se répare au tournevis.",
  wishes: [
    {
      id: "voeu-1",
      title: "Un nouveau téléphone",
      gifts: [
        {
          id: "fairphone",
          name: "Fairphone 6 (neuf ou occasion)",
          pitch: "Un téléphone qui se démonte au tournevis : la batterie s'use, on la change, pas le téléphone.",
          price: 700,
          photo: PHOTOS.fairphone,
          links: [
            {
              shop: "Fairphone",
              url: "https://www.fairphone.com/fr/the-fairphone-gen-6",
            },
          ],
        },
      ],
    },
  ],
};
