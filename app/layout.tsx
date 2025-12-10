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

export const metadata: Metadata = {
  title: "Kodagent - AI Speed. Swedish Accountability.",
  description:
    "The antidote to vibe coding chaos. 30+ specialized AI agents backed by a Swedish senior developer who actually reads the code.",
  keywords: [
    "AI development",
    "Swedish developer",
    "code review",
    "AI agents",
    "web development",
  ],
  authors: [{ name: "Johan Öhman Saldes" }],
  openGraph: {
    title: "Kodagent - AI Speed. Swedish Accountability.",
    description:
      "The antidote to vibe coding chaos. 30+ specialized AI agents backed by a Swedish senior developer.",
    type: "website",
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
