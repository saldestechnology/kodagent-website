export const locales = ["sv", "en", "no", "da"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "sv";

export const localeNames: Record<Locale, string> = {
  sv: "Svenska",
  en: "English",
  no: "Norsk",
  da: "Dansk",
};

export const localeFlags: Record<Locale, string> = {
  sv: "🇸🇪",
  en: "🇬🇧",
  no: "🇳🇴",
  da: "🇩🇰",
};
