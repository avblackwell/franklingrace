import { defineType, defineField } from "sanity"

export default defineType({
  name: "serviceOpportunity",
  title: "Service Opportunity",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "schedule",
      title: "Schedule",
      type: "string",
      description: "e.g. Every Friday evening",
    }),
    defineField({
      name: "contact",
      title: "Contact Person",
      type: "reference",
      to: [{ type: "staffMember" }],
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "signupUrl",
      title: "Signup URL",
      type: "url",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
    }),
  ],
  preview: {
    select: { title: "title", media: "image" },
  },
})
