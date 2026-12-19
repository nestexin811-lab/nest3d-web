"use client";
import { useState } from "react";

function toEmbed(url: string) {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{11})/);
  if (yt) return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0` };
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return { kind: "iframe", src: `https://player.vimeo.com/video/${vm[1]}?autoplay=1` };
  return { kind: "video", src: url };
}

/** A video that loads only when clicked. Shows a placeholder when no URL is set yet. */
export default function VideoEmbed({ url, title, label }: { url?: string; title: string; label: string }) {
  const [on, setOn] = useState(false);
  if (!url) {
    return (
      <div className="embed">
        <span className="tag copper">{label}</span>
        <div className="embed-cover" style={{ cursor: "default" }}><span><span className="play" />{title}<br /><span className="small" style={{ color: "var(--muted-dark)" }}>[Video coming soon]</span></span></div>
      </div>
    );
  }
  const e = toEmbed(url);
  return (
    <div className="embed">
      <span className="tag copper">{label}</span>
      {on ? (
        e.kind === "iframe" ? <iframe src={e.src} title={title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /> : <video src={e.src} controls autoPlay playsInline style={{ width: "100%", height: "100%" }} />
      ) : (
        <button className="embed-cover" onClick={() => setOn(true)} aria-label={`Play ${title}`}><span><span className="play" />{title}</span></button>
      )}
    </div>
  );
}
