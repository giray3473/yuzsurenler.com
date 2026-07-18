import { getSite } from "@/lib/content";

export function JsonLd() {
  const site = getSite();

  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.legalName,
    alternateName: site.name,
    description: site.hero.description,
    foundingDate: String(site.founded),
    url: "https://yuzsurenler.com",
    telephone: "+902242569900",
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressCountry: "TR",
    },
    areaServed: site.region,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
