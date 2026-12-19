import { defineField, defineType } from "sanity";
import { imageField, slugField } from "./helpers";

export default defineType({
  name: "post",
  title: "Insights (blog)",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    slugField(),
    defineField({ name: "category", type: "string", options: { list: ["Pricing", "Real estate sales", "For architects", "Interactive VR", "Outsourcing", "Case studies"] } }),
    defineField({ name: "excerpt", title: "Short summary (also used for Google)", type: "text", rows: 3 }),
    defineField({ name: "readTime", title: "Read time (e.g. 6 min read)", type: "string" }),
    defineField({ name: "publishedAt", type: "date" }),
    defineField({ name: "featured", type: "boolean" }),
    imageField("image", "Cover image"),
    defineField({ name: "body", type: "array", of: [{ type: "block" }] }),
  ],
  preview: { select: { title: "title", subtitle: "category", media: "image" } },
});
