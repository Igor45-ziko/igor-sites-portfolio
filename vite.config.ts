import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import config from "./site.config.json";
export default defineConfig({
  plugins: [
    react(),
    {
      name: "local-demo-indexes",
      configureServer(server) {
        server.middlewares.use((request, _response, next) => {
          if (request.url && /\/works\/[a-z-]+\/$/.test(request.url))
            request.url += "index.html";
          next();
        });
      },
    },
  ],
  base: config.base,
});
