import path from "path";
import { pathToFileURL } from "url";

// Where Vite puts each window's page (renderer/<name>.html) and preload script
// (main/preloads/<name>.ts). In development pages come from its server.
export function pageUrl(name: "index" | "tooltip" | "questpanel" | "map"): string {
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) return `${MAIN_WINDOW_VITE_DEV_SERVER_URL}/${name}.html`;
  return pathToFileURL(
    path.join(__dirname, "../renderer", MAIN_WINDOW_VITE_NAME, `${name}.html`)
  ).toString();
}

export function preloadPath(name: "main" | "tooltip" | "questpanel" | "map"): string {
  return path.join(__dirname, `${name}.cjs`);
}
