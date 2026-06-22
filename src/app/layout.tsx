import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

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
    "Buat undangan pernikahan digital yang elegan dan modern. Bagikan momen bahagia Anda dengan mudah melalui undangan online One Weeding.",
  keywords: [
    "undangan pernikahan digital",
    "undangan online",
    "wedding invitation",
    "one weeding",
  ],
  openGraph: {
    title: "One Weeding — Undangan Pernikahan Digital",
    description:
      "Buat undangan pernikahan digital yang elegan dan modern. Bagikan momen bahagia Anda dengan mudah.",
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
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-dvh flex flex-col">{children}</body>
    </html>
  );
}
