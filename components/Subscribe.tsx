"use client";
import { useState } from "react";

export default function Subscribe() {
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    const email = String(new FormData(e.currentTarget).get("email") || "");
    await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "price-guide", email }) }).catch(() => null);
    setDone(true);
  }
  if (done) return <p role="status">Thanks. The guide is on its way to your inbox.</p>;
  return (
    <form onSubmit={submit} style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "end" }}>
      <div className="field" style={{ flex: "1 1 240px", margin: 0 }}>
        <label htmlFor="sub-email">Work email</label>
        <input id="sub-email" name="email" type="email" required className="input" placeholder="you@company.com" autoComplete="email" />
      </div>
      <button className="btn btn-primary" disabled={busy}>Send me the guide</button>
    </form>
  );
}
