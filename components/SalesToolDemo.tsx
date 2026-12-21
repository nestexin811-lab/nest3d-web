"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

/*
 * Image-based demo of the Nest3D Interactive VR sales tool, built from the
 * real Lalji Luxuriya renders. It copies the layout of the Unreal app
 * (top menu, camera presets, hotspots, tower / floor / unit picker,
 * time of day) so visitors get a feel for the real tool in the browser.
 * Tower, floor and unit data are SAMPLE values until real data arrives.
 */

type Time = "day" | "dusk" | "night";
type ViewId = "aerial" | "street" | "evening";
type Status = "av" | "hd" | "bk";

const WA = "https://wa.me/919107599075";

const TOWERS = [
  { id: "A1", fl: 24, ty: "3 BHK", per: 4, x: 75, y: 21 },
  { id: "A2", fl: 24, ty: "3 BHK", per: 4, x: 61, y: 32.5 },
  { id: "A3", fl: 22, ty: "3 BHK", per: 4, x: 50.3, y: 18.5 },
  { id: "B", fl: 20, ty: "4 BHK", per: 2, x: 62, y: 9.5 },
  { id: "C", fl: 26, ty: "4 BHK", per: 2, x: 32.5, y: 31.5 },
] as const;
type Tower = (typeof TOWERS)[number];

const AMENITIES = [
  { id: "gate", label: "Entrance plaza and water feature", x: 48.5, y: 86 },
  { id: "garden", label: "Central landscaped courtyard", x: 49, y: 69 },
  { id: "bridge", label: "Skybridge between towers", x: 55.5, y: 15.5 },
];

const VIEWS: { id: ViewId; label: string; src: string; thumb: string; alt: string }[] = [
  { id: "aerial", label: "Masterplan", src: "/demo/lalji/aerial.jpg", thumb: "/demo/lalji/aerial-thumb.jpg", alt: "Aerial view of Lalji Luxuriya towers A1, A2, A3, B and C around a central courtyard" },
  { id: "street", label: "Street view", src: "/demo/lalji/day.jpg", thumb: "/demo/lalji/day-thumb.jpg", alt: "Lalji Luxuriya towers from the main road in daylight" },
  { id: "evening", label: "Skybridge view", src: "/demo/lalji/dusk.jpg", thumb: "/demo/lalji/dusk-thumb.jpg", alt: "Lalji Luxuriya towers and skybridge at dusk with lit windows" },
];

const FACING = ["East", "North", "West", "South"];
const STATUS_LABEL: Record<Status, string> = { av: "Available", hd: "On hold", bk: "Booked" };

function status(id: string, f: number, u: number): Status {
  const v = (id.charCodeAt(0) * 31 + id.length * 7 + f * 13 + u * 17) % 10;
  return v < 5 ? "av" : v < 7 ? "hd" : "bk";
}
function ordinal(n: number) {
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export default function SalesToolDemo() {
  const [started, setStarted] = useState(false);
  const [view, setView] = useState<ViewId>("aerial");
  const [time, setTime] = useState<Time>("day");
  const [tower, setTower] = useState<Tower | null>(null);
  const [floor, setFloor] = useState(12);
  const [unit, setUnit] = useState<number | null>(null);
  const [amenity, setAmenity] = useState<string | null>(null);
  const [full, setFull] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const floors = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = floors.current;
    const el = list?.querySelector<HTMLElement>(".on");
    if (list && el) list.scrollTop = el.offsetTop - list.offsetTop - list.clientHeight / 2 + el.clientHeight / 2;
  }, [tower, floor]);

  // Dusk and night in street view use the real dusk render.
  const shown: ViewId = view === "street" && time !== "day" ? "evening" : view;

  useEffect(() => {
    const onFs = () => setFull(document.fullscreenElement === root.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const available = useMemo(() => {
    if (!tower) return 0;
    let a = 0;
    for (let f = 1; f <= tower.fl; f++) for (let u = 1; u <= tower.per; u++) if (status(tower.id, f, u) === "av") a++;
    return a;
  }, [tower]);

  function pickTower(t: Tower) {
    setStarted(true);
    setView("aerial");
    setAmenity(null);
    setTower(t);
    setFloor(Math.min(12, t.fl));
    setUnit(null);
  }
  function pickView(v: ViewId) {
    setStarted(true);
    setView(v);
    if (v === "evening" && time === "day") setTime("dusk");
    if (v === "street" && time !== "day") setTime("day");
    if (v !== "aerial") setAmenity(null);
  }
  function pickTime(t: Time) {
    setStarted(true);
    setTime(t);
    if (view === "evening" && t === "day") setView("street");
  }
  function toggleFull() {
    const el = root.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.().catch(() => {});
  }

  const big = tower?.ty === "4 BHK";
  const unitNo = tower && unit ? `${tower.id}-${floor}${String(unit).padStart(2, "0")}` : "";
  const unitStatus = tower && unit ? status(tower.id, floor, unit) : null;
  const waText = encodeURIComponent(
    unitNo ? `Hi Nest3D, I tried the Lalji Luxuriya demo (home ${unitNo}). I want a sales tool like this for my project.` : "Hi Nest3D, I tried the Lalji Luxuriya sales tool demo. I want one for my project.",
  );

  return (
    <div ref={root} className={`st ${full ? "st-full" : ""}`} data-time={time} data-view={shown}>
      <div className="st-stage">
        {/* Top bar, like the Unreal app */}
        <div className="st-top">
          <div className="st-brand">
            <b>LALJI LUXURIYA</b>
            <span>Interactive sales tool</span>
          </div>
          <div className="st-tabs" role="tablist" aria-label="Camera">
            {VIEWS.map((v) => (
              <button key={v.id} role="tab" aria-selected={view === v.id} className={view === v.id ? "on" : ""} onClick={() => pickView(v.id)}>
                {v.label}
              </button>
            ))}
          </div>
          <div className="st-seg" role="group" aria-label="Time of day">
            {(["day", "dusk", "night"] as Time[]).map((t) => (
              <button key={t} className={time === t ? "on" : ""} aria-pressed={time === t} onClick={() => pickTime(t)}>
                {t[0].toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="st-view">
          <div className={`st-scene ${tower ? "shift" : ""}`}>
        {VIEWS.map((v) => (
          <div key={v.id} className={`st-shot ${shown === v.id ? "on" : ""}`} aria-hidden={shown !== v.id}>
            <Image src={v.src} alt={v.alt} fill sizes="(max-width: 1340px) 100vw, 1280px" priority={v.id === "aerial"} />
          </div>
        ))}
        <div className="st-grade" aria-hidden="true" />

        {/* Hotspots on the masterplan */}
        {shown === "aerial" && (
          <div className="st-pins">
            {TOWERS.map((t) => (
              <button
                key={t.id}
                className={`st-pin ${tower?.id === t.id ? "on" : ""}`}
                style={{ left: `${t.x}%`, top: `${t.y}%` }}
                onClick={() => pickTower(t)}
                aria-label={`Tower ${t.id}`}
              >
                <span className="st-pin-tag">{t.id}</span>
              </button>
            ))}
            {AMENITIES.map((a) => (
              <button
                key={a.id}
                className={`st-dot ${amenity === a.id ? "on" : ""}`}
                style={{ left: `${a.x}%`, top: `${a.y}%` }}
                onClick={() => { setStarted(true); setAmenity(amenity === a.id ? null : a.id); }}
                aria-label={a.label}
              >
                <i />
                {amenity === a.id && <span className="st-dot-tip">{a.label}</span>}
              </button>
            ))}
          </div>
        )}

          </div>

        {/* Camera presets */}
        <div className="st-cams" aria-label="Camera presets">
          {VIEWS.map((v) => (
            <button key={v.id} className={shown === v.id ? "on" : ""} onClick={() => pickView(v.id)} aria-label={v.label}>
              <Image src={v.thumb} alt="" width={160} height={90} />
              <span>{v.label}</span>
            </button>
          ))}
        </div>

        <div className="st-corner">
          <span className="st-live">Demo · Lalji Luxuriya by Nest3D</span>
          <button className="st-icon" onClick={toggleFull} aria-label={full ? "Exit full screen" : "Full screen"}>
            {full ? "✕" : "⤢"}
          </button>
        </div>

        {!started && (
          <button className="st-intro" onClick={() => setStarted(true)}>
            <span className="st-play" aria-hidden="true">▶</span>
            <b>Try the sales tool</b>
            <span>Tap a tower, pick a floor and a home, switch day and night.</span>
          </button>
        )}

        </div>

        {/* Tower panel */}
        {tower && (
          <aside className="st-panel" aria-label={`Tower ${tower.id} details`}>
            <div className="st-panel-head">
              <div>
                <span className="st-k">Tower</span>
                <h3>{tower.id}</h3>
              </div>
              <button className="st-icon" onClick={() => setTower(null)} aria-label="Close tower panel">✕</button>
            </div>
            <div className="st-facts">
              <div><b>{tower.fl}</b><span>Floors</span></div>
              <div><b>{tower.ty}</b><span>Type</span></div>
              <div><b>{tower.fl * tower.per}</b><span>Homes</span></div>
              <div><b>{available}</b><span>Available</span></div>
            </div>
            <span className="st-k">Floor</span>
            <div ref={floors} className="st-floors" role="listbox" aria-label="Floor">
              {Array.from({ length: tower.fl }, (_, i) => tower.fl - i).map((f) => {
                let a = 0;
                for (let u = 1; u <= tower.per; u++) if (status(tower.id, f, u) === "av") a++;
                return (
                  <button key={f} role="option" aria-selected={floor === f} className={floor === f ? "on" : ""} onClick={() => { setFloor(f); setUnit(null); }}>
                    <span>{ordinal(f)}</span>
                    <i style={{ width: `${(a / tower.per) * 100}%` }} />
                  </button>
                );
              })}
            </div>
            <span className="st-k">Homes on the {ordinal(floor)} floor</span>
            <div className={`st-units u${tower.per}`}>
              {Array.from({ length: tower.per }, (_, i) => i + 1).map((u) => {
                const st = status(tower.id, floor, u);
                return (
                  <button key={u} className={`${st} ${unit === u ? "on" : ""}`} onClick={() => setUnit(u)} aria-label={`Home ${floor}${String(u).padStart(2, "0")}, ${STATUS_LABEL[st]}`}>
                    <b>{floor}{String(u).padStart(2, "0")}</b>
                    <span>{STATUS_LABEL[st]}</span>
                  </button>
                );
              })}
            </div>
            {unit && unitStatus ? (
              <div className="st-unit">
                <strong>Home {unitNo}</strong>
                <span>
                  {tower.ty} · {big ? "2,450" : "1,780"} sq ft carpet · {FACING[(unit + tower.id.length) % 4]} facing
                </span>
                <span>{floor > 14 ? "Open city view" : "Courtyard and garden view"} · {STATUS_LABEL[unitStatus]}</span>
                <div className="st-unit-acts">
                  <button onClick={() => pickView(time === "day" ? "street" : "evening")}>View from outside</button>
                  <a href={`${WA}?text=${waText}`} target="_blank" rel="noopener">Enquire</a>
                </div>
              </div>
            ) : (
              <p className="st-note">Pick a home to see its size, facing and view.</p>
            )}
            <p className="st-note">Sample floors and availability for this demo.</p>
          </aside>
        )}
      </div>
    </div>
  );
}
