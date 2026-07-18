import { AboutBlock } from "@/components/AboutBlock";
import { ContactForm } from "@/components/ContactForm";
import { CtaBand } from "@/components/CtaBand";
import { FeaturedService } from "@/components/FeaturedService";
import { Hero } from "@/components/Hero";
import { PartnerMarquee } from "@/components/PartnerMarquee";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ServiceGrid } from "@/components/ServiceGrid";
import { TrustStrip } from "@/components/TrustStrip";
import { getProjects } from "@/lib/content";

export default function HomePage() {
  const projects = getProjects();

  return (
    <>
      <Hero />
      <TrustStrip />
      <PartnerMarquee />
      <ServiceGrid />
      <FeaturedService />
      <AboutBlock />
      <ProjectGallery projects={projects} limit={6} />
      <CtaBand />
      <ContactForm />
    </>
  );
}
