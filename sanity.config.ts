import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"
import { schemaTypes } from "./src/sanity/schemas"

export default defineConfig({
  name: "franklingrace",
  title: "Grace UMC",
  projectId: "mklf3pq8",
  dataset: "production",
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
})
