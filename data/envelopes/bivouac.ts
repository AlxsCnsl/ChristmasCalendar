import { placeholderLinks } from "@/data/links";
import { PHOTOS } from "@/data/photos";
import type { Envelope } from "@/lib/types";

export const bivouac: Envelope = {
  slug: "rando-bivouac",
  title: "Rando & bivouac",
  icon: "tente",
  description: "De quoi dormir à la belle étoile (ou presque).",
  intro: "Cette année, j'ai été (presque) très sage. Pour mes nuits dehors, voici ma liste :",
  wishes: [
    {
      // Choix multiple : soit le matelas gonflable, soit le matelas mousse.
      id: "voeu-1",
      title: "Bien dormir",
      gifts: [
        {
          id: "matelas",
          name: "Matelas gonflable isolant MT900 (taille L)",
          pitch: "183 × 54 cm d'air isolé entre moi et le sol gelé.",
          price: 130,
          photo: PHOTOS.matelas,
          links: [
            {
              shop: "Decathlon",
              url: "https://www.decathlon.fr/p/matelas-gonflable-isolant-de-trekking-taille-l-183-x-54-cm-mt900/324574/c153c149m8975202",
            },
          ],
        },
        {
          id: "matelas-mousse",
          name: "Matelas mousse pliable MT500",
          pitch: "Increvable, se déplie en accordéon et sert aussi de siège à la pause.",
          price: 18,
          photo: PHOTOS.tapis,
          links: [
            {
              shop: "Decathlon",
              url: "https://www.decathlon.fr/p/matelas-mousse-de-trekking-pliable-180-x-55-cm-mt500/174619/c149c344m8492712",
            },
          ],
        },
      ],
    },

    {
      id: "voeu-2",
      title: "Le couchage",
      requires: "voeu-1",
      gifts: [
        {
          id: "sac-de-couchage",
          name: "Sac de couchage de trekking -5°C MT500",
          pitch: "Un cocon douillet jusqu'à -5 °C.",
          price: 105,
          photo: PHOTOS.sacDeCouchage,
          links: [
            {
              shop: "Decathlon",
              url: "https://www.decathlon.fr/p/sac-de-couchage-de-trekking-5degc-mt500/346375/c101c344m8799902",
            }
          ],

        },
      ],
    },
    {
      id: "voeu-3",
      title: "Un toit",
      requires: "voeu-2",
      gifts: [
        {
          id: "tente",
          name: "Tente tarp 1 place ultra-légère MT900",
          pitch: "Moins d'un kilo sur le dos, et un vrai toit au-dessus du duvet.",
          price: 150,
          photo: PHOTOS.tente,
          links: [
            {
              shop: "Decathlon",
              url: "https://www.decathlon.fr/p/tente-tarp-de-trekking-1-place-ultra-legere-et-ultra-compacte-mt900/343262/c193c382m8968612",
            },
          ],
        },
      ],
    },
  ],
};
