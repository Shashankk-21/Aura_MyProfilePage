import React, { useEffect, useRef } from 'react';

const SpiderBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    // Configuration
    const hexSize = 40;
    const particleCount = 60;
    const connectionDistance = 150;
    const colors = ['#00FFFF', '#FF00FF', '#FFFFFF']; // Cyan, Magenta, White

    // Resize handler
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // Particle Class
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      life: number;
      maxLife: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
        this.size = Math.random() * 2 + 1;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.life = 0;
        this.maxLife = Math.random() * 200 + 100;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Glitch movement occasionally
        if (Math.random() < 0.02) {
          this.x += (Math.random() - 0.5) * 20;
          this.y += (Math.random() - 0.5) * 20;
        }

        this.life++;
        if (this.life > this.maxLife) {
            this.reset();
        }
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.life = 0;
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;

        // Glitch effect on particles
        if (Math.random() < 0.05) {
             ctx.shadowBlur = 10;
             ctx.shadowColor = this.color;
        } else {
             ctx.shadowBlur = 0;
        }

        ctx.fill();
      }
    }

    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Draw Hex Grid
    const drawHexGrid = () => {
      if (!ctx) return;
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
      ctx.lineWidth = 1;

      const r = hexSize;
      const h = r * Math.sin(Math.PI / 3);
      const dx = 1.5 * r;
      const dy = 2 * h;

      const time = Date.now() * 0.0005;
      const offsetX = (Math.sin(time) * 20) % dx;
      const offsetY = (Math.cos(time) * 20) % dy;

      for (let x = -hexSize * 2; x < width + hexSize * 2; x += dx) {
        for (let y = -hexSize * 2; y < height + hexSize * 2; y += dy) {
          // Odd columns are shifted down by h
          const colIndex = Math.round(x / dx);
          const shiftY = (colIndex % 2 === 0) ? 0 : h;

          const centerX = x + offsetX;
          const centerY = y + shiftY + offsetY;

          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i;
            const hx = centerX + r * Math.cos(angle);
            const hy = centerY + r * Math.sin(angle);
            if (i === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
          ctx.stroke();
        }
      }
    };

    // Animation Loop
    const animate = () => {
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      drawHexGrid();

      // Update and draw particles
      particles.forEach((p, index) => {
        p.update();
        p.draw();

        // Draw connections
        for (let j = index + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < connectionDistance) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                const alpha = 1 - dist / connectionDistance;

                // Color based on particle colors - glitchy mix
                const grad = ctx.createLinearGradient(p.x, p.y, p2.x, p2.y);
                grad.addColorStop(0, p.color);
                grad.addColorStop(1, p2.color);

                ctx.strokeStyle = grad;
                ctx.lineWidth = 0.5;
                ctx.globalAlpha = alpha * 0.5;
                ctx.stroke();
                ctx.globalAlpha = 1;
            }
        }
      });

      // Chromatic Aberration / Scanline effect
      // Occasionally draw a random colored horizontal line
      if (Math.random() < 0.1) {
          const y = Math.random() * height;
          ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0, 255, 255, 0.1)' : 'rgba(255, 0, 255, 0.1)';
          ctx.fillRect(0, y, width, Math.random() * 5 + 1);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#050505]">
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />
      {/* Overlay Gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_100%)] opacity-60" />
    </div>
  );
};

export default SpiderBackground;