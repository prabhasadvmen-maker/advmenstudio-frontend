import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Deterministic pseudo-random in [0,1) — safe for prerendering (no Math.random). */
export function seeded(index: number, salt = 1): number {
  const x = Math.sin((index + 1) * 12.9898 * salt) * 43758.5453;
  return x - Math.floor(x);
}

export const pad2 = (n: number) => String(n).padStart(2, "0");
