import { NextResponse } from "next/server";
import { validateInquiry } from "@/lib/inquiry";

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Reject quietly.
  if (typeof data.website === "string" && data.website) {
    return NextResponse.json({ error: "rejected" }, { status: 400 });
  }

  const errors = validateInquiry(data);
  if (Object.keys(errors).length) return NextResponse.json({ error: "validation", errors }, { status: 400 });

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json({ error: "integration_required" }, { status: 503 });
  }

  const { website: _hp, ...payload } = data;
  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(process.env.CONTACT_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_TOKEN}` } : {}) },
      body: JSON.stringify({ ...payload, submittedAt: new Date().toISOString(), source: "website" }),
    });
    if (!res.ok) return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  } catch {
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
