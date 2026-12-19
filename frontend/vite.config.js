import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  darkMode: "class",
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1600, // 👈 Ye line add kar do (Limit badha di)
  },
});
