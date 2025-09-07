const { app, BrowserWindow, ipcMain, Notification } = require("electron");
const path = require("path");
const getWindows = require("get-windows");
const isDev = require("electron-is-dev");

let win;
let activeInterval;

async function createWindow() {
  win = new BrowserWindow({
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

ipcMain.on("start-tracking", () => {
  console.log("timer started");
  activeInterval = setInterval(async () => {
    const window = await getWindows.activeWindow();
    console.log('window is"', window);
    const payload = {
      id: window.id,
      title: window.title,
      owner: {
        name: window.owner.name,
        path: window.owner.path,
      },
      bounds: window.bounds,
      platform: window.platform,
      url: window.url || "none",
    };
    win.webContents.send("active-app", payload);
  }, 5000);
});

ipcMain.on("stop-tracking", () => {
  console.log("timer stopped");
  clearInterval(activeInterval);
});

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
