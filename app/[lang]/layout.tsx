import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import LenisProvider from "@/components/layout/LenisProvider";
import GsapProvider from "@/components/layout/GsapProvider";
import { i18n, Locale } from "@/lib/i18n";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wisata Bukit Lawang | Authentic Jungle Trekking",
  description: "Step Into the Wild: Authentic Jungle Trekking in Bukit Lawang. Embark on a life-changing journey through the ancient rainforests of Gunung Leuser National Park.",
};

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;

  return (
    <html lang={lang}>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased font-body bg-paper text-slate`}
      >
        <LenisProvider>
          <GsapProvider>
            <Navbar />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
            <WhatsAppFloat />
          </GsapProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
