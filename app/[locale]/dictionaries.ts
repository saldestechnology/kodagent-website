import "server-only";

import type { Locale } from "@/i18n.config";

const dictionaries = {
  sv: () => import("@/dictionaries/sv.json").then((module) => module.default),
  en: () => import("@/dictionaries/en.json").then((module) => module.default),
  no: () => import("@/dictionaries/no.json").then((module) => module.default),
  da: () => import("@/dictionaries/da.json").then((module) => module.default),
};

export const getDictionary = async (locale: Locale) => dictionaries[locale]();

export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;
