import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BackToTop } from "@/components/BackToTop";
import { JsonLd } from "@/components/JsonLd";
import { getSite } from "@/lib/content";
import "./globals.css";

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
});

const display = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
});

const site = getSite();

export const metadata: Metadata = {
  metadataBase: new URL("https://yuzsurenler.com"),
  title: {
    default: `${site.name} | Telefon Santral Hizmetleri`,
    template: `%s | ${site.name}`,
  },
  description:
    "1978'den bu yana Bursa'da telefon santralleri, IP iletişim, video konferans ve teknik servis. Karel, Panasonic, Ericsson-LG ve daha fazlası.",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: site.name,
    title: `${site.name} | Telefon Santral Hizmetleri`,
    description: site.hero.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${body.variable} ${display.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <JsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
