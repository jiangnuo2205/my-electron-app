const { contextBridge } = require('electron')

// 脚本通过 versions 这一全局变量，将 Electron 的 process.versions 对象暴露给渲染器。 https://www.electronjs.org/zh/docs/latest/tutorial/tutorial-preload


contextBridge.exposeInMainWorld('versions', {
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron，
    ping: () => ipcRenderer.invoke('ping')

  // 除函数之外，我们也可以暴露变量
})