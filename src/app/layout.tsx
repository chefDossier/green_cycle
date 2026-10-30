import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GreenCycle Cameroon Ltd | Circular Economy & Sustainability",
  description: "Transforming waste into valuable products, creating green jobs, and building a sustainable, climate-resilient Cameroon through innovative recycling solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-brand-bgLight text-brand-dark selection:bg-brand-green/10 selection:text-brand-green">
        {/* Intégration de la Navbar en haut de toutes les pages */}
        <Navbar />
        
        {/* Zone principale accueillant les différentes sections de la Landing Page */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Intégration du Footer monolithique à haut contraste */}
        <Footer />
      </body>
    </html>
  );
}