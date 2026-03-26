import { defineType, defineField } from "sanity"

export default defineType({
  name: "preschoolClass",
  title: "Preschool Class",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Class Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "ageRange",
      title: "Age Range",
      type: "string",
      description: "e.g. 3-year-olds",
    }),
    defineField({
      name: "schedule",
      title: "Schedule",
      type: "string",
      description: "e.g. Mon/Wed, 8-11am",
    }),
    defineField({
      name: "tuition",
      title: "Monthly Tuition",
      type: "string",
      description: "e.g. $168/month",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "tuition" },
  },
})
