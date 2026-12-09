import { TbCheck, TbCircleFilled, TbLock, TbSnowflake } from "react-icons/tb";

const ITEMS = [
  { icon: <TbCircleFilled className="text-houx" />, label: "à choisir" },
  { icon: <TbLock />, label: "pas encore" },
  { icon: <TbCheck className="text-or" />, label: "dans la hotte" },
  { icon: <TbSnowflake />, label: "autre chemin" },
];

export function Legend() {
  return (
    <ul className="mt-5 flex flex-wrap justify-center gap-2 text-sm">
      {ITEMS.map(({ icon, label }) => (
        <li key={label} className="rounded-full bg-sapin-fonce/70 px-3 py-1 ring-1 ring-or/50">
          <span aria-hidden>{icon}</span> {label}
        </li>
      ))}
    </ul>
  );
}
