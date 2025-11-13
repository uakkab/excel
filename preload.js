const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // File operations
  onFileNew: (callback) => ipcRenderer.on('file-new', callback),
  onFileOpen: (callback) => ipcRenderer.on('file-open', (event, data) => callback(data)),
  onFileSave: (callback) => ipcRenderer.on('file-save', callback),
  onFileSaveAs: (callback) => ipcRenderer.on('file-save-as', callback),

  // Save dialog
  saveFileDialog: (data) => ipcRenderer.invoke('save-file-dialog', data),
  saveFile: (filePath, data) => ipcRenderer.invoke('save-file', { filePath, data }),

  // Remove listeners
  removeListener: (channel, callback) => ipcRenderer.removeListener(channel, callback)
});
