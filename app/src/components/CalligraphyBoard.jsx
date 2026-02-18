import React, { useState, useRef, useImperativeHandle, forwardRef, useMemo } from 'react';
import { getStroke } from 'perfect-freehand';
import { getSvgPathFromStroke } from '../utils/stroke';
import BackgroundGrid from './BackgroundGrid';
import CopybookLayer from './CopybookLayer';
import SealTool from './SealTool';
import html2canvas from 'html2canvas';

const CalligraphyBoard = forwardRef(({
    text = '永',
    brushSize = 16,
    brushColor = '#333',
    gridType = 'mizige',
    sealText = '印',
    showSeal = false,
    onUndoAvailabilityChange
}, ref) => {
    const [strokes, setStrokes] = useState([]);
    const [currentStroke, setCurrentStroke] = useState(null);
    const wrapperRef = useRef(null);

    // Helper to get options
    const getOptions = (size) => ({
        size,
        thinning: 0.7,
        smoothing: 0.5,
        streamline: 0.6,
        easing: (t) => t,
        start: {
            taper: 0,
            easing: (t) => t,
        },
        end: {
            taper: 10,
            easing: (t) => t,
        },
    });

    // Current options memoized
    const currentOptions = useMemo(() => getOptions(brushSize), [brushSize]);

    const handlePointerDown = (e) => {
        e.target.setPointerCapture(e.pointerId);
        setCurrentStroke({
            points: [[e.nativeEvent.offsetX, e.nativeEvent.offsetY, e.pressure]],
            color: brushColor,
            size: brushSize
        });
    };

    const handlePointerMove = (e) => {
        if (!currentStroke) return;
        const point = [e.nativeEvent.offsetX, e.nativeEvent.offsetY, e.pressure];
        setCurrentStroke(prev => ({
            ...prev,
            points: [...prev.points, point]
        }));
    };

    const handlePointerUp = (e) => {
        if (!currentStroke) return;
        const newStrokes = [...strokes, {
            points: currentStroke.points,
            color: currentStroke.color,
            options: getOptions(currentStroke.size)
        }];
        setStrokes(newStrokes);
        setCurrentStroke(null);
        onUndoAvailabilityChange?.(true);
    };

    useImperativeHandle(ref, () => ({
        clear: () => {
            setStrokes([]);
            onUndoAvailabilityChange?.(false);
        },
        undo: () => {
            setStrokes(prev => {
                const newStrokes = prev.slice(0, -1);
                onUndoAvailabilityChange?.(newStrokes.length > 0);
                return newStrokes;
            });
        },
        exportImage: async () => {
            if (!wrapperRef.current) return;
            try {
                const canvas = await html2canvas(wrapperRef.current, {
                    backgroundColor: null,
                    scale: 2
                });
                const link = document.createElement('a');
                link.download = `shufa-${Date.now()}.png`;
                link.href = canvas.toDataURL('image/png');
                link.click();
            } catch (err) {
                console.error('Export failed:', err);
                alert('导出失败: ' + err.message);
            }
        }
    }));

    return (
        <div className="board-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: 20 }}>
            <div className="canvas-wrapper" ref={wrapperRef} style={{ position: 'relative', width: 800, height: 600, boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
                <BackgroundGrid width={800} height={600} gridType={gridType} />
                <CopybookLayer width={800} height={600} text={text} />
                {showSeal && <SealTool text={sealText} initialX={680} initialY={500} />}

                <svg
                    className="calligraphy-canvas"
                    width={800}
                    height={600}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerLeave={handlePointerUp}
                    style={{ position: 'relative', zIndex: 10, background: 'transparent', cursor: 'crosshair' }}
                >
                    {strokes.map((stroke, index) => (
                        <path
                            key={index}
                            d={getSvgPathFromStroke(getStroke(stroke.points, stroke.options))}
                            fill={stroke.color}
                        />
                    ))}
                    {currentStroke && (
                        <path
                            d={getSvgPathFromStroke(getStroke(currentStroke.points, currentOptions))}
                            fill={brushColor}
                        />
                    )}
                </svg>
            </div>
        </div>
    );
});

export default CalligraphyBoard;
