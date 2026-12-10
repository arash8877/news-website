import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Keeps Create React App's port and output folder so running and deploying stay the same.
export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  preview: { port: 3000 },
  build: { outDir: "build" },
});
