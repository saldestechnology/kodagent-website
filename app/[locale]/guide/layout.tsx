import type { Metadata } from "next";

import { type Locale, locales } from "@/i18n.config";
import { getDictionary } from "../dictionaries";

const siteUrl = "https://kodagent.se";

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
    title: dict.metadata.guideTitle,
    description: dict.metadata.guideDescription,
    openGraph: {
      title: `${dict.metadata.guideTitle} | Kodagent`,
      description: dict.metadata.guideDescription,
      url: `${siteUrl}/${locale}/guide`,
      images: [
        {
          url: "/og-guide.png",
          width: 1200,
          height: 630,
          alt: dict.metadata.guideTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${dict.metadata.guideTitle} | Kodagent`,
      description: dict.metadata.guideDescription,
      images: ["/og-guide.png"],
    },
  };
}

export default function GuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
