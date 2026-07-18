import Image from "next/image";
import Link from "next/link";
import { getFeaturedService } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

const FEATURED_IMAGE =
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1400&q=80";

export function FeaturedService() {
  const service = getFeaturedService();

  return (
    <section className="bg-bg py-20 md:py-28">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={FEATURED_IMAGE}
              alt={service.title}
              fill
              className="object-cover transition duration-700 hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="section-label">Öne Çıkan Hizmet</p>
          <h2 className="section-title">{service.title}</h2>
          <p className="section-lead !mt-4">{service.description}</p>
          <ul className="mt-6 space-y-3">
            {service.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-fg md:text-base">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link href="/iletisim" className="btn btn-dark">
              Teklif Alın →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
