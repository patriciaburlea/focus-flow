const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  startTracking: () => ipcRenderer.send("start-tracking"),
  stopTracking: () => ipcRenderer.send("stop-tracking"),
  onMessage: (callback) =>
    ipcRenderer.on("active-app", (_, data) => callback(data)),
  removeMessageListener: (callback) => {
    ipcRenderer.removeListener("active-app", callback);
  },
});
