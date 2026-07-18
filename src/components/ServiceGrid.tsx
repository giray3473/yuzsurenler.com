import Link from "next/link";
import { getServices } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function ServiceGrid() {
  const services = getServices();

  return (
    <section className="bg-bg-elevated py-20 md:py-28">
      <div className="container-site">
        <Reveal>
          <p className="section-label">Hizmetlerimiz</p>
          <h2 className="section-title">Kapsamlı İletişim Çözümleri</h2>
          <p className="section-lead">
            Santral kurulumundan IP geçişine, network altyapısından teknik
            servise kadar uçtan uca profesyonel hizmet.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.05}>
              <Link
                href={`/hizmetler/${service.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-bg p-6 transition duration-300 hover:-translate-y-1 hover:border-navy/20 hover:shadow-[var(--shadow-soft)]"
              >
                <span className="font-display text-sm font-bold text-gold">
                  {service.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-navy">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">
                  {service.short}
                </p>
                <span className="mt-5 text-sm font-semibold text-navy transition group-hover:text-gold">
                  İncele →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
