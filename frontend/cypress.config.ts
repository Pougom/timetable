import { defineConfig } from "cypress";

export default defineConfig({
  // projectId: "4sgzc7",
  e2e: {
    baseUrl: "http://localhost:8080",
    experimentalStudio: true,
  },
});
