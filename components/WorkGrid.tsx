"use client";
import { useMemo, useState } from "react";
import type { Project } from "@/lib/types";
import { ProjectCard } from "./ui";

const SERVICES = ["All", "Still images", "Walkthrough", "Interactive VR", "360° tour"] as const;
const PAGE = 9;

export default function WorkGrid({ projects }: { projects: Project[] }) {
  const [service, setService] = useState<string>("All");
  const [sector, setSector] = useState("");
  const [country, setCountry] = useState("");
  const [shown, setShown] = useState(PAGE);
  const sectors = useMemo(() => [...new Set(projects.map((p) => p.sector))].sort(), [projects]);
  const countries = useMemo(() => [...new Set(projects.map((p) => p.country))].sort(), [projects]);
  const list = projects.filter((p) => (service === "All" || p.service === service) && (!sector || p.sector === sector) && (!country || p.country === country));

  return (
    <>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
        <div className="filter" role="group" aria-label="Filter by service">
          {SERVICES.map((sv) => (
            <button key={sv} aria-pressed={service === sv} onClick={() => { setService(sv); setShown(PAGE); }}>{sv}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <label className="sr-only" htmlFor="f-sector">Sector</label>
          <select id="f-sector" className="input" style={{ minHeight: 40, padding: "0 12px" }} value={sector} onChange={(e) => setSector(e.target.value)}>
            <option value="">All sectors</option>
            {sectors.map((x) => <option key={x}>{x}</option>)}
          </select>
          <label className="sr-only" htmlFor="f-country">Country</label>
          <select id="f-country" className="input" style={{ minHeight: 40, padding: "0 12px" }} value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="">All countries</option>
            {countries.map((x) => <option key={x}>{x}</option>)}
          </select>
        </div>
      </div>
      <p className="small muted mt-24" aria-live="polite">{list.length} project{list.length === 1 ? "" : "s"}</p>
      <div className="grid g3 mt-16" style={{ rowGap: 48 }}>
        {list.slice(0, shown).map((p) => <ProjectCard key={p.slug} p={p} />)}
      </div>
      {list.length > shown && (
        <div style={{ textAlign: "center" }} className="mt-48">
          <button className="btn btn-secondary" onClick={() => setShown((n) => n + PAGE)}>Load more projects</button>
        </div>
      )}
    </>
  );
}
