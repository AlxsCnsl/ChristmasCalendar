import type { ReactNode } from "react";

type HeaderProps = {
  /** Petite rangée d'icônes décoratives au-dessus du titre. */
  kicker: ReactNode;
  title: string;
  children?: ReactNode;
};

export function Header({ kicker, title, children }: HeaderProps) {
  return (
    <header className="px-4 pt-4 pb-8 text-center">
      <p aria-hidden className="flex items-center justify-center gap-3 text-4xl text-or">
        {kicker}
      </p>
      <h1 className="texte-dore mt-2 font-noel text-5xl leading-tight font-bold text-balance sm:text-7xl">
        {title}
      </h1>
      {children}
    </header>
  );
}
