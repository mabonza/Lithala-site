import { defineType, defineField } from "sanity";

export const clientLogoSchema = defineType({
  name: "clientLogo",
  title: "Client Logo",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Company Name", type: "string", validation: (R) => R.required() }),
    defineField({ name: "logo", title: "Logo", type: "image", options: { hotspot: true } }),
    defineField({ name: "website", title: "Website URL", type: "url" }),
    defineField({ name: "order", title: "Display Order", type: "number" }),
  ],
  preview: { select: { title: "name", media: "logo" } },
});
