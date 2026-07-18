import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getServiceBySlug, getServices } from "@/lib/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Hizmet" };
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function HizmetDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <PageHero
        label={`Hizmet ${service.number}`}
        title={service.title}
        description={service.description}
      />

      <section className="bg-bg-elevated py-16 md:py-24">
        <div className="container-site max-w-3xl">
          <Reveal>
            <h2 className="section-title text-3xl">Neler Sunuyoruz?</h2>
            <ul className="mt-8 space-y-4">
              {service.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-xl border border-line bg-bg px-5 py-4 text-fg"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/iletisim" className="btn btn-dark">
                Teklif Alın →
              </Link>
              <Link href="/hizmetler" className="btn btn-outline">
                Tüm Hizmetler
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
