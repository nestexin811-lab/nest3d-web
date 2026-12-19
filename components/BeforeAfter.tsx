"use client";
import { useState } from "react";
import type { Img } from "@/lib/types";

export default function BeforeAfter({ before, after }: { before: Img; after: Img }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="ba">
      <div className="ba-layer ba-after">{after?.url ? <img src={after.url} alt={after.alt || "Final render"} loading="lazy" /> : "After: final render"}</div>
      <div className="ba-layer ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {before?.url ? <img src={before.url} alt={before.alt || "CAD drawing"} loading="lazy" /> : "Before: CAD or sketch"}
      </div>
      <div className="ba-handle" style={{ left: `${pos}%` }} />
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Compare before and after" />
    </div>
  );
}
