import React, { useState, useEffect } from 'react';
import opentype from 'opentype.js';

const CopybookLayer = ({ text = '永', fontUrl = '/fonts/MaShanZheng.ttf', width = 800, height = 600, fontSize = 400, opacity = 0.3 }) => {
    const [pathData, setPathData] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);
        opentype.load(fontUrl, (err, font) => {
            if (err) {
                console.error('Font loading error:', err);
                setError('Could not load font: ' + err);
                setLoading(false);
            } else {
                const textWidth = font.getAdvanceWidth(text, fontSize);
                const metrics = font.ascender - font.descender;
                const x = (width - textWidth) / 2;
                const y = (height + fontSize * 0.35) / 2;
                const path = font.getPath(text, x, y, fontSize);
                setPathData(path.toPathData(2));
                setLoading(false);
            }
        });
    }, [text, fontUrl, width, height, fontSize]);

    if (loading) return <div className="loading" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#888' }}>Loading Font...</div>;
    if (error) return <div className="error" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#888' }}>{error}</div>;

    return (
        <div className="copybook-layer" style={{ position: 'absolute', top: 0, left: 0, zIndex: 5, pointerEvents: 'none', width, height }}>
            <svg width={width} height={height} className="copybook-svg">
                <path
                    d={pathData}
                    fill="none"
                    stroke="#e04040"
                    strokeWidth="2"
                    opacity={opacity}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="4 4"
                />
            </svg>
        </div>
    );
};

export default CopybookLayer;
