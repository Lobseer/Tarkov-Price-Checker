import {
  BrowserWindow,
  BrowserWindowConstructorOptions,
  shell,
} from "electron";
import { getUserConfigData, setUserConfigData } from "../services/config";
import { UserConfig } from "../../models/UserConfig";
import path from "path";
import { app } from "electron";
import { isDev } from "../../utils";
import { pageUrl, preloadPath } from "./pages";

export function appIconPath(): string {
  return path.join(isDev() ? app.getAppPath() : process.resourcesPath, "icon.ico");
}

export async function openMainWindow(): Promise<BrowserWindow> {
  const userConfig: UserConfig = getUserConfigData();
  const entry = pageUrl("index");

  const config: BrowserWindowConstructorOptions = {
    width: userConfig.mainWindow.width,
    height: userConfig.mainWindow.height,
    x: userConfig.mainWindow.x,
    y: userConfig.mainWindow.y,
    webPreferences: {
      spellcheck: false,
      preload: preloadPath("main"),
    },
    frame: !userConfig.isFrameless,
    autoHideMenuBar: true,
    transparent: userConfig.isFrameless,
    // surface-900: shows through the page and before it has loaded
    backgroundColor: userConfig.isFrameless ? "#00000000" : "#12171f",
    title: "Tarkov Price Checker",
    icon: appIconPath(),
  };

  const win = new BrowserWindow(config);

  // External links (tarkovtracker.org, GitHub, ...) open in the
  // default browser instead of navigating the app window away
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://") || url.startsWith("http://")) {
      shell.openExternal(url);
    }
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (event, url) => {
    if (!url.startsWith(entry)) {
      event.preventDefault();
      if (url.startsWith("https://") || url.startsWith("http://")) {
        shell.openExternal(url);
      }
    }
  });

  win.on("resize", () => {
    const userConfig: UserConfig = getUserConfigData();
    userConfig.mainWindow.width = win.getBounds().width;
    userConfig.mainWindow.height = win.getBounds().height;

    setUserConfigData(userConfig);
  });

  win.on("move", () => {
    const userConfig: UserConfig = getUserConfigData();
    userConfig.mainWindow.x = win.getBounds().x;
    userConfig.mainWindow.y = win.getBounds().y;

    setUserConfigData(userConfig);
  });

  const loadedPromise = new Promise<void>((resolve, reject) => {
    const timeout = setTimeout(
      () => reject(new Error("Timed-out waiting for window to load")),
      10000
    );
    win.webContents.once("did-finish-load", () => {
      clearTimeout(timeout);
      resolve();
    });
  });

  win.loadURL(entry);
  try {
    await loadedPromise;
    return win;
  } catch (error) {
    win.destroy();
    throw error;
  }
}
