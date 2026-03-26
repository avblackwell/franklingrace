import { defineType, defineField } from "sanity"

export default defineType({
  name: "sermonSeries",
  title: "Sermon Series",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Series Title",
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
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "image",
      title: "Series Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "startDate",
      title: "Start Date",
      type: "date",
    }),
    defineField({
      name: "endDate",
      title: "End Date",
      type: "date",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "startDate", media: "image" },
  },
})
