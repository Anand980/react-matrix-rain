import React, { useEffect, useRef } from 'react';
import './Maintenance.css';

const MaintenancePage = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const fontSize = 10;
    const letters = 'LeetCode LeetCode LeetCode LeetCode'.split('');
    const color = '#FFA116'; // Exact LeetCode orange

    const setCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;

      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';

      ctx.scale(dpr, dpr);
    };

    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    const columns = Math.floor(window.innerWidth / fontSize);
    const drops = Array(columns).fill(1);

    ctx.font = `${fontSize}px monospace`;

    const draw = () => {
      // Trail fade (exact feel)
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = color;

      for (let i = 0; i < drops.length; i++) {
        const text = letters[Math.floor(Math.random() * letters.length)];

        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        drops[i]++;

        if (drops[i] * fontSize > window.innerHeight && Math.random() > 0.95) {
          drops[i] = 0;
        }
      }
    };

    const interval = setInterval(draw, 30);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', setCanvasSize);
    };
  }, []);

  return (
    <div className="maintenance-container">
      <canvas ref={canvasRef} className="matrix-canvas" />
      <div className="content">
        <span> Welcome to Matrix </span>
      </div>
    </div>
  );
};

export default MaintenancePage;
