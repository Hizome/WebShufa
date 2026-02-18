import React from 'react';
import './Toolbar.css';

const Toolbar = ({
    brushSize,
    setBrushSize,
    brushColor,
    setBrushColor,
    gridType,
    setGridType,
    canUndo,
    onUndo,
    onClear,
    onExport,
    sealText,
    setSealText,
    showSeal,
    setShowSeal
}) => {
    const colors = ['#1a1a1a', '#8b0000', '#1e3a8a', '#065f46'];

    return (
        <div className="toolbar">
            <div className="tool-group">
                <label>笔刷大小</label>
                <div className="row">
                    <input
                        type="range"
                        value={brushSize}
                        onChange={(e) => setBrushSize(+e.target.value)}
                        min="5"
                        max="100"
                    />
                    <span>{brushSize}</span>
                </div>
            </div>

            <div className="tool-group">
                <label>墨色</label>
                <div className="color-picker">
                    {colors.map(color => (
                        <button
                            key={color}
                            className={`color-btn ${brushColor === color ? 'active' : ''}`}
                            style={{ backgroundColor: color }}
                            onClick={() => setBrushColor(color)}
                        ></button>
                    ))}
                </div>
            </div>

            <div className="tool-group">
                <label>格线</label>
                <select value={gridType} onChange={(e) => setGridType(e.target.value)}>
                    <option value="none">无</option>
                    <option value="mizige">米字格</option>
                    <option value="tianzige">田字格</option>
                </select>
            </div>

            <div className="tool-group">
                <label>印章</label>
                <div className="seal-controls">
                    <input
                        type="text"
                        value={sealText}
                        onChange={(e) => setSealText(e.target.value)}
                        maxLength="4"
                        placeholder="姓名"
                        className="seal-input"
                    />
                    <button
                        onClick={() => setShowSeal(!showSeal)}
                        className={showSeal ? 'active' : ''}
                    >
                        {showSeal ? '隐藏' : '显示'}
                    </button>
                </div>
            </div>

            <div className="tool-group actions">
                <button onClick={onUndo} disabled={!canUndo}>撤销</button>
                <button onClick={onClear}>清空</button>
                <button onClick={onExport} className="primary">保存作品</button>
            </div>
        </div>
    );
};

export default Toolbar;
