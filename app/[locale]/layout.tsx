import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Caveat, Inter, Playfair_Display } from "next/font/google";

import { type Locale, locales } from "@/i18n.config";
import { getDictionary } from "./dictionaries";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600"],
});

const siteUrl = "https://kodagent.se";

const localeToOgLocale: Record<Locale, string> = {
  sv: "sv_SE",
  en: "en_US",
  no: "nb_NO",
  da: "da_DK",
};

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    return {};
  }

  const dict = await getDictionary(locale as Locale);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: dict.metadata.title,
      template: dict.metadata.titleTemplate,
    },
    description: dict.metadata.description,
    keywords: [
      "AI development",
      "Swedish developer",
      "code review",
      "AI agents",
      "web development",
      "prompt engineering",
      "AI coding assistant",
    ],
    authors: [{ name: "Johan Öhman Saldes" }],
    creator: "Johan Öhman Saldes",
    publisher: "Kodagent AB",
    openGraph: {
      type: "website",
      locale: localeToOgLocale[locale as Locale],
      url: `${siteUrl}/${locale}`,
      siteName: "Kodagent",
      title: dict.metadata.title,
      description: dict.metadata.description,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: dict.metadata.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.metadata.title,
      description: dict.metadata.description,
      images: ["/og-image.png"],
      creator: "@kodagent",
    },
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        sv: `${siteUrl}/sv`,
        en: `${siteUrl}/en`,
        no: `${siteUrl}/no`,
        da: `${siteUrl}/da`,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body
        className={`${inter.variable} ${playfair.variable} ${caveat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
