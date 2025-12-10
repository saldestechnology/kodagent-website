import type { Metadata } from "next";
import { Caveat, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kodagent - AI Speed. Swedish Accountability.",
    template: "%s | Kodagent",
  },
  description:
    "The antidote to vibe coding chaos. 30+ specialized AI agents backed by a Swedish senior developer who actually reads the code.",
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
    locale: "sv_SE",
    url: siteUrl,
    siteName: "Kodagent",
    title: "Kodagent - AI Speed. Swedish Accountability.",
    description:
      "The antidote to vibe coding chaos. 30+ specialized AI agents backed by a Swedish senior developer who actually reads the code.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kodagent - AI Speed. Swedish Accountability.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kodagent - AI Speed. Swedish Accountability.",
    description:
      "The antidote to vibe coding chaos. 30+ specialized AI agents backed by a Swedish senior developer.",
    images: ["/og-image.png"],
    creator: "@kodagent",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv">
      <body
        className={`${inter.variable} ${playfair.variable} ${caveat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
