import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// Fully static output — no server, no adapter.
// GitHub Pages project sites are served from /<repo-name>/, so `base` is
// driven by the BASE_PATH env var (computed in .github/workflows/deploy.yml).
// For a user site (<username>.github.io) the workflow sets BASE_PATH=/.
export default defineConfig({
  integrations: [react()],
  output: "static",
  site: process.env.SITE_URL || "https://YOUR_GITHUB_USERNAME.github.io",
  base: process.env.BASE_PATH || "/",
  build: {
    format: "directory",
  },
});
