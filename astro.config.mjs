// @ts-check

import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import sanity from "@sanity/astro"

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  site: "https://www.franklingrace.org",
  output: "static",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    react(),
    sitemap(),
    sanity({
      projectId: "mklf3pq8",
      dataset: "production",
      useCdn: true,
      // To embed Sanity Studio at /studio, uncomment studioBasePath
      // and switch output to "hybrid" with a server adapter (Vercel, Netlify, etc.)
      // studioBasePath: "/studio",
    }),
  ],

  adapter: cloudflare()
})