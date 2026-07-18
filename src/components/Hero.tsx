import Image from "next/image";
import Link from "next/link";
import { getSite } from "@/lib/content";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=80";

export function Hero() {
  const site = getSite();

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-navy text-white">
      <Image
        src={HERO_IMAGE}
        alt="Modern ofis iletişim ortamı"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 to-navy/35" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(191,163,153,0.28),transparent_50%)]" />

      <div className="container-site relative z-10 pb-16 pt-32 md:pb-24 md:pt-40">
        <p className="section-label !text-gold-soft">{site.hero.eyebrow}</p>
        <h1 className="font-display max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
          {site.hero.title}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
          {site.hero.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={site.hero.primaryCta.href} className="btn btn-primary">
            {site.hero.primaryCta.label} →
          </Link>
          <a href={site.hero.secondaryCta.href} className="btn btn-ghost">
            {site.hero.secondaryCta.label} →
          </a>
        </div>
      </div>
    </section>
  );
}
