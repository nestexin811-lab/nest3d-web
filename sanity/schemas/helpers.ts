import { defineField } from "sanity";

export const imageField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [defineField({ name: "alt", title: "Alt text (describe the image for Google and screen readers)", type: "string" })],
  });

export const slugField = (source = "title") =>
  defineField({ name: "slug", title: "Web address (slug)", type: "slug", options: { source }, validation: (r) => r.required() });

export const faqsField = defineField({
  name: "faqs",
  title: "FAQ",
  type: "array",
  of: [{ type: "object", fields: [{ name: "q", title: "Question", type: "string" }, { name: "a", title: "Answer", type: "text", rows: 3 }], preview: { select: { title: "q" } } }],
});

export const titleTextList = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "array",
    of: [{ type: "object", fields: [{ name: "title", type: "string" }, { name: "text", type: "text", rows: 2 }], preview: { select: { title: "title" } } }],
  });

export const orderField = defineField({ name: "order", title: "Sort order", type: "number" });
