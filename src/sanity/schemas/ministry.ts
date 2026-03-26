import { defineType, defineField } from "sanity"

export default defineType({
  name: "ministry",
  title: "Ministry / Program",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Adult Class", value: "adult-class" },
          { title: "Small Group", value: "small-group" },
          { title: "Youth", value: "youth" },
          { title: "Children", value: "children" },
          { title: "Worship", value: "worship" },
          { title: "Other", value: "other" },
        ],
      },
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
      title: "Meeting Schedule",
      type: "string",
      description: "e.g. Sundays 5:30-7:30pm in the SYC",
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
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
      name: "order",
      title: "Display Order",
      type: "number",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "image" },
  },
})
