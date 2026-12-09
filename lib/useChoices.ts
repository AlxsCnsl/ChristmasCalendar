"use client";

import { useSyncExternalStore } from "react";
import type { Choices } from "./types";

/** Les choix de toutes les enveloppes : { [slug]: { [wishId]: giftId } }. */
export type AllChoices = Readonly<Record<string, Choices>>;

/**
 * Une seule hotte pour toutes les enveloppes. Les choix sont gardés en mémoire
 * et recopiés dans le localStorage du navigateur (pas de base de données).
 * Si le stockage est bloqué (navigation privée…), le site marche quand même.
 */
const STORAGE_KEY = "liste-pere-noel:hotte:v1";
const EMPTY_ALL: AllChoices = Object.freeze({});
export const NO_CHOICES: Choices = Object.freeze({});

let current: AllChoices | null = null;
const listeners = new Set<() => void>();

const isRecordOf = (value: unknown, check: (v: unknown) => boolean) =>
  !!value && typeof value === "object" && !Array.isArray(value) && Object.values(value).every(check);

function load(): AllChoices {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (isRecordOf(parsed, (v) => isRecordOf(v, (g) => typeof g === "string"))) {
      return parsed as AllChoices;
    }
  } catch {
    // stockage indisponible ou contenu illisible : on repart de zéro
  }
  return EMPTY_ALL;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): AllChoices {
  current ??= load();
  return current;
}

function getServerSnapshot(): AllChoices {
  return EMPTY_ALL;
}

function persist(next: AllChoices) {
  current = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // tant pis : les choix restent en mémoire pour cette visite
  }
  listeners.forEach((l) => l());
}

/** Remplace les choix d'une enveloppe. */
export function saveChoices(slug: string, next: Choices) {
  const others = Object.fromEntries(Object.entries(getSnapshot()).filter(([s]) => s !== slug));
  persist(Object.keys(next).length > 0 ? { ...others, [slug]: next } : others);
}

/** Vide toute la hotte. */
export function clearAllChoices() {
  persist(EMPTY_ALL);
}

export function useAllChoices(): AllChoices {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
