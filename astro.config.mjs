import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://piotrnajberek.github.io",
  base: process.env.ASTRO_BASE ?? "/",
});
