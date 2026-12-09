import React, { useEffect, useRef } from 'react';
import { ParticleBurstEvent } from '../types/game';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  rotation: number;
  vRot: number;
  shape: 'circle' | 'rect' | 'star';
  gravity: number;
}

interface ParticleCanvasProps {
  burst: ParticleBurstEvent | null;
  celebrating: boolean;
}

const CONFETTI_COLORS = ['#F97316', '#FACC15', '#3B82F6', '#EC4899', '#22C55E', '#A855F7', '#38BDF8'];
const SPARKLE_COLORS = ['#FACC15', '#FDE047', '#FB923C', '#FFFFFF', '#38BDF8'];
const BUBBLE_COLORS = ['#F472B6', '#C084FC', '#FDE047', '#FB7185', '#FFFFFF'];

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({ burst, celebrating }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const celebratingRef = useRef(celebrating);
  const confettiSpawnTimerRef = useRef(0);

  useEffect(() => {
    celebratingRef.current = celebrating;
    if (celebrating && canvasRef.current) {
      const w = canvasRef.current.width;
      const h = canvasRef.current.height;
      // Initial joyful confetti blast from both top corners
      for (let i = 0; i < 70; i++) {
        const fromLeft = i % 2 === 0;
        particlesRef.current.push({
          x: fromLeft ? w * 0.15 : w * 0.85,
          y: h * 0.35,
          vx: (fromLeft ? 1 : -1) * (120 + Math.random() * 280) + (Math.random() - 0.5) * 120,
          vy: -180 - Math.random() * 280,
          size: 7 + Math.random() * 7,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          alpha: 1,
          life: 0,
          maxLife: 2.2 + Math.random() * 1.4,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 9,
          shape: i % 3 === 0 ? 'star' : 'rect',
          gravity: 340,
        });
      }
    }
  }, [celebrating]);

  useEffect(() => {
    if (!burst || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const cx = burst.x <= 1 ? burst.x * canvas.width : burst.x;
    const cy = burst.y <= 1 ? burst.y * canvas.height : burst.y;

    const count = burst.type === 'confetti' ? 50 : burst.type === 'bubbles' ? 16 : 22;
    const palette =
      burst.type === 'confetti'
        ? CONFETTI_COLORS
        : burst.type === 'bubbles'
        ? BUBBLE_COLORS
        : SPARKLE_COLORS;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed =
        burst.type === 'bubbles'
          ? 45 + Math.random() * 90
          : burst.type === 'confetti'
          ? 120 + Math.random() * 240
          : 70 + Math.random() * 140;

      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (burst.type === 'bubbles' ? 60 : 40),
        size: burst.type === 'bubbles' ? 5 + Math.random() * 7 : 5 + Math.random() * 6,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 1,
        life: 0,
        maxLife: burst.type === 'confetti' ? 1.8 + Math.random() * 0.8 : 0.75 + Math.random() * 0.45,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 8,
        shape:
          burst.type === 'bubbles'
            ? 'circle'
            : burst.type === 'confetti'
            ? 'rect'
            : 'star',
        gravity: burst.type === 'bubbles' ? -30 : burst.type === 'confetti' ? 320 : 120,
      });
    }
  }, [burst]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastTime = performance.now();

    const drawStar = (c: CanvasRenderingContext2D, r: number) => {
      c.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        c.lineTo(Math.cos(a + Math.PI / 4) * (r * 0.35), Math.sin(a + Math.PI / 4) * (r * 0.35));
      }
      c.closePath();
      c.fill();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (celebratingRef.current) {
        confettiSpawnTimerRef.current += dt;
        if (confettiSpawnTimerRef.current > 0.14) {
          confettiSpawnTimerRef.current = 0;
          particlesRef.current.push({
            x: Math.random() * canvas.width,
            y: -12,
            vx: (Math.random() - 0.5) * 80,
            vy: 90 + Math.random() * 110,
            size: 6 + Math.random() * 6,
            color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
            alpha: 1,
            life: 0,
            maxLife: 3.5,
            rotation: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 6,
            shape: Math.random() > 0.3 ? 'rect' : 'star',
            gravity: 65,
          });
        }
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          list.splice(i, 1);
          continue;
        }
        p.vy += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rotation += p.vRot * dt;
        const t = p.life / p.maxLife;
        p.alpha = t > 0.7 ? 1 - (t - 0.7) / 0.3 : 1;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.6, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'rect') {
          ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
        } else {
          drawStar(ctx, p.size);
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      aria-hidden="true"
    />
  );
};
