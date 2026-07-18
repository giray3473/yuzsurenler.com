import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { getSite } from "@/lib/content";

const CTA_IMAGE =
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1800&q=80";

export function CtaBand() {
  const site = getSite();

  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
      <Image
        src={CTA_IMAGE}
        alt=""
        fill
        className="object-cover opacity-30"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/70" />
      <div className="container-site relative z-10">
        <Reveal>
          <h2 className="font-display max-w-2xl text-3xl font-bold tracking-tight md:text-5xl">
            {site.cta.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            {site.cta.description}
          </p>
          <div className="mt-8">
            <Link href={site.cta.button.href} className="btn btn-primary">
              {site.cta.button.label} →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
