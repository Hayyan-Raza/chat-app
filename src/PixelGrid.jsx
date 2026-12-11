import React from 'react';

const COLORS = ['#196127', '#239a3b', '#7bc96f', '#54aeff', '#d97706', '#8250df'];

export default function PixelGrid({ size = 12, height = '250px' }) {
  // Enough squares to fill wide screens at 12px each (extra ones get clipped by overflow: hidden)
  const squares = Array.from({ length: 3000 });

  const handleMouseEnter = (e) => {
    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    e.target.style.transition = 'none';
    e.target.style.backgroundColor = randomColor;
  };

  const handleMouseLeave = (e) => {
    e.target.style.transition = 'background-color 1s ease';
    e.target.style.backgroundColor = 'transparent';
  };

  return (
    <div
      style={{
        width: '100%',
        height: height,
        display: 'grid',
        gridTemplateColumns: `repeat(auto-fill, ${size}px)`,
        gridAutoRows: `${size}px`,
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {squares.map((_, index) => (
        <div
          key={index}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{
            width: `${size}px`,
            height: `${size}px`,
            border: '1px solid rgba(0, 0, 0, 0.04)',
            boxSizing: 'border-box',
          }}
        />
      ))}
    </div>
  );
}
