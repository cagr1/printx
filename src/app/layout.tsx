import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppSticky } from "@/components/layout/WhatsAppSticky";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PrintX EC | Empaques para Repostería en Ecuador",
  description: "Cajas de cartulina, bases MDF, toppers 3D y cajas para guaguas en Riobamba, Ecuador. Personalizamos tus diseños para que tu repostería destaque.",
  keywords: ["empaques", "repostería", "cajas", "toppers", "Riobamba", "Ecuador", "bases MDF"],
  openGraph: {
    title: "PrintX EC | Empaques para Repostería",
    description: "Cajas de cartulina, bases MDF, toppers 3D y más. Personalizamos tus diseños.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground font-sans`}
      >
        <Header />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
        <WhatsAppSticky />
      </body>
    </html>
  );
}
