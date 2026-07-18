"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import type { Project } from "@/lib/content";

type ProjectGalleryProps = {
  projects: Project[];
  limit?: number;
  showIntro?: boolean;
};

export function ProjectGallery({
  projects,
  limit,
  showIntro = true,
}: ProjectGalleryProps) {
  const items = limit ? projects.slice(0, limit) : projects;
  const [active, setActive] = useState<number | null>(null);

  const open = active !== null ? items[active] : null;

  return (
    <section className="bg-bg py-20 md:py-28">
      <div className="container-site">
        {showIntro ? (
          <Reveal>
            <p className="section-label">Proje Çalışmaları</p>
            <h2 className="section-title">Sahada Kanıtlanmış Çözümler</h2>
            <p className="section-lead">
              Kurulum, modernizasyon ve teknik servis projelerinden seçilmiş
              görseller.
            </p>
          </Reveal>
        ) : null}

        <div
          className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${showIntro ? "mt-12" : ""}`}
        >
          {items.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.04}>
              <button
                type="button"
                onClick={() => setActive(index)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl text-left"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent opacity-80 transition group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold">
                    {project.category}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    {project.title}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {open && active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-bg-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10]">
              <Image
                src={open.image}
                alt={open.title}
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold">
                  {open.category}
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-navy">
                  {open.title}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="btn btn-outline !min-h-10 !px-3"
                  aria-label="Önceki"
                  onClick={() =>
                    setActive((active - 1 + items.length) % items.length)
                  }
                >
                  ‹
                </button>
                <span className="text-sm text-fg-muted">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="btn btn-outline !min-h-10 !px-3"
                  aria-label="Sonraki"
                  onClick={() => setActive((active + 1) % items.length)}
                >
                  ›
                </button>
                <button
                  type="button"
                  className="btn btn-dark !min-h-10 !px-3"
                  aria-label="Kapat"
                  onClick={() => setActive(null)}
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
