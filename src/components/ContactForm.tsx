"use client";

import { FormEvent, useState } from "react";
import { getSite } from "@/lib/content";

export function ContactForm() {
  const site = getSite();
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle",
  );

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="bg-bg-elevated py-20 md:py-28" id="iletisim-form">
      <div className="container-site grid gap-12 lg:grid-cols-2">
        <div>
          <p className="section-label">İletişim</p>
          <h2 className="section-title">Projenizi Başlatalım</h2>
          <p className="section-lead">
            Formu doldurun veya doğrudan arayın. Ekibimiz en kısa sürede size
            dönüş yapsın.
          </p>
          <ul className="mt-8 space-y-4 text-sm md:text-base">
            <li>
              <span className="block text-xs font-bold uppercase tracking-[0.12em] text-fg-muted">
                Telefon
              </span>
              <a
                href={site.phoneHref}
                className="mt-1 inline-block font-semibold text-navy hover:text-gold"
              >
                {site.phone}
              </a>
            </li>
            <li>
              <span className="block text-xs font-bold uppercase tracking-[0.12em] text-fg-muted">
                E-posta
              </span>
              <a
                href={`mailto:${site.email}`}
                className="mt-1 inline-block font-semibold text-navy hover:text-gold"
              >
                {site.email}
              </a>
            </li>
            <li>
              <span className="block text-xs font-bold uppercase tracking-[0.12em] text-fg-muted">
                Bölge
              </span>
              <span className="mt-1 block font-semibold text-navy">
                {site.region}
              </span>
            </li>
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-line bg-bg p-6 shadow-[var(--shadow-soft)] md:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-medium text-navy">
                Ad Soyad *
              </span>
              <input
                name="name"
                required
                className="w-full rounded-xl border border-line bg-bg-elevated px-4 py-3 text-sm outline-none ring-gold/40 transition focus:ring-2"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-navy">
                E-posta
              </span>
              <input
                name="email"
                type="email"
                className="w-full rounded-xl border border-line bg-bg-elevated px-4 py-3 text-sm outline-none ring-gold/40 transition focus:ring-2"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-navy">
                Telefon *
              </span>
              <input
                name="phone"
                required
                className="w-full rounded-xl border border-line bg-bg-elevated px-4 py-3 text-sm outline-none ring-gold/40 transition focus:ring-2"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-medium text-navy">
                Mesaj
              </span>
              <textarea
                name="message"
                rows={4}
                className="w-full resize-y rounded-xl border border-line bg-bg-elevated px-4 py-3 text-sm outline-none ring-gold/40 transition focus:ring-2"
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="btn btn-dark mt-5 w-full disabled:opacity-60"
          >
            {status === "loading" ? "Gönderiliyor…" : "Gönder →"}
          </button>

          {status === "ok" && (
            <p className="mt-3 text-sm text-green-700" role="status">
              Mesajınız alındı. En kısa sürede dönüş yapacağız.
            </p>
          )}
          {status === "error" && (
            <p className="mt-3 text-sm text-red-700" role="alert">
              Gönderim başarısız. Lütfen telefon ile iletişime geçin.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
