import { NextResponse } from "next/server";
import { saveFormSubmission } from "@/lib/form-store";

const ALLOWED = new Set(["contact", "career", "service"]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const formType = String(body.formType ?? "contact");

    if (!ALLOWED.has(formType)) {
      return NextResponse.json(
        { ok: false, error: "Geçersiz form tipi." },
        { status: 400 },
      );
    }

    if (formType === "contact") {
      const name = String(body.name ?? "").trim();
      const phone = String(body.phone ?? "").trim();
      if (!name || !phone) {
        return NextResponse.json(
          { ok: false, error: "Ad ve telefon zorunludur." },
          { status: 400 },
        );
      }
    }

    if (formType === "career") {
      const firstName = String(body.firstName ?? "").trim();
      const lastName = String(body.lastName ?? "").trim();
      const phone = String(body.phone ?? "").trim();
      const email = String(body.email ?? "").trim();
      if (!firstName || !lastName || !phone || !email) {
        return NextResponse.json(
          { ok: false, error: "Ad, soyad, telefon ve e-posta zorunludur." },
          { status: 400 },
        );
      }
    }

    if (formType === "service") {
      const name = String(body.name ?? "").trim();
      const phone = String(body.phone ?? "").trim();
      const description = String(body.description ?? "").trim();
      if (!name || !phone || !description) {
        return NextResponse.json(
          { ok: false, error: "Ad, telefon ve talep açıklaması zorunludur." },
          { status: 400 },
        );
      }
    }

    const { formType: _ignored, ...fields } = body;
    await saveFormSubmission(formType, fields, request);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Kayıt başarısız." },
      { status: 500 },
    );
  }
}
