import type { CSSProperties } from "react";
import { TbCheck, TbLock } from "react-icons/tb";
import type { WishStatus } from "@/lib/requirements";

const TINTS: Record<WishStatus, string> = {
  open: "var(--color-houx)",
  done: "var(--color-or-fonce)",
  locked: "#8a8f8a",
  offPath: "#c4c8c4",
};

/** Le numéro du vœu, dans une boule de Noël. */
export function Bauble({ number, status }: { number: number; status: WishStatus }) {
  return (
    <span
      aria-hidden
      className={`boule shrink-0 font-noel text-xl font-bold text-neige sm:text-2xl ${
        status === "open" ? "boule-active" : ""
      }`}
      style={{ "--teinte": TINTS[status] } as CSSProperties}
    >
      {status === "done" ? <TbCheck strokeWidth={3} /> : status === "locked" ? <TbLock /> : number}
    </span>
  );
}
