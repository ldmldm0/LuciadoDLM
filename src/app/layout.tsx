import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NexaAI Cloud | Plataforma SaaS de Asistentes IA (WhatsApp, Llamadas y CRM)",
  description:
    "Asistentes de Inteligencia Artificial 24/7 para WhatsApp, llamadas telefónicas y bandeja omnicanal, diseñados para clínicas, restaurantes, barberías, inmobiliarias y empresas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0F172A]">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
