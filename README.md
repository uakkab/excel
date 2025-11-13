# Spreadsheet Desktop Application

A powerful desktop spreadsheet application built with **Electron**, **React**, and **Handsontable**.

## Features

- **Full Spreadsheet Functionality**: Create, edit, and manage spreadsheets with familiar interface
- **Formula Support**: Use formulas and calculations in cells
- **File Operations**: Open, save, and create new spreadsheet files
- **Import/Export**: Support for CSV and JSON file formats
- **Rich Editing**: Context menus, column/row resizing, sorting, filtering
- **Cell Features**: Merge cells, add comments, custom borders
- **Keyboard Shortcuts**:
  - `Ctrl/Cmd + N` - New file
  - `Ctrl/Cmd + O` - Open file
  - `Ctrl/Cmd + S` - Save file
  - `Ctrl/Cmd + Shift + S` - Save as

## Tech Stack

- **Electron** - Desktop application framework
- **React** - UI library
- **Vite** - Fast build tool and dev server
- **Handsontable** - Powerful spreadsheet library

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

If you encounter issues with Electron binary download:

```bash
ELECTRON_SKIP_BINARY_DOWNLOAD=1 npm install
```

Then install Electron separately:

```bash
npm install electron
```

## Running the Application

### Development Mode

```bash
npm start
```

This will:
1. Start the Vite dev server on port 5173
2. Launch the Electron application
3. Enable hot reloading for quick development

### Production Build

Build the application:

```bash
npm run build
```

Package for distribution:

```bash
npm run package
```

This will create distributable files in the `release` directory.

## Project Structure

```
spreadsheet-app/
├── src/
│   ├── App.jsx          # Main React component with Handsontable
│   ├── App.css          # Application styles
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── main.js              # Electron main process
├── preload.js           # Electron preload script (security bridge)
├── index.html           # HTML entry point
├── vite.config.js       # Vite configuration
└── package.json         # Project dependencies

```

## File Formats

The application supports:

- **JSON** (.json) - Stores spreadsheet data as JSON array
- **CSV** (.csv) - Comma-separated values format

## Features in Detail

### Spreadsheet Capabilities

- **50 rows x 26 columns** default grid (expandable)
- Row and column headers (A, B, C... format)
- Context menu with common operations
- Undo/Redo functionality
- Column sorting and filtering
- Cell merging
- Comments on cells
- Custom cell borders

### File Operations

- **New**: Create a blank spreadsheet
- **Open**: Load CSV or JSON files
- **Save**: Save to current file
- **Save As**: Save to a new file location

### Menu Bar

The application includes a native menu bar with:
- File menu (New, Open, Save, Save As, Exit)
- Edit menu (Undo, Redo, Cut, Copy, Paste)
- View menu (Reload, DevTools, Zoom controls)

## Development

### Key Files

- **main.js**: Electron main process - handles application lifecycle, menu, and file dialogs
- **preload.js**: Security bridge between main and renderer processes
- **src/App.jsx**: Main React component with Handsontable integration
- **vite.config.js**: Development server configuration

### Security

The application uses Electron's security best practices:
- `contextIsolation: true`
- `nodeIntegration: false`
- Preload script for controlled IPC communication

## Extending the Application

### Adding New Features

1. **Formulas**: Handsontable includes formula support - extend in `App.jsx`
2. **More file formats**: Add Excel support with libraries like `xlsx`
3. **Cloud storage**: Integrate with Google Drive, Dropbox, etc.
4. **Collaboration**: Add real-time collaboration features
5. **Charts**: Add data visualization capabilities

### Customizing Handsontable

Edit the Handsontable configuration in `src/App.jsx`:

```javascript
new Handsontable(containerRef.current, {
  // Add or modify options here
  // See: https://handsontable.com/docs/
});
```

## License

MIT

## Troubleshooting

### Electron Binary Download Issues

If you see `403 Forbidden` or network errors during `npm install`:

```bash
# Skip binary download during install
ELECTRON_SKIP_BINARY_DOWNLOAD=1 npm install

# Then install electron separately
npm install electron
```

### Development Server Issues

If the app opens before Vite is ready, increase the wait time in `package.json`:

```json
"start": "concurrently \"npm run dev\" \"wait-on http://localhost:5173 && sleep 2 && electron .\""
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
