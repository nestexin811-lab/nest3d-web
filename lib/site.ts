export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.nest3d.in").replace(/\/$/, "");
export const SITE_NAME = "Nest3D";
export const SITE_TAGLINE = "Architectural visualization studio";
export const DEFAULT_DESCRIPTION =
  "Photoreal 3D renders, walkthrough animations, Interactive VR sales tools and 360° virtual tours for real estate developers, architects and interior designers in India, the USA, UK, UAE and Australia.";

export const NAV = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/interactive-vr", label: "Interactive VR" },
  { href: "/industries", label: "Industries" },
  { href: "/markets", label: "Markets" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
];

export function waLink(number: string, text = "Hi Nest3D, I would like a quote for a project.") {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
