import React, { useState } from 'react';

const SealTool = ({ text = '印', initialX = 50, initialY = 50 }) => {
    const [position, setPosition] = useState({ x: initialX, y: initialY });
    const [isDragging, setIsDragging] = useState(false);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

    const startDrag = (e) => {
        setIsDragging(true);
        setDragOffset({
            x: e.clientX - position.x,
            y: e.clientY - position.y
        });
        e.target.setPointerCapture(e.pointerId);
    };

    const onDrag = (e) => {
        if (!isDragging) return;
        setPosition({
            x: e.clientX - dragOffset.x,
            y: e.clientY - dragOffset.y
        });
    };

    const stopDrag = (e) => {
        setIsDragging(false);
        e.target.releasePointerCapture(e.pointerId);
    };

    return (
        <div
            className="seal"
            style={{
                transform: `translate(${position.x}px, ${position.y}px)`,
                position: 'absolute',
                top: 0,
                left: 0,
                width: 60,
                height: 60,
                cursor: isDragging ? 'grabbing' : 'grab',
                zIndex: 100,
                userSelect: 'none',
                touchAction: 'none'
            }}
            onPointerDown={startDrag}
            onPointerMove={onDrag}
            onPointerUp={stopDrag}
        >
            <div className="seal-inner" style={{
                width: '100%',
                height: '100%',
                backgroundColor: '#8b0000',
                color: 'white',
                border: '4px double #ffcccc',
                borderRadius: 4,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontFamily: "'Ma Shan Zheng', 'Courier New', serif",
                fontSize: 24,
                writingMode: 'vertical-rl',
                textOrientation: 'upright',
                boxShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                opacity: 0.9
            }}>
                {text}
            </div>
        </div>
    );
};

export default SealTool;
