import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import path from "path";

export default defineConfig({
  base: "/",
  plugins: [
    react(),
    tailwindcss(),
    // Compress all bundled images at build time. Cuts the 200MB of Figma-
    // exported PNGs down significantly without touching the design or the
    // source files. Runs only in `vite build` — dev is untouched.
    ViteImageOptimizer({
      png: { quality: 80 },
      jpeg: { quality: 80 },
      jpg: { quality: 80 },
      webp: { lossless: false, quality: 80 },
      // Pulse Hero screen layer: the supplied dashboard screenshots + screen mask ship as-is (lossless);
      // Alma competitor app icons: the stores' original files, kept byte-for-byte
      exclude: /curio-decor|hero-kid|sim-(sidebar|active|content)|empty-(dashboard|retentions|players|features|revenue|bugs)|screen-(retentions|revenue|features|mask)|alma-competitor-|hero-poster-|about-photo-|hero-sun|hero-hills-/,
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
  build: {
    outDir: "dist",
  },
});
