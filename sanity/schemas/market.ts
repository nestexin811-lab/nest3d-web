import { defineField, defineType } from "sanity";
import { faqsField, orderField } from "./helpers";

export default defineType({
  name: "market",
  title: "Markets (countries)",
  type: "document",
  fields: [
    defineField({ name: "country", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Web address (e.g. usa)", type: "slug", options: { source: "country" }, validation: (r) => r.required() }),
    orderField,
    defineField({ name: "currency", title: "Currency code (USD, GBP...)", type: "string" }),
    defineField({ name: "currencySymbol", type: "string" }),
    defineField({ name: "title", title: "Headline", type: "string" }),
    defineField({ name: "intro", type: "text", rows: 3 }),
    defineField({ name: "hours", title: "Call hours text", type: "string" }),
    defineField({ name: "timeline", title: "Time difference steps", type: "array", of: [{ type: "object", fields: [{ name: "label", type: "string" }, { name: "time", type: "string" }] }] }),
    defineField({ name: "prices", title: "Starting prices", type: "array", of: [{ type: "object", fields: [{ name: "name", type: "string" }, { name: "price", type: "string" }, { name: "text", type: "string" }] }] }),
    faqsField,
  ],
});
