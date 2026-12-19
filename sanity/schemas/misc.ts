import { defineField, defineType } from "sanity";
import { faqsField, imageField, orderField, slugField, titleTextList } from "./helpers";

export const teamMember = defineType({
  name: "teamMember",
  title: "Team",
  type: "document",
  fields: [defineField({ name: "name", type: "string" }), defineField({ name: "role", type: "string" }), orderField, imageField("photo", "Photo")],
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonials",
  type: "document",
  fields: [defineField({ name: "text", type: "text", rows: 3 }), defineField({ name: "name", type: "string" }), defineField({ name: "role", type: "string" })],
  preview: { select: { title: "name", subtitle: "role" } },
});

export const landingPage = defineType({
  name: "landingPage",
  title: "Campaign landing pages",
  type: "document",
  fields: [
    defineField({ name: "campaign", title: "Campaign name", type: "string" }),
    slugField("campaign"),
    defineField({ name: "eyebrow", type: "string" }),
    defineField({ name: "title", title: "Headline", type: "string" }),
    defineField({ name: "offer", type: "text", rows: 2 }),
    defineField({ name: "subline", type: "string" }),
    defineField({ name: "ticks", title: "Tick list", type: "array", of: [{ type: "string" }] }),
    titleTextList("reasons", "Why it works"),
    faqsField,
    defineField({ name: "quote", type: "object", fields: [{ name: "text", type: "text", rows: 3 }, { name: "name", type: "string" }, { name: "role", type: "string" }] }),
    defineField({ name: "closingTitle", type: "string" }),
    imageField("background", "Background image"),
  ],
});
