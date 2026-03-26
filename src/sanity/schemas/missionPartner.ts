import { defineType, defineField } from "sanity"

export default defineType({
  name: "missionPartner",
  title: "Mission Partner",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
      description: "Person or organization name",
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: "e.g. Budapest, Hungary",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "photo",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "website",
      title: "Website",
      type: "url",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "location", media: "photo" },
  },
})
