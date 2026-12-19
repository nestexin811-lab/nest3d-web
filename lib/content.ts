/**
 * All page content comes through these functions.
 * When Sanity has content it is used; otherwise the placeholder content in ./placeholder.ts is shown.
 */
import { sanityFetch } from "./sanity";
import * as ph from "./placeholder";
import type { Industry, LandingPage, Market, Post, Project, Service, Settings, TeamMember, Testimonial } from "./types";

const IMG = `{ "url": asset->url, "alt": coalesce(alt, ""), "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }`;

type Block = { _type: string; children?: { text?: string }[] };
const blocksToParagraphs = (body: unknown): string[] =>
  Array.isArray(body)
    ? (body as Block[]).filter((b) => b._type === "block").map((b) => (b.children || []).map((c) => c.text || "").join(""))
    : [];

function nonEmpty<T>(v: T[] | null | undefined, fallback: T[]): T[] {
  return v && v.length ? v : fallback;
}

export async function getSettings(): Promise<Settings> {
  const s = await sanityFetch<Partial<Settings> | null>(
    `*[_type == "siteSettings"][0]{ email, whatsapp, whatsappDisplay, offices[]{name, address}, stats[]{value, label}, replyWithin, "clientLogos": clientLogos[]${IMG}, showreelUrl, demo360Url, bookCallUrl }`,
  );
  if (!s) return ph.settings;
  const merged = { ...ph.settings } as Settings;
  for (const [k, v] of Object.entries(s)) {
    if (v !== null && v !== undefined && !(Array.isArray(v) && v.length === 0)) (merged as Record<string, unknown>)[k] = v;
  }
  return merged;
}

export async function getServices(): Promise<Service[]> {
  const r = await sanityFetch<Service[]>(
    `*[_type == "service"] | order(number asc){ "slug": slug.current, number, title, short, description, bullets, turnaround, ctaLabel, ctaHref, "image": image${IMG}, "imageLabel": coalesce(image.alt, title) }`,
  );
  return nonEmpty(r, ph.services);
}

const PROJECT = `{ "slug": slug.current, title, service, category, sector, city, country, summary, client, servicesDelivered, deliveredIn, brief, challenge, approach, "heroImage": heroImage${IMG}, "beforeImage": beforeImage${IMG}, "afterImage": afterImage${IMG}, "gallery": gallery[]${IMG}, videoUrl, results[]{value, label}, quote{text, name, role}, featured }`;

export async function getProjects(): Promise<Project[]> {
  const r = await sanityFetch<Project[]>(`*[_type == "project"] | order(orderRank asc, _createdAt desc)${PROJECT}`);
  return nonEmpty(r, ph.projects);
}

export async function getProject(slug: string): Promise<Project | null> {
  const all = await getProjects();
  return all.find((p) => p.slug === slug) || null;
}

export async function getPosts(): Promise<Post[]> {
  const r = await sanityFetch<(Omit<Post, "body"> & { body: unknown })[]>(
    `*[_type == "post"] | order(publishedAt desc){ "slug": slug.current, title, category, excerpt, readTime, publishedAt, "image": image${IMG}, body, featured }`,
  );
  if (!r || !r.length) return ph.posts;
  return r.map((p) => ({ ...p, body: blocksToParagraphs(p.body) }));
}

export async function getPost(slug: string): Promise<Post | null> {
  return (await getPosts()).find((p) => p.slug === slug) || null;
}

export async function getIndustries(): Promise<Industry[]> {
  const r = await sanityFetch<Industry[]>(
    `*[_type == "industry"] | order(order asc){ "slug": slug.current, name, eyebrow, title, intro, short, heroLabel, reasons[]{title, text}, packages[]{name, text, price}, faqs[]{q, a}, ctaTitle, ctaText }`,
  );
  return nonEmpty(r, ph.industries);
}

export async function getMarkets(): Promise<Market[]> {
  const r = await sanityFetch<Market[]>(
    `*[_type == "market"] | order(order asc){ "slug": slug.current, country, currency, currencySymbol, title, intro, hours, timeline[]{label, time}, prices[]{name, price, text}, faqs[]{q, a} }`,
  );
  return nonEmpty(r, ph.markets);
}

export async function getTeam(): Promise<TeamMember[]> {
  const r = await sanityFetch<TeamMember[]>(`*[_type == "teamMember"] | order(order asc){ name, role, "photo": photo${IMG} }`);
  return nonEmpty(r, ph.team);
}

export async function getTestimonial(): Promise<Testimonial> {
  const r = await sanityFetch<Testimonial | null>(`*[_type == "testimonial"][0]{ text, name, role }`);
  return r || ph.testimonial;
}

export async function getLandingPages(): Promise<LandingPage[]> {
  const r = await sanityFetch<LandingPage[]>(
    `*[_type == "landingPage"]{ "slug": slug.current, campaign, eyebrow, title, offer, subline, ticks, reasons[]{title, text}, faqs[]{q, a}, quote{text, name, role}, closingTitle, "background": background${IMG} }`,
  );
  return nonEmpty(r, ph.landingPages);
}
