import type { ReactNode } from "react";
import { TbCookie, TbHeartFilled, TbMail, TbMilk } from "react-icons/tb";

const DEFAULT_INTRO = "Cette année, j'ai été (presque) très sage. Voici ma liste :";

/** La feuille de papier à lettre, avec son tampon du Pôle Nord. */
export function Letter({ intro = DEFAULT_INTRO, children }: { intro?: string; children: ReactNode }) {
  return (
    <article className="lettre relative rounded-sm py-8 pr-4 pl-5 text-encre sm:px-12 sm:py-12">
      <span
        aria-hidden
        className="tampon absolute top-3 right-3 grid size-16 place-items-center text-center text-[0.55rem] leading-tight font-black tracking-wider uppercase sm:top-4 sm:right-4 sm:size-24 sm:text-[0.65rem]"
      >
        Pôle
        <br />
        Nord
        <br />
        <span>
          <TbMail /> 24/12
        </span>
      </span>

      <p className="pr-16 font-noel text-4xl font-bold text-houx sm:pr-0 sm:text-5xl">Cher Père Noël,</p>
      <p className="mt-3 max-w-md text-lg text-pretty">{intro}</p>

      <div className="mt-4">{children}</div>

      <p className="mt-6 text-right font-noel text-3xl font-bold text-houx">
        Gros bisous <TbHeartFilled aria-hidden />
      </p>
      <p className="mt-2 text-right text-sm text-encre/70">
        PS&nbsp;: les cookies sont à côté de la cheminée <TbCookie aria-hidden />
        <TbMilk aria-hidden />
      </p>
    </article>
  );
}
