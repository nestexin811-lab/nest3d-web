"use client";
import Link from "next/link";
import { useState } from "react";
import type { Post } from "@/lib/types";
import { Media } from "./ui";

export default function InsightsList({ posts }: { posts: Post[] }) {
  const cats = ["All", ...new Set(posts.map((p) => p.category))];
  const [cat, setCat] = useState("All");
  const list = posts.filter((p) => cat === "All" || p.category === cat);
  return (
    <>
      <div className="filter" role="group" aria-label="Filter articles">
        {cats.map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="grid g3 mt-48" style={{ rowGap: 48 }}>
        {list.map((p) => (
          <Link key={p.slug} href={`/insights/${p.slug}`} className="card">
            <Media img={p.image} label="Article image" ratio="r169" sizes="(max-width: 640px) 100vw, 33vw" />
            <span className="eyebrow mt-16">{p.category}</span>
            <h2 className="h4">{p.title}</h2>
            <p className="meta">{p.readTime}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
