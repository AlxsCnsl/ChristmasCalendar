import type { IconType } from "react-icons";
import {
  TbBackpack,
  TbBattery4,
  TbCardboards,
  TbDeviceDesktop,
  TbDeviceDesktopUp,
  TbDeviceLaptop,
  TbDeviceSdCard,
  TbDrone,
  TbGift,
  TbHeadphones,
  TbKeyboard,
  TbMouse,
  TbRocket,
  TbTent,
  TbUsb,
} from "react-icons/tb";

/**
 * Icônes des enveloppes (cachet de cire) et des cadeaux sans photo (papier cadeau).
 * Dans les données : `icon: "drone"`. Pour en ajouter une : la choisir dans le jeu
 * Tabler (https://react-icons.github.io/react-icons/icons/tb/) et lui donner un nom ici.
 * Un seul jeu d'icônes pour tout le site : le compilateur n'a qu'un paquet à charger.
 */
export const ICONS = {
  batterie: TbBattery4,
  cadeau: TbGift,
  carteSd: TbDeviceSdCard,
  casque: TbHeadphones,
  casqueVr: TbCardboards,
  clavier: TbKeyboard,
  drone: TbDrone,
  ecran: TbDeviceDesktop,
  ecranSureleve: TbDeviceDesktopUp,
  fusee: TbRocket,
  portable: TbDeviceLaptop,
  sacADos: TbBackpack,
  souris: TbMouse,
  tente: TbTent,
  usb: TbUsb,
} satisfies Record<string, IconType>;

export type IconName = keyof typeof ICONS;
