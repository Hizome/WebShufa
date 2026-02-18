import React, { useState, useRef } from 'react';
import CalligraphyBoard from './components/CalligraphyBoard';
import Toolbar from './components/Toolbar';
import './App.css';

function App() {
  const [inputText, setInputText] = useState('永');
  const [brushSize, setBrushSize] = useState(16);
  const [brushColor, setBrushColor] = useState('#1a1a1a');
  const [gridType, setGridType] = useState('mizige');
  const [canUndo, setCanUndo] = useState(false);
  const [sealText, setSealText] = useState('李白');
  const [showSeal, setShowSeal] = useState(false);

  const boardRef = useRef(null);

  return (
    <div className="app-container">
      <Toolbar
        brushSize={brushSize}
        setBrushSize={setBrushSize}
        brushColor={brushColor}
        setBrushColor={setBrushColor}
        gridType={gridType}
        setGridType={setGridType}
        canUndo={canUndo}
        onUndo={() => boardRef.current?.undo()}
        onClear={() => boardRef.current?.clear()}
        onExport={() => boardRef.current?.exportImage()}
        sealText={sealText}
        setSealText={setSealText}
        showSeal={showSeal}
        setShowSeal={setShowSeal}
      />

      <h1>云墨 (WebCalligraphy)</h1>

      <div className="controls">
        <label>临摹文字：</label>
        <input
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          type="text"
          maxLength="4"
          placeholder="请输入文字"
        />
      </div>

      <CalligraphyBoard
        ref={boardRef}
        text={inputText}
        brushSize={brushSize}
        brushColor={brushColor}
        gridType={gridType}
        sealText={sealText}
        showSeal={showSeal}
        onUndoAvailabilityChange={setCanUndo}
      />
    </div>
  );
}

export default App;
