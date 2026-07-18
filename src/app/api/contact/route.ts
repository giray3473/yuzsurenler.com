import { NextResponse } from "next/server";
import { saveFormSubmission } from "@/lib/form-store";

type ContactBody = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody;
    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, error: "Ad ve telefon zorunludur." },
        { status: 400 },
      );
    }

    await saveFormSubmission(
      "contact",
      { name, email, phone, message },
      request,
    );

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Kayıt başarısız." },
      { status: 500 },
    );
  }
}
