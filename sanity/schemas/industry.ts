import { defineField, defineType } from "sanity";
import { faqsField, orderField, slugField, titleTextList } from "./helpers";

export default defineType({
  name: "industry",
  title: "Industries",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    slugField("name"),
    orderField,
    defineField({ name: "eyebrow", type: "string" }),
    defineField({ name: "title", title: "Headline", type: "string" }),
    defineField({ name: "intro", type: "text", rows: 3 }),
    defineField({ name: "short", title: "Short text (homepage card)", type: "string" }),
    defineField({ name: "heroLabel", title: "Hero image description", type: "string" }),
    titleTextList("reasons", "Why choose us"),
    defineField({ name: "packages", type: "array", of: [{ type: "object", fields: [{ name: "name", type: "string" }, { name: "text", type: "text", rows: 2 }, { name: "price", type: "string" }] }] }),
    faqsField,
    defineField({ name: "ctaTitle", type: "string" }),
    defineField({ name: "ctaText", type: "text", rows: 2 }),
  ],
});
