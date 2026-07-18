import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ProjectGallery } from "@/components/ProjectGallery";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projeler",
  description:
    "Yüzsürenler proje ve saha çalışmalarından seçilmiş görseller: santral, IP, network ve teknik servis.",
};

export default function ProjelerPage() {
  const projects = getProjects();

  return (
    <>
      <PageHero
        label="Projeler"
        title="Sahada Kanıtlanmış Çözümler"
        description="Kurulum, modernizasyon ve teknik servis projelerinden bir kesit."
      />
      <ProjectGallery projects={projects} showIntro={false} />
      <CtaBand />
    </>
  );
}
