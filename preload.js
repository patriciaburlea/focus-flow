const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  getActiveApp: () => ipcRenderer.invoke("get-active-app"),
});
