import type { Metadata } from "next";
import { Inter, Press_Start_2P } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--f-sans" });
const pixel = Press_Start_2P({ subsets: ["latin"], weight: "400", variable: "--f-pixel" });

export const metadata: Metadata = {
  title: "The Legacy of the World | ROM de SNES",
  description: "Download exclusivo para membros autorizados.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${pixel.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
