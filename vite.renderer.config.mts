import path from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "tailwindcss";
import { defineConfig } from "vite";

const root = path.join(import.meta.dirname, "renderer");
const page = (name: string) => path.join(root, `${name}.html`);

// One project for all four windows, so they share React and the styles
export default defineConfig({
  root,
  plugins: [react()],
  css: { postcss: { plugins: [tailwindcss()] } },
  build: {
    target: "chrome128",
    outDir: path.join(import.meta.dirname, ".vite/renderer/main_window"),
    emptyOutDir: true,
    rollupOptions: { input: ["index", "tooltip", "questpanel", "map"].map(page) },
  },
});
