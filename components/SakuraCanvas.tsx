import React, { useRef, useEffect } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  sway: number;
  swaySpeed: number;
}

const SakuraCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let petals: Petal[] = [];
    const petalCount = 80;

    const createPetal = (randomY = false): Petal => {
      const colors = ['#ffb7b2', '#ffdac1'];
      return {
        x: Math.random() * canvas.width,
        y: randomY ? Math.random() * canvas.height : -20,
        size: Math.random() * 4 + 4, // Random size between 4 and 8
        speedX: 0,
        speedY: Math.random() * 0.8 + 0.4, // Fall speed
        opacity: Math.random() * 0.4 + 0.4, // 0.4 to 0.8
        color: colors[Math.floor(Math.random() * colors.length)],
        sway: Math.random() * Math.PI * 2, // Initial sway angle
        swaySpeed: Math.random() * 0.02 + 0.005
      };
    };

    const initPetals = () => {
      petals = [];
      for (let i = 0; i < petalCount; i++) {
        petals.push(createPetal(true));
      }
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (petals.length === 0) {
        initPetals();
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      petals.forEach((petal, index) => {
        // Update physics
        petal.y += petal.speedY;
        petal.sway += petal.swaySpeed;
        petal.x += Math.sin(petal.sway) * 0.8; // Sway motion

        // Wrap around
        if (petal.y > canvas.height) {
          petals[index] = createPetal();
        }
        if (petal.x > canvas.width + 20) {
            petal.x = -20;
        } else if (petal.x < -20) {
            petal.x = canvas.width + 20;
        }

        // Draw petal
        ctx.globalAlpha = petal.opacity;
        ctx.fillStyle = petal.color;
        ctx.beginPath();
        // Draw a simple oval shape for petal
        ctx.ellipse(petal.x, petal.y, petal.size, petal.size * 0.6, Math.sin(petal.sway), 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[1] pointer-events-none"
    />
  );
};

export default SakuraCanvas;
