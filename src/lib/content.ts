import site from "../../content/site.json";
import hizmetler from "../../content/hizmetler.json";
import partners from "../../content/partners.json";
import projects from "../../content/projects.json";
import urunler from "../../content/urunler.json";

export type Site = typeof site;
export type Service = (typeof hizmetler)[number];
export type Partner = (typeof partners)[number];
export type Project = (typeof projects)[number];
export type Product = (typeof urunler)[number];

export function getSite(): Site {
  return site;
}

export function getServices(): Service[] {
  return hizmetler;
}

export function getServiceBySlug(slug: string): Service | undefined {
  return hizmetler.find((s) => s.slug === slug);
}

export function getFeaturedService(): Service {
  return hizmetler.find((s) => s.featured) ?? hizmetler[0];
}

export function getPartners(): Partner[] {
  return partners;
}

export function getProjects(): Project[] {
  return projects;
}

export function getProducts(): Product[] {
  return urunler;
}

export function getProductBySlug(slug: string): Product | undefined {
  return urunler.find((p) => p.slug === slug);
}

export const navLinks = [
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/urunler", label: "Ürünler" },
  { href: "/projeler", label: "Projeler" },
  { href: "/servis", label: "Servis" },
  { href: "/kariyer", label: "Kariyer" },
  { href: "/iletisim", label: "İletişim" },
] as const;
