import { useEffect, useRef, useState } from 'react';
import Handsontable from 'handsontable';
import 'handsontable/dist/handsontable.full.min.css';
import './App.css';

function App() {
  const containerRef = useRef(null);
  const hotRef = useRef(null);
  const [currentFile, setCurrentFile] = useState(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize Handsontable
    hotRef.current = new Handsontable(containerRef.current, {
      data: generateEmptyData(50, 26),
      rowHeaders: true,
      colHeaders: generateColumnHeaders(26),
      contextMenu: true,
      manualColumnResize: true,
      manualRowResize: true,
      height: '100%',
      width: '100%',
      licenseKey: 'non-commercial-and-evaluation',
      formulas: {
        engine: Handsontable.plugins.Formulas,
      },
      undo: true,
      search: true,
      filters: true,
      dropdownMenu: true,
      columnSorting: true,
      mergeCells: true,
      comments: true,
      customBorders: true,
    });

    // Set up Electron API listeners
    if (window.electronAPI) {
      window.electronAPI.onFileNew(() => {
        hotRef.current.loadData(generateEmptyData(50, 26));
        setCurrentFile(null);
      });

      window.electronAPI.onFileOpen(({ filePath, content }) => {
        try {
          const data = parseFileContent(content, filePath);
          hotRef.current.loadData(data);
          setCurrentFile(filePath);
        } catch (error) {
          console.error('Error opening file:', error);
        }
      });

      window.electronAPI.onFileSave(async () => {
        if (currentFile) {
          await saveFile(currentFile);
        } else {
          await saveFileAs();
        }
      });

      window.electronAPI.onFileSaveAs(async () => {
        await saveFileAs();
      });
    }

    return () => {
      if (hotRef.current) {
        hotRef.current.destroy();
      }
    };
  }, []);

  const generateEmptyData = (rows, cols) => {
    return Array(rows).fill(null).map(() => Array(cols).fill(''));
  };

  const generateColumnHeaders = (count) => {
    const headers = [];
    for (let i = 0; i < count; i++) {
      headers.push(columnToLetter(i));
    }
    return headers;
  };

  const columnToLetter = (column) => {
    let temp;
    let letter = '';
    while (column >= 0) {
      temp = column % 26;
      letter = String.fromCharCode(temp + 65) + letter;
      column = Math.floor(column / 26) - 1;
    }
    return letter;
  };

  const parseFileContent = (content, filePath) => {
    if (filePath.endsWith('.json')) {
      return JSON.parse(content);
    } else if (filePath.endsWith('.csv')) {
      const rows = content.split('\n').map(row => {
        // Simple CSV parser (handles basic cases)
        return row.split(',').map(cell => cell.trim());
      });
      return rows;
    }
    return generateEmptyData(50, 26);
  };

  const saveFile = async (filePath) => {
    if (!window.electronAPI) return;

    const data = hotRef.current.getData();
    let content;

    if (filePath.endsWith('.json')) {
      content = JSON.stringify(data, null, 2);
    } else if (filePath.endsWith('.csv')) {
      content = data.map(row => row.join(',')).join('\n');
    } else {
      content = JSON.stringify(data, null, 2);
    }

    const result = await window.electronAPI.saveFile(filePath, content);
    if (result.success) {
      console.log('File saved successfully');
    }
  };

  const saveFileAs = async () => {
    if (!window.electronAPI) return;

    const data = hotRef.current.getData();
    const content = JSON.stringify(data, null, 2);

    const result = await window.electronAPI.saveFileDialog(content);
    if (result.success) {
      setCurrentFile(result.filePath);
      console.log('File saved successfully');
    }
  };

  return (
    <div className="app">
      <div className="toolbar">
        <h1>Spreadsheet App</h1>
        <div className="file-info">
          {currentFile ? (
            <span>📄 {currentFile.split('/').pop()}</span>
          ) : (
            <span>📄 Untitled</span>
          )}
        </div>
      </div>
      <div className="spreadsheet-container" ref={containerRef}></div>
    </div>
  );
}

export default App;
