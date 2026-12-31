import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

const SECTION_MESSAGES: Record<string, string> = {
  top: 'Hi! 👋',
  skills: 'Skills! ⚡',
  projects: 'Projects! 🚀',
  journey: 'Education! 🎓',
  contact: "Let's talk! ✉️",
};

const CLICK_LINES = [
  'Wheee! 🌌',
  'Zero-G! 🚀',
  'To the moon! 🌙',
  'Boing! ✨',
  'Beep boop! 🤖',
];

interface Sparkle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
}

const SPARKLE_COLORS = ['#22d3ee', '#34d399', '#818cf8', '#fef08a', '#ffffff'];

export function SpaceAstronaut() {
  const [message, setMessage] = useState<string | null>('Hi! 👋');
  const [thrusters, setThrusters] = useState({ left: false, right: false, feet: false });
  const [spinCount, setSpinCount] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });

  const activeSectionRef = useRef<string>('top');
  const hideTimerRef = useRef<number | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const manualBoostRef = useRef<number>(0);
  const prevSmoothRef = useRef({ x: 0, y: 0 });
  const prevCursorXRef = useRef<number>(0);
  const sideRef = useRef<'left' | 'right'>('right');
  const lastThrusterStateRef = useRef({ left: false, right: false, feet: false });
  const sparkleIdRef = useRef(0);

  // Drag & fling zero-G physics state
  const draggingRef = useRef(false);
  const flingModeRef = useRef(false);
  const flingVelRef = useRef({ vx: 0, vy: 0 });
  const flingEndRef = useRef(0);
  const dragLastRef = useRef({ x: 0, y: 0, t: 0 });

  // Target position near cursor (offset so he never blocks clicks)
  const targetX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth - 110 : 800);
  const targetY = useMotionValue(120);

  const smoothX = useSpring(targetX, { stiffness: 32, damping: 14, mass: 0.9 });
  const smoothY = useSpring(targetY, { stiffness: 32, damping: 14, mass: 0.9 });

  const tilt = useTransform(
    [targetX, smoothX],
    ([tx, sx]: number[]) => Math.max(-24, Math.min(24, (tx - sx) * 0.14)),
  );

  const showBubble = (text: string, duration = 2200) => {
    setMessage(text);
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => setMessage(null), duration);
  };

  const spawnSparkles = (count = 8) => {
    const newSparkles: Sparkle[] = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 24 + Math.random() * 34;
      sparkleIdRef.current += 1;
      return {
        id: sparkleIdRef.current,
        x: 32,
        y: 36,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist,
        color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
      };
    });
    setSparkles((prev) => [...prev.slice(-14), ...newSparkles]);
    window.setTimeout(() => {
      const ids = new Set(newSparkles.map((s) => s.id));
      setSparkles((prev) => prev.filter((s) => !ids.has(s.id)));
    }, 650);
  };

  // Real-time velocity-based thruster physics + zero-G fling bounce
  useAnimationFrame(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (flingModeRef.current && !draggingRef.current) {
      let nx = targetX.get() + flingVelRef.current.vx;
      let ny = targetY.get() + flingVelRef.current.vy;

      // Bounce off viewport edges in zero-G
      if (nx < 16 || nx > vw - 80) {
        flingVelRef.current.vx *= -0.82;
        nx = Math.max(16, Math.min(vw - 80, nx));
        setSpinCount((c) => c + 1);
        showBubble('Boing! 💥', 1100);
        spawnSparkles(5);
      }
      if (ny < 64 || ny > vh - 90) {
        flingVelRef.current.vy *= -0.82;
        ny = Math.max(64, Math.min(vh - 90, ny));
        setSpinCount((c) => c + 1);
        showBubble('Boing! 💥', 1100);
        spawnSparkles(5);
      }

      // Gentle space drag
      flingVelRef.current.vx *= 0.985;
      flingVelRef.current.vy *= 0.985;

      targetX.set(nx);
      targetY.set(ny);

      const speed = Math.hypot(flingVelRef.current.vx, flingVelRef.current.vy);
      if (speed < 0.8 || performance.now() > flingEndRef.current) {
        flingModeRef.current = false;
      }
    }

    const cx = smoothX.get();
    const cy = smoothY.get();
    const vx = cx - prevSmoothRef.current.x;
    const vy = cy - prevSmoothRef.current.y;
    prevSmoothRef.current = { x: cx, y: cy };

    const manualActive = performance.now() < manualBoostRef.current;

    // Opposite-side thruster fires to push him in direction of travel
    const nextLeft = vx > 0.65; // moving right -> left thruster pushes right
    const nextRight = vx < -0.65; // moving left -> right thruster pushes left
    const nextFeet = vy < -0.65 || manualActive; // moving up -> both feet boost downward

    const prev = lastThrusterStateRef.current;
    if (
      prev.left !== nextLeft ||
      prev.right !== nextRight ||
      prev.feet !== nextFeet
    ) {
      lastThrusterStateRef.current = {
        left: nextLeft,
        right: nextRight,
        feet: nextFeet,
      };
      setThrusters(lastThrusterStateRef.current);
    }
  });

  useEffect(() => {
    hideTimerRef.current = window.setTimeout(() => setMessage(null), 2600);

    // Periodic cute visor eye blink
    const blinkInterval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 160);
    }, 3800);

    const resetIdleTimer = () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(() => {
        showBubble(Math.random() > 0.5 ? 'Zzz... 💤' : 'Drag & toss me! 🛸', 3000);
      }, 6500);
    };
    resetIdleTimer();

    const handleMouseMove = (e: MouseEvent) => {
      resetIdleTimer();

      if (draggingRef.current) {
        const now = performance.now();
        const dt = Math.max(8, now - dragLastRef.current.t);
        const vx = ((e.clientX - dragLastRef.current.x) / dt) * 16;
        const vy = ((e.clientY - dragLastRef.current.y) / dt) * 16;
        flingVelRef.current = {
          vx: Math.max(-22, Math.min(22, vx)),
          vy: Math.max(-22, Math.min(22, vy)),
        };
        dragLastRef.current = { x: e.clientX, y: e.clientY, t: now };
        targetX.set(e.clientX - 32);
        targetY.set(e.clientY - 36);
        return;
      }

      if (flingModeRef.current) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Switch side naturally based on cursor travel direction (trailing behind cursor)
      const dxCursor = e.clientX - prevCursorXRef.current;
      if (Math.abs(dxCursor) > 6) {
        sideRef.current = dxCursor > 0 ? 'left' : 'right';
        prevCursorXRef.current = e.clientX;
      }

      // Flip if too close to either viewport edge
      if (e.clientX < 185) sideRef.current = 'right';
      if (e.clientX > vw - 195) sideRef.current = 'left';

      const offsetX = sideRef.current === 'left' ? -160 : 98;
      const offsetY = e.clientY < 160 ? 80 : -100;
      const clampedX = Math.max(24, Math.min(vw - 88, e.clientX + offsetX));
      const clampedY = Math.max(76, Math.min(vh - 96, e.clientY + offsetY));

      targetX.set(clampedX);
      targetY.set(clampedY);

      // Visor eyes look toward the cursor
      const dx = e.clientX - smoothX.get() - 32;
      const dy = e.clientY - smoothY.get() - 32;
      const mag = Math.hypot(dx, dy) || 1;
      setEyeOffset({
        x: Math.max(-3.2, Math.min(3.2, (dx / mag) * 3.2)),
        y: Math.max(-2.2, Math.min(2.2, (dy / mag) * 2.2)),
      });
    };

    const handleMouseUp = () => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      setIsDragging(false);

      const speed = Math.hypot(flingVelRef.current.vx, flingVelRef.current.vy);
      if (speed > 2.2) {
        flingModeRef.current = true;
        flingEndRef.current = performance.now() + 2600;
        manualBoostRef.current = performance.now() + 600;
        showBubble('Weeeee! 🛸', 1600);
        spawnSparkles(10);
      }
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-astronaut="true"]')) return;
      manualBoostRef.current = performance.now() + 360;

      if (target?.closest('a, button')) {
        showBubble('Nice! ✨', 1400);
      }
    };

    const handleScroll = () => {
      resetIdleTimer();
      const ids = ['contact', 'journey', 'projects', 'skills', 'top'];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.42) {
          if (activeSectionRef.current !== id) {
            activeSectionRef.current = id;
            showBubble(SECTION_MESSAGES[id], 1800);
          }
          break;
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('click', handleClick);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('scroll', handleScroll);
      window.clearInterval(blinkInterval);
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    };
  }, [smoothX, smoothY, targetX, targetY]);

  const handleAstronautMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    draggingRef.current = true;
    flingModeRef.current = false;
    setIsDragging(true);
    dragLastRef.current = { x: e.clientX, y: e.clientY, t: performance.now() };
    flingVelRef.current = { vx: 0, vy: 0 };
    showBubble('Toss me! 🌌', 1200);
  };

  const handleAstronautClick = () => {
    setSpinCount((c) => c + 1);
    manualBoostRef.current = performance.now() + 700;
    spawnSparkles(10);
    showBubble(CLICK_LINES[spinCount % CLICK_LINES.length], 1800);
  };

  const handleAstronautDoubleClick = () => {
    // Random zero-G hyper-boost launch across the screen!
    const angle = Math.random() * Math.PI * 2;
    flingVelRef.current = {
      vx: Math.cos(angle) * 16,
      vy: Math.sin(angle) * 16,
    };
    flingModeRef.current = true;
    flingEndRef.current = performance.now() + 2800;
    manualBoostRef.current = performance.now() + 900;
    setSpinCount((c) => c + 2);
    spawnSparkles(14);
    showBubble('Hyper boost! 🚀', 1800);
  };

  return (
    <motion.div
      style={{ x: smoothX, y: smoothY, rotate: tilt }}
      className="pointer-events-none fixed top-0 left-0 z-30 hidden select-none md:block"
      aria-hidden="false"
    >
      <div className="relative flex flex-col items-center">
        {/* Status speech bubble */}
        <AnimatePresence>
          {message && (
            <motion.div
              key={message}
              initial={{ opacity: 0, y: 6, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.85 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-full border border-cyan-500/40 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-medium text-cyan-700 shadow-lg backdrop-blur-md dark:bg-zinc-900/90 dark:text-cyan-300"
            >
              {message}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sparkle burst particles */}
        {sparkles.map((s) => (
          <motion.span
            key={s.id}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{ x: s.dx, y: s.dy, scale: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ backgroundColor: s.color }}
            className="pointer-events-none absolute top-1/2 left-1/2 h-1.5 w-1.5 rounded-full"
          />
        ))}

        {/* Clickable / Draggable / Double-clickable floating astronaut */}
        <motion.button
          type="button"
          data-astronaut="true"
          onMouseDown={handleAstronautMouseDown}
          onClick={handleAstronautClick}
          onDoubleClick={handleAstronautDoubleClick}
          title="Click to flip • Double-click to boost • Drag to toss!"
          aria-label="Interactive floating astronaut"
          animate={{
            y: isDragging ? 0 : [0, -6, 0],
            rotate: spinCount * 360,
          }}
          transition={{
            y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 0.75, ease: 'easeInOut' },
          }}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.94 }}
          className={`pointer-events-auto relative focus:outline-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* Soft cosmic glow behind astronaut */}
          <div className="pointer-events-none absolute inset-1 rounded-full bg-cyan-400/15 blur-md" />

          <svg
            width="64"
            height="78"
            viewBox="0 0 64 78"
            fill="none"
            className="relative drop-shadow-[0_6px_14px_rgba(14,116,144,0.34)] dark:drop-shadow-[0_6px_14px_rgba(6,182,212,0.28)]"
          >
            {/* Left-side thruster flame (fires when moving RIGHT) */}
            {thrusters.left && (
              <g>
                <ellipse cx="4.5" cy="36" rx="7.5" ry="3.2" fill="rgba(6,182,212,0.88)" />
                <ellipse cx="6.2" cy="36" rx="4.2" ry="1.6" fill="rgba(255,255,255,0.95)" />
              </g>
            )}

            {/* Right-side thruster flame (fires when moving LEFT) */}
            {thrusters.right && (
              <g>
                <ellipse cx="59.5" cy="36" rx="7.5" ry="3.2" fill="rgba(6,182,212,0.88)" />
                <ellipse cx="57.8" cy="36" rx="4.2" ry="1.6" fill="rgba(255,255,255,0.95)" />
              </g>
            )}

            {/* Both feet boot thrusters (fire when moving UP) */}
            {thrusters.feet && (
              <g>
                <ellipse cx="24" cy="70" rx="3.2" ry="7.2" fill="rgba(6,182,212,0.9)" />
                <ellipse cx="24" cy="68.5" rx="1.6" ry="4.2" fill="rgba(255,255,255,0.95)" />
                <ellipse cx="40" cy="70" rx="3.2" ry="7.2" fill="rgba(6,182,212,0.9)" />
                <ellipse cx="40" cy="68.5" rx="1.6" ry="4.2" fill="rgba(255,255,255,0.95)" />
              </g>
            )}

            {/* Jetpack (left & right pods) */}
            <rect
              x="9"
              y="26"
              width="12"
              height="20"
              rx="4"
              fill="#3f3f46"
              stroke="#71717a"
              strokeWidth="1.5"
            />
            <rect x="11.5" y="30" width="7" height="3" rx="1.5" fill="#06b6d4" />
            <rect
              x="43"
              y="28"
              width="11"
              height="16"
              rx="4"
              fill="#3f3f46"
              stroke="#71717a"
              strokeWidth="1.5"
            />
            <rect x="45.5" y="32" width="6" height="2.6" rx="1.3" fill="#06b6d4" />

            {/* Antenna */}
            <line x1="36" y1="8" x2="36" y2="2.5" stroke="#a1a1aa" strokeWidth="1.6" />
            <circle
              cx="36"
              cy="2.5"
              r="2.2"
              fill={thrusters.left || thrusters.right || thrusters.feet ? '#34d399' : '#22d3ee'}
            />

            {/* Legs */}
            <rect
              x="22"
              y="48"
              width="8"
              height="15"
              rx="4"
              transform="rotate(8 26 52)"
              fill="#f4f4f5"
              stroke="#d4d4d8"
              strokeWidth="1.2"
            />
            <rect
              x="34"
              y="48"
              width="8"
              height="15"
              rx="4"
              transform="rotate(-8 38 52)"
              fill="#f4f4f5"
              stroke="#d4d4d8"
              strokeWidth="1.2"
            />
            {/* Boots */}
            <rect x="19.5" y="59" width="10" height="5" rx="2.5" fill="#3f3f46" />
            <rect x="34.5" y="59" width="10" height="5" rx="2.5" fill="#3f3f46" />

            {/* Torso / Spacesuit body */}
            <rect
              x="19"
              y="28"
              width="26"
              height="23"
              rx="9"
              fill="#fafafa"
              stroke="#d4d4d8"
              strokeWidth="1.4"
            />
            {/* Chest control panel */}
            <rect
              x="25.5"
              y="34"
              width="13"
              height="8.5"
              rx="2.5"
              fill="#18181b"
              stroke="#52525b"
              strokeWidth="1"
            />
            <circle cx="29" cy="38.2" r="1.4" fill="#22d3ee" />
            <circle cx="33" cy="38.2" r="1.4" fill="#34d399" />
            <rect x="35.6" y="36.8" width="1.8" height="2.8" rx="0.8" fill="#818cf8" />

            {/* Left arm */}
            <rect
              x="12"
              y="31"
              width="8"
              height="15"
              rx="4"
              transform="rotate(24 16 33)"
              fill="#f4f4f5"
              stroke="#d4d4d8"
              strokeWidth="1.2"
            />
            {/* Right waving arm */}
            <rect
              x="44"
              y="27"
              width="8"
              height="15"
              rx="4"
              transform="rotate(-38 48 34)"
              fill="#f4f4f5"
              stroke="#d4d4d8"
              strokeWidth="1.2"
            />

            {/* Helmet */}
            <circle
              cx="32"
              cy="19"
              r="12.5"
              fill="#fafafa"
              stroke="#d4d4d8"
              strokeWidth="1.5"
            />
            {/* Dark visor */}
            <rect
              x="22"
              y="12.5"
              width="20"
              height="13"
              rx="6.5"
              fill="#09090b"
              stroke="#22d3ee"
              strokeOpacity="0.6"
              strokeWidth="1.2"
            />
            {/* Visor glass sheen */}
            <path
              d="M25.5 15.5C27 14 30 13.8 32 14"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* HUD glowing eyes tracking cursor with cute blink */}
            {isBlinking ? (
              <g stroke="#22d3ee" strokeWidth="1.6" strokeLinecap="round">
                <line x1={26.5 + eyeOffset.x} y1={19 + eyeOffset.y} x2={30.5 + eyeOffset.x} y2={19 + eyeOffset.y} />
                <line x1={33.5 + eyeOffset.x} y1={19 + eyeOffset.y} x2={37.5 + eyeOffset.x} y2={19 + eyeOffset.y} />
              </g>
            ) : (
              <g fill="#22d3ee">
                <circle cx={28.5 + eyeOffset.x} cy={19 + eyeOffset.y} r="1.7" />
                <circle cx={35.5 + eyeOffset.x} cy={19 + eyeOffset.y} r="1.7" />
              </g>
            )}
          </svg>
        </motion.button>
      </div>
    </motion.div>
  );
}
