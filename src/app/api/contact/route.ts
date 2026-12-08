import { NextResponse } from "next/server";

export const runtime = "nodejs";

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";

/**
 * Sends the enquiry by email through Resend when RESEND_API_KEY is set in
 * Vercel. Without it the endpoint answers 503 and the form falls back to the
 * visitor's email app, so no enquiry is ever silently lost.
 *
 * Optional env: CONTACT_TO (default shashwatsharma@carbonmfuel.com), CONTACT_FROM.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const company = clean(body.company, 160);
  const topic = clean(body.topic, 60);
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 4000) : "";

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    return NextResponse.json({ error: "Name, a valid email and a message are required" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return NextResponse.json({ error: "Email delivery is not configured" }, { status: 503 });
  }

  const to = process.env.CONTACT_TO || "shashwatsharma@carbonmfuel.com";
  const from = process.env.CONTACT_FROM || "CarbonM Website <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `${topic || "Enquiry"}: ${name}${company ? `, ${company}` : ""}`,
      text: `${message}\n\nName: ${name}\nCompany: ${company || "-"}\nEmail: ${email}\nTopic: ${topic || "-"}`,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Email delivery failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
