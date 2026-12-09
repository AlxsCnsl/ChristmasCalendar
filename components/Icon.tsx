import type { IconBaseProps } from "react-icons";
import { ICONS, type IconName } from "@/data/icons";

/** Une icône nommée dans les données (`icon` d'une enveloppe ou d'un cadeau). Décorative. */
export function Icon({ name, ...props }: { name: IconName } & IconBaseProps) {
  const Svg = ICONS[name];
  return <Svg aria-hidden {...props} />;
}
