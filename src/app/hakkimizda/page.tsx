import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "1978'den bu yana Bursa'da telefon santrali ve IP iletişim hizmetleri sunan Yüzsürenler hakkında.",
};

export default function HakkimizdaPage() {
  const site = getSite();

  return (
    <>
      <PageHero
        label="Kurumsal"
        title="Köklü Tecrübe. Güvenilir Hizmet."
        description={site.about.lead}
      />

      <section className="bg-bg-elevated py-16 md:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="section-title text-3xl md:text-4xl">Firma Hikayesi</h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              {site.about.body}
            </p>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              Telekomünikasyon alanında bakım, onarım, montaj, demontaj, alım ve
              satım faaliyetlerinde bulunuyor; haberleşme cihazları ve telefon
              santrallerini toptan ve perakende olarak müşterilerimize sunuyoruz.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/iletisim" className="btn btn-dark inline-flex">
                Bizimle İletişime Geçin →
              </Link>
              <Link href="/hakkimizda/kalite" className="btn btn-outline inline-flex">
                Kalite Politikası
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-4">
              <article className="rounded-2xl border border-line bg-bg p-6">
                <h3 className="font-display text-lg font-semibold text-navy">
                  Misyon
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {site.mission}
                </p>
              </article>
              <article className="rounded-2xl border border-line bg-bg p-6">
                <h3 className="font-display text-lg font-semibold text-navy">
                  Vizyon
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {site.vision}
                </p>
              </article>
              <article className="rounded-2xl border border-line bg-bg p-6">
                <h3 className="font-display text-lg font-semibold text-navy">
                  Kalite Politikası
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {site.quality.intro}
                </p>
                <Link
                  href="/hakkimizda/kalite"
                  className="mt-3 inline-block text-sm font-semibold text-navy hover:text-navy-soft"
                >
                  Devamını oku →
                </Link>
              </article>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
