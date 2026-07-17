import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function readingTime(text: string) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(2, Math.ceil(words / 220));
}
