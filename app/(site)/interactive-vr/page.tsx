import type { Metadata } from "next";
import Link from "next/link";
import Embed360 from "@/components/Embed360";
import LiveDemoForm from "@/components/LiveDemoForm";
import { CtaBand, FaqJsonLd, Faqs, Media, SectionHead } from "@/components/ui";
import { getSettings } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Interactive VR sales tool for real estate (Unreal Engine)",
  description: "An interactive 3D model of your project that buyers walk through on a VR headset, big screen or browser, changing finishes live. Built in Unreal Engine by Nest3D. Try the live demo.",
  alternates: { canonical: "/interactive-vr" },
};

const faqs = [
  { q: "Do buyers need a VR headset?", a: "No. The tool runs on a big screen, a tablet or in the browser through streaming. A headset is optional for the full experience." },
  { q: "Can we update finishes or prices later?", a: "Yes. [Confirm how updates to finishes, prices and availability are handled.]" },
  { q: "Can buyers abroad use it?", a: "Yes. Share a link or walk them through it on a video call, so NRI and overseas buyers can decide." },
  { q: "What do you need from us?", a: "Plans, elevations and your finish list. We build the rest." },
];

export default async function InteractiveVrPage() {
  const s = await getSettings();
  return (
    <>
      <section className="page-hero dark">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow">Interactive VR sales tool</span>
            <h1 className="h1">Sell from the site office, the expo stall or the buyer&apos;s phone.</h1>
            <p className="lead muted mt-24">An interactive 3D model of your project that buyers walk through, change and fall in love with, months before handover.</p>
            <div className="btn-row mt-32">
              <Link href={s.bookCallUrl} className="btn btn-primary">Book a live demo</Link>
              <Link href="/work" className="btn btn-secondary">See VR projects</Link>
            </div>
          </div>
          <div id="live-demo" className="tile" style={{ background: "var(--graphite)", scrollMarginTop: 96 }}>
            <span className="eyebrow">Try it live</span>
            <h2 className="h4">Explore our 360° bungalow tour (free)</h2>
            <p className="small muted mt-8">Runs in your browser or VR headset, no sign-up.</p>
            <div className="mt-16"><Embed360 src={s.demo360Url} title="360° bungalow tour" /></div>
            <hr style={{ border: 0, borderTop: "1px solid var(--slate)", margin: "28px 0" }} />
            <h2 className="h4">Full Unreal version: 3-minute live demo</h2>
            <p className="small muted mt-8 mb-16" style={{ marginBottom: 16 }}>Runs our real Unreal Engine project on a cloud computer and streams it to you. Enter your email to start; sessions end after 3 minutes.</p>
            <LiveDemoForm />
            <p className="small muted mt-16">Want the full version? <Link href={s.bookCallUrl} className="link">Book a guided demo on a call.</Link></p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="What it does" title="More than a render. A sales experience." />
          <div className="grid g3 mt-48">
            {[
              ["Walk at true scale", "Buyers move through every room at real size and feel the space, not just see it."],
              ["Change finishes live", "Swap flooring, wall colours, kitchens and furniture while the buyer watches."],
              ["Real views from every floor", "Pick a floor and a flat, then see the exact view from its balcony."],
              ["Day and night", "Switch light from morning sun to evening glow in one tap."],
              ["Any device", "Runs on VR headsets and big screens, and in the browser through streaming."],
              ["Built for selling", "Branded with your project, with a floor plan, unit details and a booking button."],
            ].map(([h, t]) => <div key={h} className="tile-light"><h3 className="h4">{h}</h3><p className="muted small mt-8">{t}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <SectionHead eyebrow="Where it sells" title="Four places it closes deals" />
          <div className="grid g4 mt-48">
            {[
              ["Site sales office", "Close bookings on the spot, before the show flat is built."],
              ["Property expos", "Pull crowds to your stall and stand out from printed brochures."],
              ["NRI and overseas buyers", "Share the tour on a call or a link, so buyers abroad can decide."],
              ["Launch events", "Give every visitor a guided walk through the project."],
            ].map(([h, t]) => (
              <div key={h}><Media label={`${h} photo`} ratio="r43" sizes="(max-width: 640px) 100vw, 25vw" /><h3 className="h4 mt-16">{h}</h3><p className="muted small mt-8">{t}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="How it works" title="Ready in about [X] weeks" />
          <ol className="grid g4 mt-48" style={{ padding: 0, listStyle: "none" }}>
            {[["Send drawings", "Plans, elevations and your finish list."], ["We build the model", "A real-time 3D model of every unit."], ["Test it with your team", "Walk it, give notes, we refine."], ["Launch and sell", "Set up on your devices, with training."]].map(([h, t], i) => (
              <li key={h} className="step"><span className="num">0{i + 1}</span><h3 className="h4">{h}</h3><p className="muted small mt-8">{t}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section sand">
        <div className="wrap">
          <SectionHead eyebrow="Packages" title="Pick the size of your project" />
          <div className="grid g3 mt-48">
            {[
              ["Starter", "One flat type, for tablets and the web.", ["1 unit type, fully furnished", "2 finish options", "Tablet and web version"]],
              ["Project", "The full project for your sales office.", ["Up to [4] unit types", "Amenities and exterior walk", "Headset, tablet and web", "Floor and view selector"]],
              ["Township", "Large projects and phased launches.", ["Unlimited unit types", "Master plan fly-through", "Custom booking flow", "Updates for each phase"]],
            ].map(([name, text, list]) => (
              <div key={name as string} className="tile-light" style={{ display: "flex", flexDirection: "column" }}>
                <span className="eyebrow">{name as string}</span>
                <p className="price">[PRICE]</p>
                <p className="muted small">{text as string}</p>
                <ul className="dots" style={{ flex: 1 }}>{(list as string[]).map((l) => <li key={l} className="small">{l}</li>)}</ul>
                <Link href={`/get-a-quote?service=interactive-vr&package=${String(name).toLowerCase()}`} className="btn btn-secondary">Ask for this package</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faqs items={faqs} title="Questions developers ask" />
      <FaqJsonLd items={faqs} />
      <CtaBand s={s} title="See it working on your project" text="Book a 20-minute live demo. Bring your floor plans and we will show you what is possible." primary="Book a live demo" href={s.bookCallUrl} />
    </>
  );
}
