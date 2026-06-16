import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dia Aberto FAFP",
  description: "Faculdade de Arquitectura e Planeamento Físico - Universidade Eduardo Mondlane. Calendário de eventos de Junho 2026.",
  keywords: ["FAFP", "UEM", "Universidade Eduardo Mondlane", "Arquitectura", "Planeamento Físico", "Dia Aberto", "Dia do Graduado"],
  authors: [{ name: "FAFP - UEM" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Dia Aberto FAFP",
    description: "Faculdade de Arquitectura e Planeamento Físico da Universidade Eduardo Mondlane",
    siteName: "FAFP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dia Aberto FAFP",
    description: "Faculdade de Arquitectura e Planeamento Físico da Universidade Eduardo Mondlane",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
