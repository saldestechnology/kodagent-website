"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HiOutlineGlobeAlt, HiOutlineChevronDown } from "react-icons/hi";

import { type Locale, locales, localeNames, localeFlags } from "@/i18n.config";
import type { Dictionary } from "../dictionaries";

export function LanguageSwitcher({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Get the path without the locale prefix
  const getPathWithoutLocale = () => {
    const segments = pathname.split("/");
    if (locales.includes(segments[1] as Locale)) {
      return `/${segments.slice(2).join("/")}`;
    }
    return pathname;
  };

  const pathWithoutLocale = getPathWithoutLocale();

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-xs font-swiss uppercase tracking-widest hover:text-[#D02121] transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D02121] focus:ring-offset-2"
        aria-label={dict.languageSwitcher.label}
        aria-expanded={isOpen}
      >
        <HiOutlineGlobeAlt className="w-4 h-4" aria-hidden="true" />
        <span>{localeFlags[locale]}</span>
        <span className="hidden sm:inline">{localeNames[locale]}</span>
        <HiOutlineChevronDown
          className={`w-3 h-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
            onKeyDown={(e) => e.key === "Escape" && setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Dropdown */}
          <div className="absolute right-0 top-full mt-2 z-50 bg-white border border-gray-200 shadow-lg min-w-[160px]">
            <ul
              className="py-2"
              role="listbox"
              aria-label={dict.languageSwitcher.label}
            >
              {locales.map((loc) => (
                <li key={loc}>
                  <Link
                    href={`/${loc}${pathWithoutLocale}`}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2 text-sm font-swiss hover:bg-gray-50 transition-colors ${
                      loc === locale
                        ? "text-[#D02121] font-bold"
                        : "text-gray-700"
                    }`}
                    role="option"
                    aria-selected={loc === locale}
                  >
                    <span>{localeFlags[loc]}</span>
                    <span>{localeNames[loc]}</span>
                    {loc === locale && (
                      <span className="ml-auto text-[10px] uppercase tracking-widest text-gray-400">
                        {dict.languageSwitcher.current}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
