import { defineField, defineType } from "sanity";
import { imageField, slugField } from "./helpers";

export default defineType({
  name: "service",
  title: "Services",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    slugField(),
    defineField({ name: "number", title: "Number (01, 02...)", type: "string" }),
    defineField({ name: "short", title: "Short text (homepage)", type: "text", rows: 2 }),
    defineField({ name: "description", type: "text", rows: 4 }),
    defineField({ name: "bullets", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "turnaround", title: "Turnaround and price line", type: "string" }),
    defineField({ name: "ctaLabel", title: "Button text", type: "string" }),
    defineField({ name: "ctaHref", title: "Button link", type: "string" }),
    imageField("image", "Image"),
  ],
});
