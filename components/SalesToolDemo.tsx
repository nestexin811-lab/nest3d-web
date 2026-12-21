"use client";

import Image from "next/image";
import { Instrument_Serif } from "next/font/google";
import { useEffect, useMemo, useRef, useState } from "react";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", display: "swap" });

/*
 * Image-based demo of the Nest3D Interactive VR sales tool, built from the
 * Lalji Luxuriya renders. It copies the layout of the Unreal app (top menu,
 * camera presets with fly-in moves, hotspots, tower / floor / unit picker,
 * time of day, finish switching) so visitors get a feel for the real tool
 * in the browser.
 *
 * The aerial, day and dusk renders are Nest3D's own. The dusk and night
 * aerials, the sample-flat interiors and the camera clips were made from
 * those renders with Higgsfield. Each clip is reversed so it ends near the
 * still, then cross-fades to it. Tower, floor and unit data are SAMPLE.
 */

type Time = "day" | "dusk" | "night";
type ViewId = "aerial" | "street" | "evening" | "flat" | "walk";
type Finish = "oak" | "marble" | "walnut";
type Status = "av" | "hd" | "bk";

const WA = "https://wa.me/919107599075";
const DIR = "/demo/lalji/";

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

const FINISHES: { id: Finish; label: string; text: string }[] = [
  { id: "oak", label: "Oak and ivory", text: "Light oak floor, warm white walls" },
  { id: "marble", label: "Marble and grey", text: "Italian marble, cool grey walls" },
  { id: "walnut", label: "Walnut and sage", text: "Walnut herringbone, sage walls" },
];

const FLAT_PINS = [
  { id: "floor", label: "Flooring: pick a finish to change it", x: 40, y: 88 },
  { id: "balcony", label: "Balcony with open city view", x: 52, y: 45 },
  { id: "tv", label: "Feature TV wall", x: 15, y: 40 },
];

// Every picture the demo can show, stacked and cross-faded.
const SHOTS: { key: string; src: string; alt: string; clip?: string }[] = [
  { key: "aerial-day", src: "aerial.jpg", alt: "Aerial view of Lalji Luxuriya towers A1, A2, A3, B and C around a central courtyard", clip: "clip-aerial.mp4" },
  { key: "aerial-dusk", src: "aerial-dusk.jpg", alt: "Aerial view of the towers at golden hour" },
  { key: "aerial-night", src: "aerial-night.jpg", alt: "Aerial view of the towers at night with lit windows" },
  { key: "street", src: "day.jpg", alt: "Lalji Luxuriya towers from the main road in daylight" },
  { key: "evening", src: "dusk.jpg", alt: "Lalji Luxuriya towers and skybridge at dusk", clip: "clip-dusk.mp4" },
  { key: "flat-oak", src: "flat-oak.jpg", alt: "Sample flat living room with oak floor", clip: "clip-flat.mp4" },
  { key: "walk-gate", src: "walk-gate.jpg", alt: "Entrance plaza with a water feature and the towers behind" },
  { key: "walk-court", src: "walk-court.jpg", alt: "Landscaped courtyard between the towers" },
  { key: "walk-lobby", src: "walk-lobby.jpg", alt: "Double-height tower lobby" },
  { key: "walk-balcony", src: "walk-balcony.jpg", alt: "Balcony looking over the city" },
  { key: "flat-marble", src: "flat-marble.jpg", alt: "Sample flat living room with marble floor" },
  { key: "flat-walnut", src: "flat-walnut.jpg", alt: "Sample flat living room with walnut floor" },
];

const VIEWS: { id: ViewId; label: string; thumb: string }[] = [
  { id: "aerial", label: "Masterplan", thumb: "aerial-thumb.jpg" },
  { id: "street", label: "Street view", thumb: "day-thumb.jpg" },
  { id: "evening", label: "Skybridge view", thumb: "dusk-thumb.jpg" },
  { id: "flat", label: "Sample flat", thumb: "flat-oak-thumb.jpg" },
  { id: "walk", label: "Walk-through", thumb: "walk-gate-thumb.jpg" },
];

// Walk-through: stops joined by clips that start and end on the stills.
// clip i walks from stop i-1 to stop i; walk-0 flies from the masterplan to the gate.
const STOPS = [
  { id: "gate", label: "Entrance", shot: "walk-gate", text: "Main gate and water court" },
  { id: "court", label: "Courtyard", shot: "walk-court", text: "Central landscaped courtyard" },
  { id: "lobby", label: "Lobby", shot: "walk-lobby", text: "Double-height entrance lobby" },
  { id: "flat", label: "Living room", shot: "flat-oak", text: "Sample flat, living and dining" },
  { id: "balcony", label: "Balcony", shot: "walk-balcony", text: "Balcony with the city view" },
];

// Showcase: the opening "Choose your view" film. It cycles through the best
// views by itself, each with a slow camera drift (and a real camera move where
// a clip lands on that still), like a cinematic property website.
const SHOWS = [
  { id: "aerial", label: "Masterplan", src: "aerial.jpg", thumb: "aerial-thumb.jpg", clip: "clip-aerial.mp4", title: "Life around the courtyard", sub: "5 towers · A1, A2, A3, B and C", drift: "in" },
  { id: "dusk", label: "Skybridge", src: "dusk.jpg", thumb: "dusk-thumb.jpg", clip: "clip-dusk.mp4", title: "Evenings on the skybridge", sub: "Golden hour from the street", drift: "left" },
  { id: "night", label: "By night", src: "aerial-night.jpg", thumb: "aerial-night-thumb.jpg", clip: null, title: "Lit up after dark", sub: "The whole masterplan at night", drift: "out" },
  { id: "court", label: "Courtyard", src: "walk-court.jpg", thumb: "walk-court-thumb.jpg", clip: "walk-1.mp4", title: "A garden at the centre", sub: "Landscaped central courtyard", drift: "right" },
  { id: "flat", label: "Sample flat", src: "flat-oak.jpg", thumb: "flat-oak-thumb.jpg", clip: "clip-flat.mp4", title: "Step inside", sub: "Sample flat · living and dining", drift: "in" },
  { id: "balcony", label: "Balcony", src: "walk-balcony.jpg", thumb: "walk-balcony-thumb.jpg", clip: "walk-4.mp4", title: "Your new horizon", sub: "Balcony with the city view", drift: "up" },
];
const SHOW_MS = 6500;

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
function shotKey(view: ViewId, time: Time, finish: Finish, stop = 0) {
  if (view === "walk") return STOPS[stop].shot;
  if (view === "aerial") return `aerial-${time}`;
  if (view === "flat") return `flat-${finish}`;
  if (view === "street") return time === "day" ? "street" : "evening";
  return "evening";
}

export default function SalesToolDemo() {
  const [started, setStarted] = useState(false);
  const [view, setView] = useState<ViewId>("aerial");
  const [time, setTime] = useState<Time>("day");
  const [finish, setFinish] = useState<Finish>("oak");
  const [tower, setTower] = useState<Tower | null>(null);
  const [floor, setFloor] = useState(12);
  const [unit, setUnit] = useState<number | null>(null);
  const [pin, setPin] = useState<string | null>(null);
  const [full, setFull] = useState(false);
  const [playing, setPlaying] = useState<string | null>(null);
  const [stop, setStop] = useState(0);
  const [walking, setWalking] = useState(false);
  const [ring, setRing] = useState<{ x: number; y: number } | null>(null);
  const [showing, setShowing] = useState(true);
  const [slide, setSlide] = useState(0);
  const [inView, setInView] = useState(false);
  const [still, setStill] = useState(false);
  const showVids = useRef<(HTMLVideoElement | null)[]>([]);
  const walker = useRef<HTMLVideoElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const floors = useRef<HTMLDivElement>(null);
  const videos = useRef<Record<string, HTMLVideoElement | null>>({});

  const shown = shotKey(view, time, finish, stop);

  useEffect(() => {
    const onFs = () => setFull(document.fullscreenElement === root.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  // The showcase only runs while the demo is on screen.
  useEffect(() => {
    const el = root.current;
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (!el) return;
    const io = new IntersectionObserver((es) => setInView(es[0].isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Each view plays its camera move (if it has one), then drifts; then the next view.
  useEffect(() => {
    showVids.current.forEach((v, i) => {
      if (!v) return;
      if (i === slide && showing && inView && !still) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else v.pause();
    });
    if (!showing || !inView || still) return;
    const t = setTimeout(() => setSlide((n) => (n + 1) % SHOWS.length), SHOW_MS);
    return () => clearTimeout(t);
  }, [slide, showing, inView, still]);

  useEffect(() => {
    if (view !== "walk") return;
    const el = root.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowDown" || e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    };
    el?.addEventListener("keydown", onKey);
    return () => el?.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    const list = floors.current;
    const el = list?.querySelector<HTMLElement>(".on");
    if (list && el) list.scrollTop = el.offsetTop - list.offsetTop - list.clientHeight / 2 + el.clientHeight / 2;
  }, [tower, floor]);

  // Camera presets "fly in": the clip ends on the exact still, which then takes over.
  function fly(key: string) {
    const v = videos.current[key];
    Object.values(videos.current).forEach((o) => o && o !== v && o.pause());
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(null);
      return;
    }
    v.currentTime = 0;
    setPlaying(key);
    v.play().catch(() => setPlaying(null));
  }

  // Play one walk clip (forward, or the reversed copy to go back), then land on the stop's still.
  function walkTo(target: number, clip: string | null) {
    const v = walker.current;
    setPin(null);
    if (!clip || !v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStop(target);
      return;
    }
    v.src = DIR + clip;
    setWalking(true);
    v.onplaying = () => setStop(target);
    v.onended = () => setWalking(false);
    v.play().catch(() => { setStop(target); setWalking(false); });
  }
  // Leave the showcase for the full tool, at the matching place.
  function openTool(target: ViewId | "court" | "balcony" = "aerial") {
    setShowing(false);
    setStarted(true);
    setPlaying(null);
    setPin(null);
    setTower(null);
    if (target === "court" || target === "balcony") {
      setView("walk");
      setStop(target === "court" ? 1 : 4);
      return;
    }
    if (target === "walk") {
      setView("walk");
      setStop(0);
      return;
    }
    setView(target);
  }
  function fromSlide() {
    const id = SHOWS[slide].id;
    if (id === "night") { setTime("night"); openTool("aerial"); return; }
    if (id === "dusk") { setTime("dusk"); openTool("evening"); return; }
    if (id === "flat") { setFinish("oak"); openTool("flat"); return; }
    if (id === "court" || id === "balcony") { openTool(id); return; }
    setTime("day");
    openTool("aerial");
  }

  function step(d: 1 | -1) {
    if (walking) return;
    const t = stop + d;
    if (t < 0 || t >= STOPS.length) return;
    walkTo(t, d > 0 ? `walk-${t}.mp4` : `walk-${stop}-back.mp4`);
  }

  const available = useMemo(() => {
    if (!tower) return 0;
    let a = 0;
    for (let f = 1; f <= tower.fl; f++) for (let u = 1; u <= tower.per; u++) if (status(tower.id, f, u) === "av") a++;
    return a;
  }, [tower]);

  function start() {
    setStarted(true);
    fly(shown);
  }
  function pickTower(t: Tower) {
    setStarted(true);
    setPin(null);
    setTower(t);
    setFloor(Math.min(12, t.fl));
    setUnit(null);
  }
  function pickView(v: ViewId) {
    setStarted(true);
    if (v === "walk") {
      if (view === "walk") return;
      setTower(null);
      setView("walk");
      walkTo(0, view === "aerial" && time === "day" ? "walk-0.mp4" : null);
      return;
    }
    setPin(null);
    let t = time;
    if (v === "evening" && time === "day") t = "dusk";
    if (v === "street" && time !== "day") t = "day";
    if (v === "street" || v === "evening") setTower(null);
    const f = v === "flat" && view !== "flat" ? "oak" : finish;
    setTime(t);
    setFinish(f);
    setView(v);
    const key = shotKey(v, t, f);
    if (key !== shown) fly(key);
  }
  function pickTime(t: Time) {
    setStarted(true);
    setTime(t);
    setPlaying(null);
    if (view === "evening" && t === "day") setView("street");
  }
  function pickFinish(f: Finish) {
    setStarted(true);
    setFinish(f);
    setPlaying(null);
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
  const pins = view === "aerial" ? AMENITIES : view === "flat" ? FLAT_PINS : [];
  const moving = playing === shown;

  return (
    <div ref={root} className={`st ${full ? "st-full" : ""}`} data-time={time} data-view={shown}>
      <div className="st-stage">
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
          {view === "walk" ? null : view === "flat" ? (
            <div className="st-seg" role="group" aria-label="Finish">
              {FINISHES.map((f) => (
                <button key={f.id} className={finish === f.id ? "on" : ""} aria-pressed={finish === f.id} onClick={() => pickFinish(f.id)}>
                  {f.label.split(" ")[0]}
                </button>
              ))}
            </div>
          ) : (
            <div className="st-seg" role="group" aria-label="Time of day">
              {(["day", "dusk", "night"] as Time[]).map((t) => (
                <button key={t} className={time === t ? "on" : ""} aria-pressed={time === t} onClick={() => pickTime(t)}>
                  {t[0].toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="st-view">
          <div className={`st-scene ${tower && view === "aerial" ? "shift" : ""}`}>
            {SHOTS.map((s) => (
              <div key={s.key} className={`st-shot ${shown === s.key ? "on" : ""}`} aria-hidden={shown !== s.key}>
                <Image src={DIR + s.src} alt={s.alt} fill sizes="(max-width: 1340px) 100vw, 1280px" priority={s.key === "aerial-day"} />
                {s.clip && (
                  <video
                    ref={(el) => { videos.current[s.key] = el; }}
                    className={playing === s.key ? "st-moving" : ""}
                    src={DIR + s.clip}
                    muted
                    playsInline
                    preload={s.key === "aerial-day" ? "auto" : "metadata"}
                    onTimeUpdate={(e) => {
                      // Start the cross-fade to the still a little before the move ends.
                      const v = e.currentTarget;
                      if (v.duration && v.currentTime > v.duration - 0.8) setPlaying((p) => (p === s.key ? null : p));
                    }}
                    onEnded={() => setPlaying((p) => (p === s.key ? null : p))}
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
            <div className="st-grade" aria-hidden="true" />

            {!moving && view === "aerial" && (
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
              </div>
            )}
            {!moving && pins.length > 0 && (
              <div className="st-pins">
                {pins.map((a) => (
                  <button
                    key={a.id}
                    className={`st-dot ${pin === a.id ? "on" : ""}`}
                    style={{ left: `${a.x}%`, top: `${a.y}%` }}
                    onClick={() => { setStarted(true); setPin(pin === a.id ? null : a.id); }}
                    aria-label={a.label}
                  >
                    <i />
                    {pin === a.id && <span className="st-dot-tip">{a.label}</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          <video ref={walker} className={`st-walker ${walking ? "on" : ""}`} muted playsInline aria-hidden="true" />
          {view === "walk" && (
            <div className="st-walk" aria-label="Walk-through">
              {/* Click the floor to walk, like the Unreal app: the lower part of the view is the floor. */}
              {!walking && stop < STOPS.length - 1 && (
                <div
                  className="st-floor"
                  onPointerMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    setRing({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
                  }}
                  onPointerLeave={() => setRing(null)}
                  onClick={() => { setRing(null); step(1); }}
                  aria-hidden="true"
                >
                  {ring && <i className="st-ring" style={{ left: `${ring.x}%`, top: `${ring.y}%`, transform: `translate(-50%, -50%) scale(${0.55 + ring.y / 180})` }} />}
                </div>
              )}
              {!walking && stop < STOPS.length - 1 && (
                <button className="st-go" onClick={() => step(1)} title="Or click anywhere on the floor" aria-label={`Walk to ${STOPS[stop + 1].label}`}>
                  <span aria-hidden="true">⌃</span>
                  <b>{STOPS[stop + 1].label}</b>
                </button>
              )}
              <div className="st-route">
                <button className="st-icon" onClick={() => step(-1)} disabled={walking || stop === 0} aria-label="Walk back">‹</button>
                <ol>
                  {STOPS.map((x, i) => (
                    <li key={x.id} className={i === stop ? "on" : i < stop ? "done" : ""}>
                      <button onClick={() => !walking && i !== stop && walkTo(i, Math.abs(i - stop) === 1 ? (i > stop ? `walk-${i}.mp4` : `walk-${stop}-back.mp4`) : null)} aria-current={i === stop}>
                        <i />
                        <span>{x.label}</span>
                      </button>
                    </li>
                  ))}
                </ol>
                <button className="st-icon" onClick={() => step(1)} disabled={walking || stop === STOPS.length - 1} aria-label="Walk forward">›</button>
              </div>
            </div>
          )}

          {view === "walk" ? null : view === "flat" ? (
            <div className="st-cams st-finishes" aria-label="Finishes">
              {FINISHES.map((f) => (
                <button key={f.id} className={finish === f.id ? "on" : ""} onClick={() => pickFinish(f.id)} aria-label={`${f.label}: ${f.text}`}>
                  <Image src={`${DIR}flat-${f.id}-thumb.jpg`} alt="" width={160} height={90} />
                  <span>{f.label}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="st-cams" aria-label="Camera presets">
              {VIEWS.map((v) => (
                <button key={v.id} className={view === v.id ? "on" : ""} onClick={() => pickView(v.id)} aria-label={v.label}>
                  <Image src={DIR + v.thumb} alt="" width={160} height={90} />
                  <span>{v.label}</span>
                </button>
              ))}
            </div>
          )}

          <div className="st-corner">
            <span className="st-live">{view === "walk" ? (stop < STOPS.length - 1 ? `${STOPS[stop].text} · click the floor to walk` : STOPS[stop].text) : view === "flat" ? FINISHES.find((f) => f.id === finish)?.text : "Demo · Lalji Luxuriya by Nest3D"}</span>
            <button className="st-chip" onClick={() => setShowing(true)}>▶ Showcase</button>
            <button className="st-icon" onClick={toggleFull} aria-label={full ? "Exit full screen" : "Full screen"}>
              {full ? "✕" : "⤢"}
            </button>
          </div>

          {!started && !showing && (
            <button className="st-intro" onClick={start}>
              <span className="st-play" aria-hidden="true">▶</span>
              <b>Try the sales tool</b>
              <span>Tap a tower, pick a home, switch day and night, change the finishes or take the walk-through.</span>
            </button>
          )}
        </div>

        {showing && (
          <div className="st-show" aria-label="Lalji Luxuriya showcase">
            {SHOWS.map((x, i) => (
              <div key={x.id} className={`st-sl ${i === slide ? "on" : ""}`} aria-hidden={i !== slide}>
                <div className={`st-sl-in d-${x.drift} ${still ? "" : "go"}`}>
                  <Image src={DIR + x.src} alt={x.title} fill sizes="(max-width: 1340px) 100vw, 1280px" priority={i === 0} />
                  {x.clip && !still && (
                    <video
                      ref={(el) => { showVids.current[i] = el; }}
                      src={DIR + x.clip}
                      muted
                      playsInline
                      preload={i <= 1 ? "auto" : "metadata"}
                      aria-hidden="true"
                    />
                  )}
                </div>
              </div>
            ))}
            <div className="st-show-shade" aria-hidden="true" />
            <div className="st-show-top">
              <b className={serif.className}>LALJI LUXURIYA</b>
              <nav aria-label="Showcase">
                <button onClick={() => openTool("aerial")}>Residences</button>
                <button onClick={() => openTool("walk")}>Walk-through</button>
                <button onClick={() => openTool("flat")}>Sample flat</button>
              </nav>
              <a className="st-book" href={`${WA}?text=${encodeURIComponent("Hi Nest3D, I saw the Lalji Luxuriya showcase. I want one like this for my project.")}`} target="_blank" rel="noopener">Book a demo</a>
            </div>
            <div key={slide} className="st-show-cap">
              <span>Lalji Luxuriya · Gujarat</span>
              <h3 className={serif.className}>{SHOWS[slide].title}</h3>
              <p>{SHOWS[slide].sub}</p>
              <button onClick={fromSlide}>Explore this view in the sales tool →</button>
            </div>
            <div className="st-views" role="tablist" aria-label="Choose your view">
              <strong>Choose your view</strong>
              {SHOWS.map((x, i) => (
                <button key={x.id} role="tab" aria-selected={i === slide} className={i === slide ? "on" : ""} onClick={() => setSlide(i)}>
                  <Image src={DIR + x.thumb} alt="" width={96} height={54} />
                  <span>{x.label}</span>
                  {i === slide && showing && inView && !still && <i key={slide} style={{ animationDuration: `${SHOW_MS}ms` }} />}
                </button>
              ))}
            </div>
          </div>
        )}

        {tower && view === "aerial" && (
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
            <div className="st-units">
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
                  <button onClick={() => pickView("flat")}>Walk inside</button>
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
