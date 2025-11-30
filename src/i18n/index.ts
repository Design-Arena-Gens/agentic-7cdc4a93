import { ar } from "./ar";
import { en } from "./en";

export type Locale = "ar" | "en";

export type Dictionary = Record<string, any>;

export const dictionaries = {
  ar: ar,
  en: en,
} as Record<Locale, Dictionary>;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.ar;
}

