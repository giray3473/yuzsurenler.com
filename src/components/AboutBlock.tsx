import Link from "next/link";
import { Counter } from "@/components/Counter";
import { Reveal } from "@/components/Reveal";
import { getSite } from "@/lib/content";

export function AboutBlock() {
  const site = getSite();

  return (
    <section className="border-y border-line bg-bg-elevated py-20 md:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal>
          <p className="section-label">{site.about.eyebrow}</p>
          <h2 className="section-title">{site.about.title}</h2>
          <p className="section-lead">{site.about.lead}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-muted">
            {site.about.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/iletisim" className="btn btn-dark">
              İletişime Geçin →
            </Link>
            <Link href="/hizmetler" className="btn btn-outline">
              Hizmetleri Gör →
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid gap-8 rounded-2xl border border-line bg-bg p-8 md:grid-cols-3 lg:grid-cols-1 lg:gap-10">
            {site.about.stats.map((stat) => (
              <Counter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
