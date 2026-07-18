"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "ok" | "error";

export function ServiceForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, formType: "service" }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-line bg-bg p-6 shadow-[var(--shadow-soft)] md:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="field-label">Ad Soyad *</span>
          <input name="name" required className="field" />
        </label>
        <label className="block">
          <span className="field-label">Firma</span>
          <input name="company" className="field" />
        </label>
        <label className="block">
          <span className="field-label">Telefon *</span>
          <input name="phone" required className="field" />
        </label>
        <label className="block">
          <span className="field-label">E-posta</span>
          <input name="email" type="email" className="field" />
        </label>
        <label className="block">
          <span className="field-label">Talep Türü</span>
          <select name="requestType" className="field" defaultValue="ariza">
            <option value="ariza">Arıza</option>
            <option value="bakim">Bakım</option>
            <option value="montaj">Montaj</option>
            <option value="demontaj">Demontaj</option>
            <option value="diger">Diğer</option>
          </select>
        </label>
        <label className="block">
          <span className="field-label">Ürün / Marka</span>
          <input
            name="product"
            className="field"
            placeholder="Karel, Panasonic, Yealink..."
          />
        </label>
        <label className="block">
          <span className="field-label">Model</span>
          <input name="model" className="field" />
        </label>
        <label className="block">
          <span className="field-label">Seri No</span>
          <input name="serialNumber" className="field" />
        </label>
        <label className="block sm:col-span-2">
          <span className="field-label">Servis Adresi</span>
          <input name="serviceAddress" className="field" />
        </label>
        <label className="block sm:col-span-2">
          <span className="field-label">Talep / Arıza Açıklaması *</span>
          <textarea
            name="description"
            required
            rows={5}
            className="field resize-y"
            placeholder="Sorunu veya talebinizi detaylı yazın..."
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-dark mt-5 w-full disabled:opacity-60"
      >
        {status === "loading" ? "Gönderiliyor…" : "Servis Talebi Gönder →"}
      </button>

      {status === "ok" && (
        <p className="mt-3 text-sm text-green-700" role="status">
          Servis talebiniz alındı. En kısa sürede sizinle iletişime geçeceğiz.
        </p>
      )}
      {status === "error" && (
        <p className="mt-3 text-sm text-red-700" role="alert">
          Gönderim başarısız. Lütfen telefon ile ulaşın: (224) 256-9900
        </p>
      )}
    </form>
  );
}
