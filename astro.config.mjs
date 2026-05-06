import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "server",
  adapter: cloudflare({
    platformProxy: { enabled: true },
  }),
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      // Cloudflare Workers runtime has no MessageChannel — alias React SSR
      // to the edge build (Web APIs only). Only at build time, not in dev.
      alias: process.env.NODE_ENV === "production"
        ? { "react-dom/server": "react-dom/server.edge" }
        : undefined,
    },
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "fr", "th"],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
  },
  site: "https://wann.pages.dev",
});
