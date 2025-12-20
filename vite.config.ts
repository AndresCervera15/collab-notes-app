import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/collaborative-notes-mvp/",
  server: {
    port: 3000,
  },
});
