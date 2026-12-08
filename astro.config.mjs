import { defineConfig } from "astro/config";

// En local déjalo vacío. Para GitHub Pages: BASE_PATH=/nombre-repo npm run build
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  base,
  trailingSlash: "ignore",
  devToolbar: { enabled: false },
  build: { format: "directory" },
});
