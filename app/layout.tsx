import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Yellowtail } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const yellowtail = Yellowtail({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-yellowtail",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lacadé — El bodegón de Racing Club | Villa del Parque",
  description:
    "Bodegón oficial de Racing Club en la sede social de Villa del Parque. Parrilla, milanesas con nombre de ídolo y la mística académica en la mesa. Reservá la tuya.",
  openGraph: {
    title: "Lacadé — El bodegón de Racing Club",
    description:
      "Parrilla, milanesas con nombre de ídolo y la mística académica en la mesa. Nogoyá 3065, Villa del Parque.",
    locale: "es_AR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#101c33",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${anton.variable} ${archivo.variable} ${yellowtail.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
