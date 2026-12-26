import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Titillium_Web } from "next/font/google";
import "./globals.css";

const titillium = Titillium_Web({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-titillium",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "VR Formula 1 Technology Evolution Museum | FYP Showcase",
  description:
    "Explore 75 years of Formula 1 engineering evolution in fully immersive Virtual Reality for Meta Quest 3 — 1950 Early Era, 1990 Aerodynamic Era, and 2025 Modern Hybrid Era.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${titillium.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans antialiased selection:bg-f1red selection:text-white">
        {children}
      </body>
    </html>
  );
}
