import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hizmetler",
  description:
    "Telefon santralleri, IP iletişim, video konferans, network, çağrı merkezi ve teknik servis hizmetleri.",
};

export default function HizmetlerPage() {
  const services = getServices();

  return (
    <>
      <PageHero
        label="Hizmetler"
        title="Kapsamlı İletişim Çözümleri"
        description="Santral kurulumundan IP geçişine, network altyapısından teknik servise kadar uçtan uca profesyonel hizmet."
      />

      <section className="bg-bg-elevated py-16 md:py-24">
        <div className="container-site grid gap-4">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.04}>
              <Link
                href={`/hizmetler/${service.slug}`}
                className="group grid gap-4 rounded-2xl border border-line bg-bg p-6 transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8 md:p-8"
              >
                <span className="font-display text-2xl font-bold text-gold">
                  {service.number}
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold text-navy md:text-2xl">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted md:text-base">
                    {service.description}
                  </p>
                </div>
                <span className="text-sm font-semibold text-navy transition group-hover:text-gold">
                  Detay →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
