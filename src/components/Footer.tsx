import Link from "next/link";
import { getSite, navLinks } from "@/lib/content";

const extraLinks = [
  { href: "/hakkimizda/kalite", label: "Kalite Politikası" },
];

export function Footer() {
  const site = getSite();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-bold tracking-tight">
            YÜZSÜRENLER
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">
            {site.legalName}. {site.founded}&apos;den bu yana {site.region}{" "}
            için telefon santrali ve IP iletişim çözümleri.
          </p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
            Hızlı Menü
          </p>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/75 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {extraLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/75 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
            İletişim
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li>
              <a href={site.phoneHref} className="hover:text-white">
                Tel: {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
            <li>{site.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Tüm hakları saklıdır.
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Telefon Santral Hizmetleri · Bursa </span>
            <span className="hidden text-white/25 sm:inline" aria-hidden>
              ·
            </span>
            <a
              href={site.credit.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gold transition hover:text-gold-soft"
            >
              {site.credit.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
