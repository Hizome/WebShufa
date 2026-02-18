import React from 'react';

const BackgroundGrid = ({ width, height, gridType = 'mizige' }) => {
    return (
        <div className="background-layer" style={{ position: 'absolute', top: 0, left: 0, zIndex: 0, pointerEvents: 'none' }}>
            <svg width={width} height={height}>
                <defs>
                    <filter id="paper-noise">
                        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise" />
                        <feDiffuseLighting lightingColor="#fdfbf7" surfaceScale="2">
                            <feDistantLight azimuth="45" elevation="60" />
                        </feDiffuseLighting>
                    </filter>
                </defs>

                <rect width="100%" height="100%" filter="url(#paper-noise)" fill="#fdfbf7" />

                {gridType !== 'none' && (
                    <g stroke="#e04040" strokeWidth="1" strokeDasharray="5 5" opacity="0.3">
                        {/* Box */}
                        <rect x="0" y="0" width={width} height={height} fill="none" strokeWidth="2" strokeDasharray="none" />

                        {/* Center cross */}
                        <line x1={width / 2} y1="0" x2={width / 2} y2={height} />
                        <line x1="0" y1={height / 2} x2={width} y2={height / 2} />

                        {/* Diagonals for Mi Zi Ge */}
                        {gridType === 'mizige' && (
                            <>
                                <line x1="0" y1="0" x2={width} y2={height} />
                                <line x1={width} y1="0" x2="0" y2={height} />
                            </>
                        )}
                    </g>
                )}
            </svg>
        </div>
    );
};

export default BackgroundGrid;
