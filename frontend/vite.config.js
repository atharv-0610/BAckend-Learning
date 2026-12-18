import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  server: {
    proxy: {
      // Forward requests starting with /api to our Express server.
      "/api": "http://localhost:3000"
    }
  }
});