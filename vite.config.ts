import MillionLint from "@million/lint";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    watch: {
      usePolling: true,
    },
    host: true, // needed for the DC port mapping to work
    strictPort: true,
    port: 8080,

    proxy: {
      "/api": {
        target: "http://host.docker.internal:8081",
      },
    },
  },
  preview: {
    port: 8080,
    strictPort: true,
  },
  plugins: [react(), MillionLint.vite()],
});
