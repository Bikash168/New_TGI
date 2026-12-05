import { NextResponse } from "next/server";

// Receives enquiries from the landing-page form.
// If LEAD_WEBHOOK_URL is set (e.g. a Google Apps Script web app or your CRM endpoint),
// each lead is forwarded there as JSON. Otherwise it is only written to the server log.

const MAX = 500;
const clean = (v: unknown, max = 120) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in = bot. Pretend success.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const mobile = clean(body.mobile, 20).replace(/\D/g, "").slice(-10);
  const lead = {
    submitted_at: new Date().toISOString(),
    name: clean(body.name, 100),
    mobile,
    email: clean(body.email, 120),
    state: clean(body.state, 60),
    city: clean(body.city, 60),
    programme: clean(body.programme, 80),
    consent: clean(body.consent, 5) === "yes",
    utm_source: clean(body.utm_source, 200),
    utm_medium: clean(body.utm_medium, 200),
    utm_campaign: clean(body.utm_campaign, 200),
    utm_term: clean(body.utm_term, 200),
    utm_content: clean(body.utm_content, 200),
    gclid: clean(body.gclid, 200),
    fbclid: clean(body.fbclid, 200),
    landing_page: clean(body.landing_page, MAX),
    referrer: clean(body.referrer, MAX),
  };

  if (!lead.name || !/^[6-9]\d{9}$/.test(mobile) || !/^\S+@\S+\.\S+$/.test(lead.email) || !lead.programme || !lead.consent) {
    return NextResponse.json({ error: "Please fill in all required fields correctly." }, { status: 422 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    console.log("[enquiry]", JSON.stringify(lead));
    return NextResponse.json({ ok: true });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(process.env.LEAD_WEBHOOK_SECRET ? { "X-Lead-Secret": process.env.LEAD_WEBHOOK_SECRET } : {}) },
      body: JSON.stringify({ ...lead, secret: process.env.LEAD_WEBHOOK_SECRET ?? "" }),
      redirect: "follow",
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("[enquiry] forward failed", err, JSON.stringify(lead));
    return NextResponse.json({ error: `We could not save your enquiry. Please call us.` }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
