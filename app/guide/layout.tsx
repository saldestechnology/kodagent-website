import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prompt Engineering Guide",
  description:
    "Omfattande guide för prompt engineering på svenska. Lär dig använda AI effektivt med tekniker från grunderna till avancerade metoder.",
  openGraph: {
    title: "Prompt Engineering Guide | Kodagent",
    description:
      "Omfattande guide för prompt engineering på svenska. Lär dig använda AI effektivt med tekniker från grunderna till avancerade metoder.",
    url: "/guide",
    images: [
      {
        url: "/og-guide.png",
        width: 1200,
        height: 630,
        alt: "Kodagent Prompt Engineering Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prompt Engineering Guide | Kodagent",
    description:
      "Omfattande guide för prompt engineering på svenska. Lär dig använda AI effektivt.",
    images: ["/og-guide.png"],
  },
};

export default function GuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
