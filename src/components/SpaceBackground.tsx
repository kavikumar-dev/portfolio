import { useEffect, useRef } from 'react';

interface SpaceBackgroundProps {
  isDark: boolean;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  driftSpeed: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  life: number;
  maxLife: number;
}

const DARK_STAR_COLORS = [
  '255, 255, 255',
  '226, 232, 240',
  '165, 243, 252', // subtle cyan
  '199, 210, 254', // subtle indigo
];

const LIGHT_STAR_COLORS = [
  '82, 82, 91',
  '6, 182, 212',
  '99, 102, 241',
];

export function SpaceBackground({ isDark }: SpaceBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];

    const getRandomDelay = () => {
      const roll = Math.random();
      if (roll < 0.25) return 900 + Math.random() * 1400; // occasional quick follow-up
      if (roll < 0.75) return 2400 + Math.random() * 3800; // medium gap
      return 6500 + Math.random() * 5000; // longer quiet pause
    };

    let nextShootTime = performance.now() + getRandomDelay();

    const palette = isDark ? DARK_STAR_COLORS : LIGHT_STAR_COLORS;

    const createStars = () => {
      const count = Math.min(180, Math.floor((width * height) / 9000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.45 + 0.35,
        baseAlpha: isDark ? Math.random() * 0.65 + 0.25 : Math.random() * 0.22 + 0.08,
        twinkleSpeed: Math.random() * 0.0022 + 0.0008,
        twinkleOffset: Math.random() * Math.PI * 2,
        driftSpeed: Math.random() * 0.06 + 0.015,
        color: palette[Math.floor(Math.random() * palette.length)],
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    };

    const spawnShootingStar = () => {
      // Pick a random edge to enter from and aim across the viewport
      const edge = Math.floor(Math.random() * 4);
      let x = 0;
      let y = 0;
      let angle = 0;

      if (edge === 0) {
        // From top edge heading downward (left or right)
        x = Math.random() * width;
        y = -20;
        angle = Math.PI * (0.2 + Math.random() * 0.6);
      } else if (edge === 1) {
        // From right edge heading leftward
        x = width + 20;
        y = Math.random() * height;
        angle = Math.PI * (0.7 + Math.random() * 0.6);
      } else if (edge === 2) {
        // From bottom edge heading upward
        x = Math.random() * width;
        y = height + 20;
        angle = -Math.PI * (0.2 + Math.random() * 0.6);
      } else {
        // From left edge heading rightward
        x = -20;
        y = Math.random() * height;
        angle = (Math.random() * 0.6 - 0.3) * Math.PI;
      }

      shootingStars.push({
        x,
        y,
        length: Math.random() * 120 + 70,
        speed: Math.random() * 10 + 6.5,
        angle,
        opacity: isDark ? 0.78 : 0.32,
        life: 0,
        maxLife: 45 + Math.random() * 35,
      });
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Twinkling drifting stars
      for (const star of stars) {
        star.y -= star.driftSpeed;
        if (star.y < -2) {
          star.y = height + 2;
          star.x = Math.random() * width;
        }

        const twinkle =
          Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.38 + 0.62;
        const alpha = star.baseAlpha * twinkle;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.color}, ${alpha.toFixed(3)})`;
        ctx.fill();

        // Faint glow halo for slightly larger stars
        if (isDark && star.radius > 1.35) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${star.color}, ${(alpha * 0.14).toFixed(3)})`;
          ctx.fill();
        }
      }

      // Occasional shooting stars with randomized intervals
      if (time >= nextShootTime) {
        spawnShootingStar();
        nextShootTime = time + getRandomDelay();
      }

      shootingStars = shootingStars.filter((s) => s.life < s.maxLife);
      for (const s of shootingStars) {
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.life += 1;

        const progress = s.life / s.maxLife;
        const fade = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;
        const alpha = Math.max(0, s.opacity * fade);

        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;

        const gradient = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        const rgb = isDark ? '165, 243, 252' : '6, 182, 212';
        gradient.addColorStop(0, `rgba(${rgb}, ${alpha.toFixed(3)})`);
        gradient.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [isDark]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle deep-space nebula wisps */}
      <div className="absolute -top-40 left-1/4 h-[34rem] w-[34rem] rounded-full bg-cyan-500/[0.045] blur-3xl dark:bg-cyan-500/[0.07]" />
      <div className="absolute top-1/3 -right-32 h-[32rem] w-[32rem] rounded-full bg-indigo-500/[0.045] blur-3xl dark:bg-indigo-500/[0.08]" />
      <div className="absolute -bottom-40 left-1/3 h-[30rem] w-[30rem] rounded-full bg-emerald-500/[0.035] blur-3xl dark:bg-emerald-500/[0.055]" />
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
