"use client";
import { useEffect, useState } from "react";

const SERVICES = ["Exterior renders", "Interior renders", "Walkthrough film", "360° virtual tour", "Interactive VR sales tool", "Not sure yet"];
const TYPES = ["Residential", "Commercial", "Mixed use", "Hospitality", "Retail", "Township / masterplan", "Interior only", "Other"];
const COUNTRIES = ["India", "United States", "United Kingdom", "United Arab Emirates", "Australia", "Canada", "Other"];
const WHEN = ["Within 1 week", "2 to 4 weeks", "1 to 3 months", "Just planning"];
const BUDGETS = ["Under ₹50,000 / $600", "₹50,000 to ₹2 lakh / $600 to $2,500", "₹2 to ₹10 lakh / $2,500 to $12,000", "Over ₹10 lakh / $12,000", "Not sure"];
const STEPS = ["Project", "Details", "Files", "Contact"];
const PRESET: Record<string, string> = { "still-images": "Exterior renders", walkthrough: "Walkthrough film", "360-tour": "360° virtual tour", "interactive-vr": "Interactive VR sales tool" };
const COUNTRY_PRESET: Record<string, string> = { usa: "United States", uk: "United Kingdom", uae: "United Arab Emirates", australia: "Australia", canada: "Canada" };

type Data = Record<string, string | string[]>;

export default function QuoteForm() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>({ services: [], type: "Residential", country: "India", when: "2 to 4 weeks", budget: "Not sure" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const next: Data = {};
    const sv = q.get("service");
    if (sv && PRESET[sv]) next.services = [PRESET[sv]];
    const c = q.get("country");
    if (c && COUNTRY_PRESET[c]) next.country = COUNTRY_PRESET[c];
    if (q.get("package")) next.package = q.get("package")!;
    if (q.get("industry")) next.industry = q.get("industry")!;
    if (Object.keys(next).length) setD((old) => ({ ...old, ...next }));
  }, []);

  const set = (k: string, v: string | string[]) => setD((o) => ({ ...o, [k]: v }));
  const toggle = (v: string) => {
    const cur = (d.services as string[]) || [];
    set("services", cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]);
  };

  function validate(i: number) {
    const e: Record<string, string> = {};
    if (i === 0 && !(d.services as string[]).length) e.services = "Pick at least one option.";
    if (i === 3) {
      if (!String(d.name || "").trim()) e.name = "Enter your name.";
      if (!/^\S+@\S+\.\S+$/.test(String(d.email || ""))) e.email = "Enter a valid email address.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (step < 3) { if (validate(step)) setStep(step + 1); return; }
    if (!validate(3)) return;
    setState("sending");
    try {
      const r = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "quote", ...d }) });
      setState(r.ok ? "done" : "error");
    } catch { setState("error"); }
  }

  if (state === "done") {
    return (
      <div role="status" className="tile-light">
        <h2 className="h3">Thank you. Your brief is with us.</h2>
        <p className="muted mt-16">We review every brief within [4] working hours, and you will get a quote, a timeline and matching samples by email.</p>
      </div>
    );
  }

  const Err = (k: string) => (errors[k] ? <span id={`${k}-err`} className="err">{errors[k]}</span> : null);
  const Select = ({ k, label, opts }: { k: string; label: string; opts: string[] }) => (
    <div className="field">
      <label htmlFor={`q-${k}`}>{label}</label>
      <select id={`q-${k}`} className="input" value={String(d[k] || "")} onChange={(e) => set(k, e.target.value)}>{opts.map((o) => <option key={o}>{o}</option>)}</select>
    </div>
  );
  const Text = ({ k, label, type = "text", placeholder, auto, area }: { k: string; label: string; type?: string; placeholder?: string; auto?: string; area?: boolean }) => (
    <div className="field">
      <label htmlFor={`q-${k}`}>{label}</label>
      {area ? (
        <textarea id={`q-${k}`} className="input" placeholder={placeholder} value={String(d[k] || "")} onChange={(e) => set(k, e.target.value)} />
      ) : (
        <input id={`q-${k}`} type={type} className="input" placeholder={placeholder} autoComplete={auto} value={String(d[k] || "")} onChange={(e) => set(k, e.target.value)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} />
      )}
      {Err(k)}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate>
      <ol className="progress" aria-label="Steps">
        {STEPS.map((s, i) => <li key={s} aria-current={i === step ? "step" : undefined} className={i < step ? "done" : ""}>{i + 1}. {s}</li>)}
      </ol>
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" onChange={(e) => set("hp", e.target.value)} />

      {step === 0 && (
        <>
          <fieldset className="field" style={{ border: 0, padding: 0, margin: "0 0 24px" }}>
            <legend className="h3" style={{ marginBottom: 4 }}>What do you need?</legend>
            <p className="small muted" style={{ marginBottom: 12 }}>Pick all that apply.</p>
            <div className="chips">
              {SERVICES.map((sv) => (
                <label key={sv} className="chip"><input type="checkbox" checked={(d.services as string[]).includes(sv)} onChange={() => toggle(sv)} /><span>{sv}</span></label>
              ))}
            </div>
            {Err("services")}
          </fieldset>
          <div className="grid g2" style={{ gap: "0 24px" }}>
            {Select({ k: "type", label: "Project type", opts: TYPES, })}
            {Select({ k: "country", label: "Project country", opts: COUNTRIES, })}
            {Select({ k: "when", label: "When do you need it?", opts: WHEN, })}
            {Select({ k: "budget", label: "Budget range", opts: BUDGETS, })}
          </div>
        </>
      )}
      {step === 1 && (
        <>
          <h2 className="h3" style={{ marginBottom: 24 }}>Project details</h2>
          <div className="grid g2" style={{ gap: "0 24px" }}>
            {Text({ k: "projectName", label: "Project name (optional)", })}
            {Text({ k: "city", label: "Project city", })}
            {Text({ k: "size", label: "Size (units, floors or area)", placeholder: "e.g. 2 towers, 14 floors", })}
            {Text({ k: "views", label: "Number of views or film length", placeholder: "e.g. 6 renders + 60 s film", })}
            {Text({ k: "deadline", label: "Deadline", type: "date", })}
          </div>
          {Text({ k: "brief", label: "Short brief", area: true, placeholder: "What is it for? Launch, approval, brochure, expo…", })}
        </>
      )}
      {step === 2 && (
        <>
          <h2 className="h3" style={{ marginBottom: 8 }}>Drawings and references</h2>
          <p className="muted small" style={{ marginBottom: 24 }}>Share a link to your CAD, SketchUp, Revit or PDF files (Google Drive, Dropbox or WeTransfer). No files yet? Skip this step and we will ask later.</p>
          {Text({ k: "filesLink", label: "Link to your files", type: "url", placeholder: "https://", })}
          {Text({ k: "references", label: "Reference images or links (optional)", area: true })}
        </>
      )}
      {step === 3 && (
        <>
          <h2 className="h3" style={{ marginBottom: 24 }}>Your contact details</h2>
          <div className="grid g2" style={{ gap: "0 24px" }}>
            {Text({ k: "name", label: "Your name", placeholder: "e.g. Sarah Mitchell", auto: "name", })}
            {Text({ k: "company", label: "Company", auto: "organization", })}
            {Text({ k: "email", label: "Work email", type: "email", placeholder: "you@company.com", auto: "email", })}
            {Text({ k: "whatsapp", label: "WhatsApp or phone (optional)", type: "tel", placeholder: "+91", auto: "tel", })}
          </div>
          <p className="small muted">We never share your details. NDA on request.</p>
        </>
      )}

      <div className="btn-row mt-24">
        {step > 0 && <button type="button" className="btn btn-secondary" onClick={() => setStep(step - 1)}>Back</button>}
        <button className="btn btn-primary" disabled={state === "sending"}>{step < 3 ? "Continue" : state === "sending" ? "Sending…" : "Send my brief"}</button>
      </div>
      {state === "error" && <p className="err mt-16" role="alert">Something went wrong. Please try again, or WhatsApp us.</p>}
    </form>
  );
}
