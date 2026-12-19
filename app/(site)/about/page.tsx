import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Media, SectionHead } from "@/components/ui";
import { getSettings, getTeam } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "About Nest3D: architectural visualization studio in Gujarat, India",
  description: "Nest3D is an architectural visualization studio in Gandhinagar and Mehsana, Gujarat, helping developers, architects and designers worldwide show and sell buildings before they exist.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [team, s] = await Promise.all([getTeam(), getSettings()]);
  return (
    <>
      <section className="page-hero dark">
        <div className="wrap"><SectionHead as="h1" eyebrow="About Nest3D" title="A visualization studio from Gujarat, built for the world" text="[Founded in 20XX], Nest3D helps developers, architects and designers show buildings that do not exist yet, and sell them." /></div>
        <div className="wrap mt-48"><Media label="Studio photo: team at work in Gandhinagar" ratio="r169" sizes="100vw" priority /></div>
      </section>
      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow">Our story</span>
            <h2 className="h2">From one workstation to {s.stats[3]?.value ?? "[00]"} artists</h2>
          </div>
          <div className="muted" style={{ display: "grid", gap: 20 }}>
            <p>[Ravi&apos;s story: why Nest3D started, the first big project, and how the studio grew.]</p>
            <p>[What makes the team different: training, tools, quality checks, and the move into real-time VR.]</p>
            <p>Today we have delivered {s.stats[0]?.value ?? "[000]+"} projects for developers, architects and designers across India, and we are opening our studio to clients worldwide.</p>
          </div>
        </div>
      </section>
      <section className="section sand">
        <div className="wrap">
          <SectionHead eyebrow="What we believe" title="Four promises to every client" />
          <div className="grid g4 mt-48">
            {[
              ["Real before pretty", "Accurate materials, light and scale, so buyers trust what they see."],
              ["On time, every time", "We plan to your launch date, not ours."],
              ["One team", "Renders, films and VR from the same studio, so everything matches."],
              ["Clear communication", "One manager, one thread, daily updates."],
            ].map(([h, t]) => <div key={h} className="step"><h3 className="h4">{h}</h3><p className="muted small mt-8">{t}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Team" title="The people behind the pixels" />
          <div className="grid g4 mt-48">
            {team.map((m, i) => (
              <figure key={i} style={{ margin: 0 }}>
                <Media img={m.photo} label="Team photo" ratio="r34" sizes="(max-width: 640px) 100vw, 25vw" />
                <figcaption className="mt-16"><b>{m.name}</b><br /><span className="small muted">{m.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="section dark">
        <div className="wrap split">
          <div><span className="eyebrow">Tools we use</span><h2 className="h2">Industry-standard software, studio-grade hardware</h2></div>
          <p className="lead muted">3ds Max · Corona · V-Ray · Unreal Engine · Lumion · SketchUp · Revit · AutoCAD · Photoshop · After Effects · [confirm list]</p>
        </div>
      </section>
      <section id="careers" className="section" style={{ scrollMarginTop: 80 }}>
        <div className="wrap split">
          <div><span className="eyebrow">Careers</span><h2 className="h2">Join the studio</h2><p className="muted mt-16">We hire 3D artists, Unreal developers and project managers in Gandhinagar and Mehsana.</p></div>
          <div><a href={`mailto:${s.email}?subject=Job%20application`} className="btn btn-secondary">See open roles</a></div>
        </div>
      </section>
      <CtaBand s={s} />
    </>
  );
}
