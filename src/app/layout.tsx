import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Playfair_Display,
  Cormorant_Garamond,
  Great_Vibes,
} from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "One Weeding — Undangan Pernikahan Digital",
  description:
    "Buat undangan pernikahan digital yang romantis dan elegan. Bagikan momen bahagia Anda dengan mudah melalui undangan online One Weeding.",
  keywords: [
    "undangan pernikahan digital",
    "undangan online",
    "wedding invitation",
    "one weeding",
    "undangan romantis",
  ],
  openGraph: {
    title: "One Weeding — Undangan Pernikahan Digital",
    description:
      "Buat undangan pernikahan digital yang romantis dan elegan. Bagikan momen bahagia Anda dengan mudah.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfairDisplay.variable} ${cormorantGaramond.variable} ${greatVibes.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col">{children}</body>
    </html>
  );
}
