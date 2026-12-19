import { NextResponse } from "next/server";

/**
 * Receives the quote form, live demo and price guide sign-ups.
 * With RESEND_API_KEY set, each one is emailed to QUOTE_TO_EMAIL. Otherwise it is only logged.
 * Connect a CRM (e.g. Zoho) here later.
 */
const esc = (v: unknown) => String(Array.isArray(v) ? v.join(", ") : v ?? "").replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[c]!).slice(0, 4000);

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (data.hp) return NextResponse.json({ ok: true }); // spam honeypot
  const email = String(data.email || "");
  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 200) return NextResponse.json({ ok: false, error: "email" }, { status: 400 });

  const type = String(data.type || "quote");
  const subject = type === "live-demo" ? `Live demo request: ${email}` : type === "price-guide" ? `Price guide sign-up: ${email}` : `New quote request: ${esc(data.name)} (${esc(data.country)})`;
  const rows = Object.entries(data).filter(([k]) => k !== "hp").map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5b5f66">${esc(k)}</td><td>${esc(v)}</td></tr>`).join("");
  const html = `<h2>${esc(subject)}</h2><table>${rows}</table>`;

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log("[quote] (no RESEND_API_KEY set, not emailed)", JSON.stringify(data));
    return NextResponse.json({ ok: true });
  }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.QUOTE_FROM_EMAIL || "Nest3D Website <onboarding@resend.dev>",
      to: [process.env.QUOTE_TO_EMAIL || "nest.ex.in.811@gmail.com"],
      reply_to: email,
      subject,
      html,
    }),
  });
  if (!r.ok) {
    console.error("[quote] email failed", r.status, await r.text());
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
