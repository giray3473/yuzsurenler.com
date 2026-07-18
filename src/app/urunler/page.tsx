import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getProducts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ürünler",
  description:
    "Karel, Panasonic, Ericsson-LG, Samsung, Telesis, Yealink ve daha fazla markada telefon santrali, IP iletişim ve çevresel ürünler.",
};

export default function UrunlerPage() {
  const products = getProducts();

  return (
    <>
      <PageHero
        label="Ürünlerimiz"
        title="Markalar ve Çözümler"
        description="Sol menüdeki tüm ürün kategorileri — santralden network’e, kulaklıktan güvenlik sistemlerine."
      />

      <section className="bg-bg-elevated py-16 md:py-24">
        <div className="container-site grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.slug} delay={index * 0.03}>
              <Link
                href={`/urunler/${product.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-bg transition hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-display text-lg font-semibold text-navy">
                    {product.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">
                    {product.short}
                  </p>
                  <span className="mt-4 text-sm font-semibold text-navy transition group-hover:text-navy-soft">
                    İncele →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
