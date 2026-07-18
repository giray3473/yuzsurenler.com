import { getSite } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function TrustStrip() {
  const site = getSite();

  return (
    <section className="border-b border-line bg-bg-elevated">
      <div className="container-site">
        <Reveal>
          <ul className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {site.trust.map((item) => (
              <li key={item.label} className="px-2 py-7 text-center md:px-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-fg-muted">
                  {item.label}
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-navy md:text-xl">
                  {item.value}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
