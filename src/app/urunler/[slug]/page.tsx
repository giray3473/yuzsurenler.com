import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getProductBySlug, getProducts } from "@/lib/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Ürün" };
  return {
    title: product.title,
    description: product.description,
  };
}

export default async function UrunDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <>
      <PageHero
        label="Ürünler"
        title={product.title}
        description={product.description}
      />

      <section className="bg-bg-elevated py-16 md:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="section-label">Kategori İçeriği</p>
            <h2 className="section-title text-3xl">Ürün Grupları</h2>
            <ul className="mt-6 space-y-3">
              {product.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-xl border border-line bg-bg px-5 py-3.5 text-sm text-fg md:text-base"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/iletisim" className="btn btn-dark">
                Teklif Alın →
              </Link>
              <Link href="/urunler" className="btn btn-outline">
                Tüm Ürünler
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
