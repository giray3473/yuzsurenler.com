import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Yüzsürenler ile iletişime geçin. Telefon santrali, IP iletişim ve teknik servis teklifi alın.",
};

export default function IletisimPage() {
  const site = getSite();

  return (
    <>
      <PageHero
        label="İletişim"
        title="Projenizi Konuşalım"
        description={`${site.phone} · ${site.email} · ${site.region}`}
      />
      <ContactForm />
    </>
  );
}
