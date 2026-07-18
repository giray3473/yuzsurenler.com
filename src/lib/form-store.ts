import { mkdir, writeFile } from "fs/promises";
import path from "path";
import os from "os";

export async function saveFormSubmission(
  formType: string,
  data: Record<string, unknown>,
  request: Request,
) {
  const entry = {
    ...data,
    formType,
    receivedAt: new Date().toISOString(),
    userAgent: request.headers.get("user-agent") ?? "",
  };

  // Vercel'de kalıcı disk yok; /tmp kullan. E-posta bildirimi sonra eklenecek.
  const root = process.env.VERCEL ? os.tmpdir() : process.cwd();
  const dir = path.join(root, "data", "logs", formType);
  await mkdir(dir, { recursive: true });
  const file = path.join(dir, `${Date.now()}.json`);
  await writeFile(file, JSON.stringify(entry, null, 2), "utf8");
  return entry;
}
