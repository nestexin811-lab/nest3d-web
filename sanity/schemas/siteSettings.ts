import { defineField, defineType } from "sanity";
import { imageField } from "./helpers";

export default defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "email", type: "string" }),
    defineField({ name: "whatsapp", title: "WhatsApp number (digits only, with country code, e.g. 919107599075)", type: "string" }),
    defineField({ name: "whatsappDisplay", title: "WhatsApp number as shown on the site", type: "string" }),
    defineField({ name: "offices", type: "array", of: [{ type: "object", fields: [{ name: "name", type: "string" }, { name: "address", type: "string" }] }] }),
    defineField({ name: "stats", title: "Homepage numbers", type: "array", of: [{ type: "object", fields: [{ name: "value", type: "string" }, { name: "label", type: "string" }] }] }),
    defineField({ name: "replyWithin", title: "Reply within (hours)", type: "string" }),
    defineField({ name: "clientLogos", type: "array", of: [imageField("logo", "Logo")] }),
    defineField({ name: "showreelUrl", title: "Homepage showreel video URL (MP4, optional)", type: "url" }),
    defineField({ name: "demo360Url", title: "Free 360° demo URL", type: "url" }),
    defineField({ name: "bookCallUrl", title: "Book a call link (Calendly, Zoho Bookings, etc.)", type: "string" }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
