import { appendFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const form = await request.formData();
  const fullName = String(form.get("fullName") || form.get("name") || "").trim();
  const email = String(form.get("email") || "").trim();
  const category = String(form.get("category") || "").trim();
  const quantity = String(form.get("quantity") || "").trim();
  if (!fullName || !email || !category || !quantity) {
    return NextResponse.redirect(new URL("/contact/?sent=0", request.url), 303);
  }
  const drawing = form.get("drawing") || form.get("file");
  const file = drawing instanceof File && drawing.size > 0 ? { name: drawing.name, size: drawing.size } : null;
  const dir = path.join(process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  appendFileSync(
    path.join(dir, "rfq.jsonl"),
    `${JSON.stringify({
      at: new Date().toISOString(),
      fullName,
      company: String(form.get("company") || ""),
      email,
      category,
      quantity,
      targetPrice: String(form.get("targetPrice") || form.get("target_price") || ""),
      details: String(form.get("details") || ""),
      locale: String(form.get("locale") || "en"),
      drawing: file,
    })}\n`,
  );
  return NextResponse.redirect(new URL("/thank-you/", request.url), 303);
}
