import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Kalite Politikamız",
  description:
    "Yüzsürenler kalite politikası: ürün kalitesi, müşteri memnuniyeti, teknoloji takibi, eğitim, sürekli gelişim, etik ve çevre.",
};

export default function KalitePage() {
  const site = getSite();
  const quality = site.quality;

  return (
    <>
      <PageHero
        label="Kurumsal"
        title="Kalite Politikamız"
        description="Kalite ve güven — her adımda özenli hizmet."
      />

      <section className="bg-bg-elevated py-16 md:py-24">
        <div className="container-site max-w-3xl">
          <Reveal>
            <p className="text-base leading-relaxed text-fg-muted md:text-lg">
              {quality.intro}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4">
            {quality.sections.map((section, index) => (
              <Reveal key={section.title} delay={index * 0.04}>
                <article className="rounded-2xl border border-line bg-bg p-6">
                  <h2 className="font-display text-lg font-semibold text-navy">
                    {section.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted md:text-base">
                    {section.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-10 text-sm leading-relaxed text-fg-muted md:text-base">
              {quality.closing}
            </p>
            <Link href="/hakkimizda" className="btn btn-outline mt-8 inline-flex">
              ← Hakkımızda
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
