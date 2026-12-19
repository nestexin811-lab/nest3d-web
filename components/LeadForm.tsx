"use client";
import { useState } from "react";

/** Short lead form for campaign landing pages. */
export default function LeadForm({ campaign }: { campaign: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState<Record<string, string>>({});
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const errs: Record<string, string> = {};
    if (!f.name?.trim()) errs.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email || "")) errs.email = "Enter a valid email address.";
    setErr(errs);
    if (Object.keys(errs).length) return;
    setState("sending");
    try {
      const r = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "landing", campaign, ...f, hp: f.company_website }) });
      setState(r.ok ? "done" : "error");
    } catch { setState("error"); }
  }
  if (state === "done") return <div role="status"><h2 className="h3">Thank you.</h2><p className="muted mt-8">We will reply with your launch quote shortly.</p></div>;
  const field = (name: string, label: string, type = "text", placeholder = "", auto = "") => (
    <div className="field">
      <label htmlFor={`lf-${name}`}>{label}</label>
      <input id={`lf-${name}`} name={name} type={type} className="input" placeholder={placeholder} autoComplete={auto} aria-invalid={!!err[name]} aria-describedby={err[name] ? `lf-${name}-err` : undefined} />
      {err[name] && <span id={`lf-${name}-err`} className="err">{err[name]}</span>}
    </div>
  );
  return (
    <form onSubmit={submit} noValidate>
      <h2 className="h3" style={{ marginBottom: 20 }}>Get your launch quote</h2>
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
      {field("name", "Name", "text", "Your name", "name")}
      {field("company", "Company", "text", "Company or project name", "organization")}
      {field("email", "Work email", "email", "you@company.com", "email")}
      {field("whatsapp", "WhatsApp number", "tel", "+91", "tel")}
      <div className="field">
        <label htmlFor="lf-size">Project size</label>
        <select id="lf-size" name="size" className="input"><option>Under 50 units</option><option>50 to 200 units</option><option>200 to 500 units</option><option>Over 500 units</option></select>
      </div>
      <button className="btn btn-primary" style={{ width: "100%" }} disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Get my quote"}</button>
      <p className="small muted mt-16">We never share your details. NDA on request.</p>
      {state === "error" && <p className="err mt-8" role="alert">Something went wrong. Please try again or WhatsApp us.</p>}
    </form>
  );
}
