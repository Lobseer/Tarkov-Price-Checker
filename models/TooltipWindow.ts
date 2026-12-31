import { BrowserWindow } from "electron";

import { pageUrl, preloadPath } from "../main/services/pages";

export default class TooltipWindow extends BrowserWindow {
  constructor() {
    super({
      frame: false,
      transparent: true,
      width: 1,
      height: 1,
      x: 0,
      y: 0,
      backgroundColor: "#00000000",
      skipTaskbar: true,
      resizable: false,
      focusable: false,
      // The overlay must sit above the (borderless) game window or it is
      // never seen - not tied to the user's "Always on top" setting
      alwaysOnTop: true,
      webPreferences: {
        preload: preloadPath("tooltip"),
      },
    });

    this.setAlwaysOnTop(true, "screen-saver");
    this.loadURL(pageUrl("tooltip"));
  }
}
