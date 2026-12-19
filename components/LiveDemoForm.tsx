"use client";
import { useState } from "react";

/** Email gate for the 3-minute Unreal live demo. Sends the lead to /api/quote. */
export default function LiveDemoForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") || "");
    if (!/^\S+@\S+\.\S+$/.test(email)) { setErr("Enter a valid email address."); return; }
    setErr(""); setState("sending");
    try {
      const r = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "live-demo", email }) });
      setState(r.ok ? "done" : "error");
    } catch { setState("error"); }
  }
  if (state === "done") return <p role="status">Thanks. [The live demo link will open here once the streaming service is connected.] We have also emailed you.</p>;
  return (
    <form onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="demo-email">Work email</label>
        <input id="demo-email" name="email" type="email" className="input" placeholder="you@company.com" autoComplete="email" aria-describedby={err ? "demo-err" : undefined} aria-invalid={!!err} />
        {err && <span id="demo-err" className="err">{err}</span>}
      </div>
      <button className="btn btn-primary" disabled={state === "sending"}>{state === "sending" ? "Starting…" : "Start live demo"}</button>
      {state === "error" && <p className="err mt-8" role="alert">Something went wrong. Please try again or WhatsApp us.</p>}
    </form>
  );
}
