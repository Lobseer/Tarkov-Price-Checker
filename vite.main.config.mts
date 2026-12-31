import { defineConfig } from "vite";

// The main process and the preload scripts. Electron 32 runs Node 20.
export default defineConfig({
  build: {
    target: "node20",
    // Native: shipped as files next to the bundle, see forge.config.ts
    rollupOptions: { external: ["koffi"] },
  },
});
