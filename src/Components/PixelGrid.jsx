import React from 'react';

const COLORS = ['#196127', '#239a3b', '#7bc96f', '#54aeff', '#d97706', '#8250df'];

export default function PixelGrid({ size = 8, height = '250px' }) {
  // Increased to 8000 so smaller 8px cells still fill wide screens
  const squares = Array.from({ length: 8000 });

  const handleMouseEnter = (e) => {
    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    
    // Pop in immediately
    e.target.style.transition = 'transform 0.12s cubic-bezier(0.34, 1.56, 0.64, 1)';
    e.target.style.backgroundColor = randomColor;
    e.target.style.transform = 'scale(1.15)';
    e.target.style.opacity = '1';
  };

  const handleMouseLeave = (e) => {
    // Shrink into center and fade out
    e.target.style.transition = 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.6s ease';
    e.target.style.transform = 'scale(0)';
    e.target.style.opacity = '0';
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
        // Keeps the grid lines visible even when a colored cell shrinks
        backgroundSize: `${size}px ${size}px`,
        backgroundImage: `
          linear-gradient(to right, rgba(0, 0, 0, 0.04) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(0, 0, 0, 0.04) 1px, transparent 1px)
        `,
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
          }}
        />
      ))}
    </div>
  );
}
