const { app, BrowserWindow, ipcMain, Notification } = require("electron");
const path = require("path");
const getWindows = require("get-windows");
const isDev = require("electron-is-dev");

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.loadURL(
    isDev
      ? "http://localhost:3000"
      : `file://${path.join(__dirname, "build/index.html")}`
  );
}

ipcMain.handle("get-active-app", async () => {
  const window = await getWindows.activeWindow();
  console.log("window is", window);
  return window;
});

// ipcMain.addListener("log-window-activity", (data) => {
//   console.log("data is", data);
// });

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
