import { mkdir, writeFile } from "fs/promises";
import path from "path";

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

  const dir = path.join(process.cwd(), "data", "logs", formType);
  await mkdir(dir, { recursive: true });
  const file = path.join(dir, `${Date.now()}.json`);
  await writeFile(file, JSON.stringify(entry, null, 2), "utf8");
  return entry;
}
