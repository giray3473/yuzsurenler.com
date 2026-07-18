"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "ok" | "error";

export function CareerForm() {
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
        body: JSON.stringify({ ...data, formType: "career" }),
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
          <span className="field-label">Ad *</span>
          <input name="firstName" required className="field" />
        </label>
        <label className="block">
          <span className="field-label">Soyad *</span>
          <input name="lastName" required className="field" />
        </label>
        <label className="block">
          <span className="field-label">E-posta *</span>
          <input name="email" type="email" required className="field" />
        </label>
        <label className="block">
          <span className="field-label">Telefon *</span>
          <input name="phone" required className="field" />
        </label>
        <label className="block">
          <span className="field-label">Doğum Tarihi</span>
          <input name="birthDate" type="date" className="field" />
        </label>
        <label className="block">
          <span className="field-label">Şehir</span>
          <input name="city" className="field" placeholder="Bursa" />
        </label>
        <label className="block sm:col-span-2">
          <span className="field-label">Adres</span>
          <input name="address" className="field" />
        </label>
        <label className="block">
          <span className="field-label">Eğitim Durumu</span>
          <select name="education" className="field">
            <option value="">Seçiniz</option>
            <option>Lise</option>
            <option>Ön Lisans</option>
            <option>Lisans</option>
            <option>Yüksek Lisans</option>
            <option>Doktora</option>
          </select>
        </label>
        <label className="block">
          <span className="field-label">Mezun Olunan Bölüm</span>
          <input name="department" className="field" />
        </label>
        <label className="block">
          <span className="field-label">İstenen Pozisyon / Bölüm</span>
          <input
            name="desiredPosition"
            className="field"
            placeholder="Teknik servis, satış vb."
          />
        </label>
        <label className="block">
          <span className="field-label">Deneyim (yıl)</span>
          <input name="experienceYears" type="number" min={0} className="field" />
        </label>
        <label className="block">
          <span className="field-label">Askerlik Durumu</span>
          <select name="military" className="field">
            <option value="">Seçiniz</option>
            <option>Yapıldı</option>
            <option>Tecilli</option>
            <option>Muaf</option>
            <option>Uygulanmaz</option>
          </select>
        </label>
        <label className="block">
          <span className="field-label">Ehliyet</span>
          <input name="license" className="field" placeholder="B, C vb." />
        </label>
        <label className="block sm:col-span-2">
          <span className="field-label">Önceki İş Deneyimi</span>
          <textarea
            name="workHistory"
            rows={3}
            className="field resize-y"
            placeholder="Firma, pozisyon, süre..."
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="field-label">Özgeçmiş / Kariyer Hedefleriniz *</span>
          <textarea
            name="cvText"
            required
            rows={6}
            className="field resize-y"
            placeholder="Kendinizi, deneyimlerinizi ve kariyer hedeflerinizi yazın..."
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-dark mt-5 w-full disabled:opacity-60"
      >
        {status === "loading" ? "Gönderiliyor…" : "Başvuruyu Gönder →"}
      </button>

      {status === "ok" && (
        <p className="mt-3 text-sm text-green-700" role="status">
          Başvurunuz alındı. Uygun pozisyon oluştuğunda sizinle iletişime
          geçilecektir.
        </p>
      )}
      {status === "error" && (
        <p className="mt-3 text-sm text-red-700" role="alert">
          Gönderim başarısız. Lütfen tekrar deneyin veya telefon ile ulaşın.
        </p>
      )}
    </form>
  );
}
