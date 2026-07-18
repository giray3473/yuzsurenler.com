import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServiceForm } from "@/components/ServiceForm";
import { getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Servis Talep Formu",
  description:
    "Yüzsürenler teknik servis talep formu. Arıza, bakım, montaj ve demontaj taleplerinizi iletin.",
};

export default function ServisPage() {
  const site = getSite();

  return (
    <>
      <PageHero
        label="Servis"
        title="Servis Talep Formu"
        description="Arıza, bakım veya montaj talebinizi iletin; teknik ekibimiz size dönüş yapsın."
      />

      <section className="bg-bg-elevated py-16 md:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="section-label">Teknik Destek</p>
            <h2 className="section-title text-3xl md:text-4xl">
              Hızlı Servis Desteği
            </h2>
            <p className="section-lead">
              Telefon santrali, IP sistem ve çevresel donanımlarınız için arıza,
              bakım, montaj ve demontaj taleplerinizi bu form üzerinden
              iletebilirsiniz.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-fg-muted">
              <li>· Acil arızalar için doğrudan arayın: {site.phone}</li>
              <li>· Form gönderimleri kayıt altına alınır</li>
              <li>· E-posta bildirimi yakında aktif olacaktır</li>
            </ul>
          </div>
          <ServiceForm />
        </div>
      </section>
    </>
  );
}
