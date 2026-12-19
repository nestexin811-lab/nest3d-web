"use client";
import { useState } from "react";

/** Loads the 360° tour only after a click, so it never slows the page. */
export default function Embed360({ src, title, label = "360° · VR · Live" }: { src: string; title: string; label?: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="embed">
      <span className="tag">{label}</span>
      {on ? (
        <iframe src={src} title={title} allow="fullscreen; xr-spatial-tracking; gyroscope; accelerometer" allowFullScreen loading="lazy" />
      ) : (
        <button className="embed-cover" onClick={() => setOn(true)} aria-label={`Load ${title}`}>
          <span><span className="play" /><b>Click to load the live 360° tour</b><br /><span className="small" style={{ color: "var(--muted-dark)" }}>Look around every room · full screen · VR headset</span></span>
        </button>
      )}
    </div>
  );
}
