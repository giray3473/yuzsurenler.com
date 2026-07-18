import { getPartners } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function PartnerMarquee() {
  const partners = getPartners();
  const loop = [...partners, ...partners];

  return (
    <section className="overflow-hidden border-b border-line bg-bg py-12">
      <div className="container-site">
        <Reveal>
          <p className="text-center text-xs font-bold uppercase tracking-[0.16em] text-fg-muted">
            Güvenle Çalıştığımız Markalar
          </p>
        </Reveal>
      </div>
      <div className="relative mt-8">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent md:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent md:w-28" />
        <div className="marquee-track gap-4 px-4">
          {loop.map((partner, i) => (
            <div
              key={`${partner.slug}-${i}`}
              className="flex h-14 min-w-[160px] items-center justify-center rounded-xl border border-line bg-bg-elevated px-6 shadow-[var(--shadow-soft)]"
            >
              <span className="font-display text-sm font-semibold tracking-wide text-navy">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
