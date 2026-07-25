import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  swayAmplitude: number;
  swayFrequency: number;
  type: 'petal' | 'heart' | 'sparkle' | 'firework';
  color: string;
  vx?: number;
  vy?: number;
  life?: number;
  maxLife?: number;
}

interface BackgroundCanvasProps {
  fireworksActive?: boolean;
  onPopHeart?: (x: number, y: number) => void;
}

export const BackgroundCanvas: React.FC<BackgroundCanvasProps> = ({
  fireworksActive = false,
  onPopHeart,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const particles: Particle[] = [];
    const colors = ['#f43f5e', '#fb7185', '#e11d48', '#fda4af', '#fff1f2', '#fef08a'];

    // Spawn initial falling rose petals
    const petalCount = Math.min(35, Math.floor(width / 30));
    for (let i = 0; i < petalCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 12 + 8,
        speedY: Math.random() * 0.8 + 0.4,
        speedX: Math.random() * 0.5 - 0.25,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        opacity: Math.random() * 0.6 + 0.3,
        swayAmplitude: Math.random() * 2 + 1,
        swayFrequency: Math.random() * 0.02 + 0.01,
        type: 'petal',
        color: colors[Math.floor(Math.random() * 3)],
      });
    }

    // Spawn initial floating hearts
    const heartCount = Math.min(20, Math.floor(width / 45));
    for (let i = 0; i < heartCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 16 + 10,
        speedY: -(Math.random() * 0.7 + 0.3),
        speedX: (Math.random() - 0.5) * 0.4,
        rotation: (Math.random() - 0.5) * 0.3,
        rotationSpeed: (Math.random() - 0.5) * 0.01,
        opacity: Math.random() * 0.5 + 0.4,
        swayAmplitude: Math.random() * 1.5 + 0.5,
        swayFrequency: Math.random() * 0.03 + 0.01,
        type: 'heart',
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let fireworkCooldown = 0;

    const drawPetal = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      opacity: number,
      color: string
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-size / 2, -size / 2, -size, size / 3, 0, size);
      ctx.bezierCurveTo(size, size / 3, size / 2, -size / 2, 0, 0);

      const grad = ctx.createRadialGradient(0, size / 2, 2, 0, size / 2, size);
      grad.addColorStop(0, color);
      grad.addColorStop(1, '#881337');

      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    };

    const drawHeart = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      opacity: number,
      color: string
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;

      ctx.beginPath();
      const topCurveHeight = size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
      ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, size, 0, size);
      ctx.bezierCurveTo(0, size, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
      ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);

      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.restore();
    };

    const drawFireworkParticle = (ctx: CanvasRenderingContext2D, p: Particle) => {
      if (!p.life || !p.maxLife) return;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 6;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const createHeartFirework = (centerX: number, centerY: number) => {
      const count = 40;
      for (let i = 0; i < count; i++) {
        const t = (i / count) * Math.PI * 2;
        // Heart shape parametric equation: x = 16 sin^3(t), y = 13 cos(t) - 5 cos(2t) - 2 cos(3t) - cos(4t)
        const heartX = 16 * Math.pow(Math.sin(t), 3);
        const heartY = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

        const speed = Math.random() * 0.3 + 0.8;
        particles.push({
          x: centerX,
          y: centerY,
          size: Math.random() * 4 + 2,
          speedY: 0,
          speedX: 0,
          vx: heartX * 0.25 * speed,
          vy: heartY * 0.25 * speed,
          rotation: 0,
          rotationSpeed: 0,
          opacity: 1,
          swayAmplitude: 0,
          swayFrequency: 0,
          type: 'firework',
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 60,
          maxLife: 60,
        });
      }
    };

    let tick = 0;

    const render = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      // Trigger automatic fireworks if active on Page 5
      if (fireworksActive) {
        fireworkCooldown--;
        if (fireworkCooldown <= 0) {
          const fx = Math.random() * (width * 0.8) + width * 0.1;
          const fy = Math.random() * (height * 0.5) + height * 0.1;
          createHeartFirework(fx, fy);
          fireworkCooldown = Math.floor(Math.random() * 25) + 15;
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        if (p.type === 'petal') {
          p.y += p.speedY;
          p.x += Math.sin(tick * p.swayFrequency) * p.swayAmplitude + p.speedX;
          p.rotation += p.rotationSpeed;

          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }

          drawPetal(ctx, p.x, p.y, p.size, p.rotation, p.opacity, p.color);
        } else if (p.type === 'heart') {
          p.y += p.speedY;
          p.x += Math.sin(tick * p.swayFrequency) * p.swayAmplitude + p.speedX;
          p.rotation += p.rotationSpeed;

          if (p.y < -30) {
            p.y = height + 20;
            p.x = Math.random() * width;
          }

          drawHeart(ctx, p.x, p.y, p.size, p.rotation, p.opacity, p.color);
        } else if (p.type === 'firework') {
          p.x += p.vx || 0;
          p.y += p.vy || 0;
          if (p.vy !== undefined) p.vy += 0.05; // gravity
          if (p.life !== undefined) p.life -= 1;

          drawFireworkParticle(ctx, p);

          if (p.life && p.life <= 0) {
            particles.splice(i, 1);
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Click canvas to trigger mini explosion & count heart!
    const handleCanvasClick = (e: MouseEvent) => {
      createHeartFirework(e.clientX, e.clientY);
      if (onPopHeart) {
        onPopHeart(e.clientX, e.clientY);
      }
    };

    canvas.addEventListener('click', handleCanvasClick);

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('click', handleCanvasClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, [fireworksActive, onPopHeart]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-auto z-0 cursor-pointer"
      title="Clique na tela para soltar corações! ❤️"
    />
  );
};
