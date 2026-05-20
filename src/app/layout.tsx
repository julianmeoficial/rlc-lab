import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Syne } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const syne = Syne({ variable: "--font-syne", subsets: ["latin"], weight: ["400", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "RLC Simulator",
  description:
    "Simulación interactiva del circuito RLC en corriente alterna: EDO, RK4, impedancia y diagrama fasorial.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} font-sans text-base leading-relaxed bg-[var(--color-bg-canvas)] text-[var(--color-text-primary)] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
