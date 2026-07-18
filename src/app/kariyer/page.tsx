import type { Metadata } from "next";
import { CareerForm } from "@/components/CareerForm";
import { PageHero } from "@/components/PageHero";
import { getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "İş Başvuru Formu",
  description:
    "Yüzsürenler insan kaynakları genel iş başvuru formu. Özgeçmişinizi gönderin, uygun pozisyonlarda değerlendirilsin.",
};

export default function KariyerPage() {
  const site = getSite();

  return (
    <>
      <PageHero
        label="İnsan Kaynakları"
        title="İş Başvuru Formu"
        description="Geleceğe güvenle bakın — genel başvuru ile ekibimize katılın."
      />

      <section className="bg-bg-elevated py-16 md:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="section-label">Kariyer</p>
            <h2 className="section-title text-3xl md:text-4xl">
              Bize Katılın
            </h2>
            <p className="section-lead !max-w-none">{site.career.intro}</p>
            <p className="mt-6 text-sm text-fg-muted">
              Sorularınız için:{" "}
              <a href={site.phoneHref} className="font-semibold text-navy">
                {site.phone}
              </a>{" "}
              ·{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold text-navy"
              >
                {site.email}
              </a>
            </p>
          </div>
          <CareerForm />
        </div>
      </section>
    </>
  );
}
