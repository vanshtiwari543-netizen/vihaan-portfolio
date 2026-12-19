import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Gamepad2,
  Megaphone,
  Share2,
  Users,
  ShieldCheck,
  Headphones,
  Code2,
  Film,
  PenTool,
  Database,
  Layers,
  CheckCircle2,
  X,
  Menu,
  Compass,
  Zap,
  Globe,
  Cpu,
  TrendingUp,
  Briefcase,
  MessageSquare,
  SlidersHorizontal,
  Play,
  Activity,
  Terminal,
  Radio
} from 'lucide-react';

/**
 * Global Living Universe Bubbles & Stardust Canvas
 * Creates a continuous, depth-layered cosmic backdrop with translucent floating bubbles,
 * drifting energy particles, and subtle mouse parallax across all three pages.
 */
const UniverseBubblesBackdrop = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animId;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * Math.min(window.devicePixelRatio || 1, 2);
      canvas.height = height * Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(Math.min(window.devicePixelRatio || 1, 2), 0, 0, Math.min(window.devicePixelRatio || 1, 2), 0, 0);
    };
    resize();

    const colors = [
      'rgba(59, 130, 246,',   // electric blue
      'rgba(139, 92, 246,',   // violet
      'rgba(56, 189, 248,',   // cyan
      'rgba(226, 232, 240,'   // silver
    ];

    // Translucent cosmic universe bubbles
    const bubbleCount = width < 768 ? 14 : 26;
    const bubbles = Array.from({ length: bubbleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 18 + Math.random() * 68,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.35,
      depth: 0.2 + Math.random() * 0.8,
      color: colors[i % colors.length],
      alpha: 0.05 + Math.random() * 0.09,
      phase: Math.random() * Math.PI * 2
    }));

    // Fine glowing stardust
    const dustCount = width < 768 ? 45 : 90;
    const dust = Array.from({ length: dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.6 + Math.random() * 1.4,
      vy: -0.05 - Math.random() * 0.18,
      alpha: 0.2 + Math.random() * 0.5,
      twinkle: 0.01 + Math.random() * 0.025,
      phase: Math.random() * Math.PI * 2
    }));

    const onMouseMove = (e) => {
      targetMouseX = (e.clientX / width - 0.5) * 40;
      targetMouseY = (e.clientY / height - 0.5) * 40;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);

    let t = 0;
    const render = () => {
      t += 0.01;
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Draw stardust
      dust.forEach((d) => {
        d.y += d.vy;
        if (d.y < -10) {
          d.y = height + 10;
          d.x = Math.random() * width;
        }
        const twinkleAlpha = d.alpha * (0.55 + 0.45 * Math.sin(t * 2 + d.phase));
        ctx.beginPath();
        ctx.arc(d.x - mouseX * 0.25, d.y - mouseY * 0.25, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${twinkleAlpha.toFixed(3)})`;
        ctx.fill();
      });

      // Draw universe bubbles
      bubbles.forEach((b) => {
        b.x += b.vx + Math.sin(t + b.phase) * 0.15;
        b.y += b.vy;
        if (b.y + b.r < -20) {
          b.y = height + b.r + 20;
          b.x = Math.random() * width;
        }
        if (b.x - b.r > width + 20) b.x = -b.r;
        if (b.x + b.r < -20) b.x = width + b.r;

        const px = b.x - mouseX * b.depth;
        const py = b.y - mouseY * b.depth;

        const grad = ctx.createRadialGradient(px - b.r * 0.3, py - b.r * 0.3, b.r * 0.08, px, py, b.r);
        grad.addColorStop(0, `${b.color} ${(b.alpha * 1.6).toFixed(3)})`);
        grad.addColorStop(0.55, `${b.color} ${(b.alpha * 0.4).toFixed(3)})`);
        grad.addColorStop(1, `${b.color} 0)`);

        ctx.beginPath();
        ctx.arc(px, py, b.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Crisp subtle rim highlight
        ctx.beginPath();
        ctx.arc(px, py, b.r * 0.96, 0, Math.PI * 2);
        ctx.strokeStyle = `${b.color} ${(b.alpha * 1.35).toFixed(3)})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      });

      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
      aria-hidden="true"
    />
  );
};

/**
 * 3D-Moving Mini Game Clip Preview Component
 * Embedded directly below each gaming genre card. Tilts dynamically with mouse hover
 * using CSS 3D perspective and runs a continuous, bespoke animated loop for each genre.
 */
const GameClipPreview3D = ({ genreId, label }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 16, y: px * 18, active: true });
  };

  const handleLeave = () => setTilt({ x: 0, y: 0, active: false });

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative w-full h-32 rounded-2xl overflow-hidden border border-white/10 bg-[#06070A] select-none group cursor-pointer"
      style={{
        perspective: '900px',
        transformStyle: 'preserve-3d'
      }}
    >
      <div
        className="w-full h-full relative transition-transform duration-200 ease-out"
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.04)`
            : undefined,
          animation: tilt.active ? 'none' : 'floatClip3D 6s ease-in-out infinite'
        }}
      >
        {/* Genre-specific live futuristic visual clip */}
        {genreId === 'battle-royale' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.22),#07080C_72%)] flex items-center justify-center">
            <div className="absolute w-28 h-28 rounded-full border border-amber-400/35 animate-ping" style={{ animationDuration: '2.8s' }} />
            <div className="w-20 h-20 rounded-full border border-dashed border-amber-300/60 animate-[spin_9s_linear_infinite] flex items-center justify-center">
              <div className="w-3 h-3 rounded-full border border-amber-300 bg-amber-400/40" />
            </div>
            <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/60 to-transparent animate-[scanY_2.6s_ease-in-out_infinite]" />
          </div>
        )}

        {genreId === 'tactical-fps' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(244,63,94,0.25),#07080C_72%)] flex items-center justify-center">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <span className="absolute w-12 h-[1.5px] bg-rose-400/80 animate-pulse" />
              <span className="absolute h-12 w-[1.5px] bg-rose-400/80 animate-pulse" />
              <span className="w-7 h-7 rounded-full border border-rose-400/70 animate-[spin_4s_linear_infinite]" />
              <span className="w-1.5 h-1.5 rounded-full bg-rose-300 shadow-[0_0_12px_#fb7185]" />
            </div>
            <div className="absolute bottom-2 left-3 right-3 h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-gradient-to-r from-rose-500 to-orange-400 animate-[barSweep_2.2s_ease-in-out_infinite]" />
            </div>
          </div>
        )}

        {genreId === 'open-world' && (
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-[#08090E] to-[#050608] overflow-hidden">
            <div className="absolute bottom-0 inset-x-0 flex items-end justify-around px-2 h-20 opacity-80">
              {[42, 68, 52, 86, 60, 94, 48, 76, 56].map((h, i) => (
                <div
                  key={i}
                  className="w-3 rounded-t-sm bg-gradient-to-t from-emerald-500/40 to-teal-300/20 border-t border-emerald-300/40"
                  style={{
                    height: `${h}%`,
                    animation: `pulseBar ${1.8 + (i % 3) * 0.5}s ease-in-out infinite alternate`
                  }}
                />
              ))}
            </div>
            <div className="absolute inset-x-0 top-5 h-[1px] bg-gradient-to-r from-transparent via-emerald-300/50 to-transparent animate-[driftX_4s_linear_infinite]" />
          </div>
        )}

        {genreId === 'racing' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(56,189,248,0.28),#07080C_72%)] overflow-hidden flex items-center">
            {[15, 34, 52, 70, 86].map((top, i) => (
              <div
                key={i}
                className="absolute h-[2px] rounded-full bg-gradient-to-r from-transparent via-sky-400 to-white"
                style={{
                  top: `${top}%`,
                  width: `${40 + (i % 3) * 20}%`,
                  animation: `speedLine ${0.9 + (i % 3) * 0.3}s linear infinite`
                }}
              />
            ))}
          </div>
        )}

        {genreId === 'sports' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.22),#07080C_75%)] flex items-center justify-center">
            <div className="w-[82%] h-[70%] border border-blue-400/35 rounded-lg relative flex items-center justify-center">
              <div className="w-[1px] h-full bg-blue-400/25" />
              <div className="absolute w-10 h-10 rounded-full border border-blue-400/35" />
              <div className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_#60a5fa] animate-[orbitBall_2.8s_ease-in-out_infinite]" />
            </div>
          </div>
        )}

        {genreId === 'horror' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(185,28,28,0.32),#050507_72%)] flex items-center justify-center">
            <svg viewBox="0 0 200 60" className="w-full h-14 px-3 opacity-90">
              <path
                d="M0 30 L40 30 L52 12 L64 48 L78 6 L92 52 L106 30 L145 30 L158 18 L170 42 L182 30 L200 30"
                fill="none"
                stroke="#f87171"
                strokeWidth="2"
                strokeDasharray="220"
                className="animate-[ekgDraw_2.2s_linear_infinite]"
              />
            </svg>
          </div>
        )}

        {genreId === 'action-adventure' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.28),#07080C_72%)] flex items-center justify-center">
            <div className="w-20 h-20 rounded-2xl border border-violet-400/50 rotate-45 animate-[spin_10s_linear_infinite] flex items-center justify-center">
              <div className="w-11 h-11 rounded-full border border-fuchsia-300/60 animate-[spin_5s_linear_infinite_reverse]" />
            </div>
          </div>
        )}

        {genreId === 'multiplayer' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(148,163,184,0.2),#07080C_72%)] flex items-center justify-center px-5 gap-2">
            {[0.4, 0.85, 0.6, 1, 0.7, 0.5, 0.9, 0.45].map((scale, i) => (
              <div
                key={i}
                className="w-2.5 rounded-full bg-gradient-to-t from-slate-500 to-white/90"
                style={{
                  height: `${Math.round(scale * 56)}px`,
                  animation: `eqBounce ${0.65 + (i % 4) * 0.18}s ease-in-out infinite alternate`
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Overlay badge */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[9px] font-semibold uppercase tracking-[0.2em] text-zinc-200">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
        <span>3D Clip Preview</span>
      </div>
      <div className="pointer-events-none absolute bottom-2 right-2.5 text-[10px] font-mono uppercase tracking-wider text-white/60">
        {label}
      </div>
    </div>
  );
};

/**
 * Interactive Black Hole / Event Horizon Canvas
 * Renders a mesmerizing spinning accretion disk with glowing particles spiraling
 * continuously toward the gravitational core — symbolizing unforgettable collaborations.
 */
const BlackHoleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = 520;
    let animId;

    const resize = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = window.innerWidth < 640 ? 400 : 520;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particleCount = window.innerWidth < 640 ? 120 : 220;
    const particles = Array.from({ length: particleCount }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 75 + Math.random() * 220,
      speed: 0.008 + Math.random() * 0.018,
      size: 1 + Math.random() * 2.2,
      color: Math.random() > 0.45 ? '#60a5fa' : Math.random() > 0.5 ? '#a78bfa' : '#f472b6',
      alpha: 0.35 + Math.random() * 0.65
    }));

    const render = () => {
      ctx.fillStyle = 'rgba(4, 4, 8, 0.22)';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      // Outer gravitational glow rings
      const glow = ctx.createRadialGradient(cx, cy, 48, cx, cy, 240);
      glow.addColorStop(0, 'rgba(0, 0, 0, 1)');
      glow.addColorStop(0.26, 'rgba(139, 92, 246, 0.38)');
      glow.addColorStop(0.5, 'rgba(59, 130, 246, 0.16)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.beginPath();
      ctx.arc(cx, cy, 240, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      // Orbiting accretion particles spiraling smoothly inward
      particles.forEach((p) => {
        p.angle += p.speed * (140 / Math.max(p.radius, 70));
        p.radius -= 0.18 + (180 / Math.max(p.radius, 80)) * 0.08;
        if (p.radius < 62) {
          p.radius = 200 + Math.random() * 90;
          p.angle = Math.random() * Math.PI * 2;
        }
        const x = cx + Math.cos(p.angle) * p.radius * 1.18;
        const y = cy + Math.sin(p.angle) * p.radius * 0.46;

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Photon ring
      ctx.beginPath();
      ctx.ellipse(cx, cy, 74, 30, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(196, 181, 253, 0.75)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Event horizon core
      const core = ctx.createRadialGradient(cx, cy, 10, cx, cy, 62);
      core.addColorStop(0, '#000000');
      core.addColorStop(0.85, '#020205');
      core.addColorStop(1, 'rgba(99, 102, 241, 0.45)');
      ctx.beginPath();
      ctx.arc(cx, cy, 60, 0, Math.PI * 2);
      ctx.fillStyle = core;
      ctx.fill();

      animId = requestAnimationFrame(render);
    };
    render();

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="relative w-full rounded-3xl overflow-hidden border border-violet-500/25 bg-[#030306] shadow-[0_0_80px_rgba(124,58,237,0.18)]">
      <canvas ref={canvasRef} className="block w-full" />
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-violet-300/90">
          Event Horizon
        </span>
        <p className="mt-1 text-lg sm:text-2xl font-semibold tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)]">
          Zero Friction. Infinite Gravity.
        </p>
      </div>
    </div>
  );
};

/**
 * Interactive 3D Floating Universe Cluster Bubbles
 * Renders glass-like orbital bubbles with glowing cores, orbiting micro-balls,
 * and mouse-tilt depth. Clicking any bubble navigates to its corresponding layer in My Works.
 */
const UNIVERSE_CLUSTERS = [
  { id: 'layer-01', label: 'Gaming', sub: 'Clips & Edits', x: 14, y: 34, size: 128, hue: 'rgba(59,130,246,0.34)', ring: 'border-blue-400/40', delay: '0s' },
  { id: 'layer-02', label: 'Collabs', sub: 'Paid & Barter', x: 34, y: 62, size: 136, hue: 'rgba(139,92,246,0.34)', ring: 'border-violet-400/40', delay: '-1.4s' },
  { id: 'layer-07', label: 'Web Dev', sub: '3D & UI', x: 52, y: 30, size: 144, hue: 'rgba(56,189,248,0.32)', ring: 'border-sky-400/40', delay: '-2.6s' },
  { id: 'layer-04', label: 'Talent', sub: 'US·IN·CA', x: 72, y: 58, size: 126, hue: 'rgba(16,185,129,0.3)', ring: 'border-emerald-400/40', delay: '-3.8s' },
  { id: 'layer-08', label: 'Studio', sub: 'Reels & GFX', x: 88, y: 32, size: 118, hue: 'rgba(192,132,252,0.32)', ring: 'border-purple-400/40', delay: '-5.1s' }
];

const UniverseClusterBubbles = ({ onSelectCluster }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 10, y: nx * 12 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative w-full h-[360px] sm:h-[420px] rounded-3xl border border-white/10 bg-gradient-to-b from-[#090B12] via-[#06070C] to-[#040508] overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* Orbital background rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-[460px] h-[460px] rounded-full border border-white/[0.06] animate-[spin_42s_linear_infinite]" />
        <div className="absolute w-[310px] h-[310px] rounded-full border border-dashed border-blue-400/15 animate-[spin_28s_linear_infinite_reverse]" />
      </div>

      {/* 3D tilted bubble field */}
      <div
        className="relative w-full h-full transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: 'preserve-3d'
        }}
      >
        {UNIVERSE_CLUSTERS.map((cluster) => (
          <button
            key={cluster.id}
            onClick={() => onSelectCluster(cluster.id)}
            style={{
              left: `${cluster.x}%`,
              top: `${cluster.y}%`,
              width: cluster.size,
              height: cluster.size,
              animation: `clusterFloat 6.5s ease-in-out infinite`,
              animationDelay: cluster.delay,
              background: `radial-gradient(circle at 30% 28%, rgba(255,255,255,0.22), ${cluster.hue} 55%, rgba(6,7,12,0.88) 100%)`
            }}
            className={`group rounded-full border ${cluster.ring} backdrop-blur-md flex flex-col items-center justify-center text-center p-3 shadow-[0_0_40px_rgba(59,130,246,0.16)] hover:scale-110 transition-transform duration-300 cursor-pointer`}
          >
            {/* Orbiting mini-ball inside each bubble */}
            <span className="pointer-events-none absolute inset-1.5 rounded-full border border-white/10 animate-[spin_6s_linear_infinite]">
              <span className="block w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#fff] -mt-1 mx-auto" />
            </span>
            <span className="relative text-xs sm:text-sm font-semibold tracking-wide text-white">
              {cluster.label}
            </span>
            <span className="relative mt-0.5 text-[10px] uppercase tracking-[0.18em] text-zinc-300/80">
              {cluster.sub}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

/**
 * Custom Animated Header Widget for each of the 10 Portfolio Layers
 * Guarantees every single layer has its own unique futuristic animation.
 */
const LayerAnimatedWidget = ({ layerId }) => {
  switch (layerId) {
    case 'layer-01': // Gaming & Creator Services — live audio/video equalizer
      return (
        <div className="flex items-end gap-1.5 h-12 px-4 py-2 rounded-2xl bg-black/45 border border-blue-500/25">
          {[40, 85, 55, 100, 68, 92, 48, 76, 62, 88].map((h, i) => (
            <span
              key={i}
              className="w-1.5 rounded-full bg-gradient-to-t from-blue-500 to-cyan-300"
              style={{
                height: `${h}%`,
                animation: `eqBounce ${0.55 + (i % 4) * 0.16}s ease-in-out infinite alternate`
              }}
            />
          ))}
        </div>
      );
    case 'layer-02': // Brand Collaborations — orbiting connection nodes
      return (
        <div className="relative w-24 h-14 flex items-center justify-center rounded-2xl bg-black/45 border border-violet-500/25">
          <div className="w-10 h-10 rounded-full border border-dashed border-violet-400/60 animate-[spin_7s_linear_infinite] flex items-center justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-400 -mt-10 shadow-[0_0_10px_#a78bfa]" />
          </div>
          <span className="absolute w-3 h-3 rounded-full bg-white shadow-[0_0_12px_#fff]" />
        </div>
      );
    case 'layer-03': // Social Media & SEO — live pulse wave
      return (
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-black/45 border border-sky-500/25">
          <Activity className="w-5 h-5 text-sky-400 animate-pulse" />
          <div className="w-24 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-1/2 bg-gradient-to-r from-sky-500 to-cyan-300 animate-[barSweep_1.8s_ease-in-out_infinite]" />
          </div>
        </div>
      );
    case 'layer-04': // Recruitment — neural pipeline dots
      return (
        <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-black/45 border border-emerald-500/25">
          {[0, 1, 2, 3].map((idx) => (
            <React.Fragment key={idx}>
              <span
                className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"
                style={{ animationDelay: `${idx * 0.25}s` }}
              />
              {idx < 3 && <span className="w-4 h-[1px] bg-emerald-400/40" />}
            </React.Fragment>
          ))}
        </div>
      );
    case 'layer-05': // BGV & Documentation — animated scanner
      return (
        <div className="relative w-28 h-12 rounded-2xl bg-black/45 border border-indigo-500/25 overflow-hidden flex items-center justify-center">
          <ShieldCheck className="w-5 h-5 text-indigo-400" />
          <div className="absolute inset-x-0 h-[1.5px] bg-indigo-400/80 shadow-[0_0_8px_#818cf8] animate-[scanY_2s_ease-in-out_infinite]" />
        </div>
      );
    case 'layer-06': // Virtual Assistance — floating live chat dots
      return (
        <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-black/45 border border-cyan-500/25">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0s' }} />
          <span className="w-2 h-2 rounded-full bg-cyan-300 animate-bounce" style={{ animationDelay: '0.15s' }} />
          <span className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: '0.3s' }} />
          <span className="ml-2 text-[10px] font-mono uppercase tracking-widest text-cyan-300">Live</span>
        </div>
      );
    case 'layer-07': // Web Development — terminal blink
      return (
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-black/45 border border-blue-500/25 font-mono text-xs text-blue-300">
          <Terminal className="w-4 h-4 text-blue-400" />
          <span>&lt;build /&gt;</span>
          <span className="w-1.5 h-3.5 bg-blue-400 animate-pulse" />
        </div>
      );
    case 'layer-08': // Video Editing & Graphic Design — kinetic frame stack
      return (
        <div className="relative w-24 h-12 flex items-center justify-center">
          <span className="absolute w-12 h-8 rounded-lg border border-purple-400/35 -rotate-12 animate-pulse" />
          <span className="absolute w-12 h-8 rounded-lg border border-purple-400/60 rotate-6" />
          <span className="relative w-12 h-8 rounded-lg bg-purple-500/20 border border-purple-300 flex items-center justify-center">
            <Play className="w-3.5 h-3.5 text-white fill-white" />
          </span>
        </div>
      );
    case 'layer-09': // Writing — typewriter shimmer lines
      return (
        <div className="flex flex-col gap-1.5 px-4 py-2.5 rounded-2xl bg-black/45 border border-white/15 w-28">
          <span className="h-1.5 w-full rounded-full bg-white/30 animate-pulse" />
          <span className="h-1.5 w-3/4 rounded-full bg-white/20 animate-pulse" style={{ animationDelay: '0.2s' }} />
          <span className="h-1.5 w-1/2 rounded-full bg-blue-400/60 animate-pulse" style={{ animationDelay: '0.4s' }} />
        </div>
      );
    default: // Layer 10 — Data shimmer grid
      return (
        <div className="grid grid-cols-4 gap-1 p-2.5 rounded-2xl bg-black/45 border border-slate-400/25">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="w-2.5 h-2.5 rounded-sm bg-slate-400/35 animate-pulse"
              style={{ animationDelay: `${i * 0.12}s` }}
            />
          ))}
        </div>
      );
  }
};

/* Social & Contact Icons */
const WhatsAppIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.52 3.48A11.87 11.87 0 0 0 12.04 0C5.46 0 .1 5.36.1 11.94c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.9 11.9 0 0 0 5.78 1.48h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.47-8.42zM12.05 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.87 9.87 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.86-9.91 9.86zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
  </svg>
);

const InstagramIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YouTubeIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
  </svg>
);

/**
 * Original VIHAAN Brand Logo Component
 * Preserves the attached official mark (deep black square with white love-letter envelope & red heart).
 */
const VihaanLogo = ({ size = 40, animated = false, className = '' }) => (
  <div
    className={`relative shrink-0 rounded-xl bg-black border border-white/15 flex items-center justify-center overflow-hidden ${
      animated ? 'vihaan-logo-ring' : ''
    } ${className}`}
    style={{ width: size, height: size }}
    aria-label="VIHAAN Logo"
  >
    <span
      className="select-none leading-none"
      style={{ fontSize: Math.round(size * 0.48) }}
      role="img"
      aria-label="VIHAAN official emblem"
    >
      💌
    </span>
  </div>
);

/* Data Definitions */
const PLANETS = [
  { id: 'mercury', name: 'Mercury', color: '#9CA3AF', radius: 0.42, distance: 5.5, speed: 1.8, desc: 'Fast execution, agile communication, and rapid task turnaround across digital projects.', targetSection: 'approach' },
  { id: 'venus', name: 'Venus', color: '#E2C497', radius: 0.68, distance: 7.8, speed: 1.35, desc: 'Creative aesthetics, visual storytelling, thumbnails, and high-impact digital media.', targetSection: 'gaming' },
  { id: 'earth', name: 'Earth', color: '#3B82F6', radius: 0.78, distance: 10.6, speed: 1.0, desc: 'Human connection — recruitment, brand collaborations, and meaningful partnerships.', targetSection: 'about' },
  { id: 'mars', name: 'Mars', color: '#C86B4E', radius: 0.56, distance: 13.4, speed: 0.78, desc: 'Competitive edge in gaming content, tactical edits, and ambitious promotional campaigns.', targetSection: 'gaming' },
  { id: 'jupiter', name: 'Jupiter', color: '#D4B08C', radius: 1.55, distance: 17.5, speed: 0.48, desc: 'Large-scale collaboration across brands, creators, agencies, and multidisciplinary teams.', targetSection: 'collaborations' },
  { id: 'saturn', name: 'Saturn', color: '#E5CFA3', radius: 1.28, distance: 22.2, speed: 0.36, hasRings: true, desc: 'Structured systems — workflow coordination, BGV, documentation, and operations.', targetSection: 'capabilities' },
  { id: 'uranus', name: 'Uranus', color: '#7DD3FC', radius: 0.92, distance: 26.6, speed: 0.25, desc: 'Fresh perspectives, technical exploration, web development, and modern digital solutions.', targetSection: 'capabilities' },
  { id: 'neptune', name: 'Neptune', color: '#6366F1', radius: 0.88, distance: 30.8, speed: 0.19, desc: 'Depth and long-term vision — continuous growth, learning, and new industry opportunities.', targetSection: 'about' },
];

const GAMING_GENRES = [
  {
    id: 'battle-royale',
    title: 'Battle Royale',
    games: 'PUBG, BGMI, Fortnite',
    accent: 'from-amber-500/20 via-zinc-900 to-black',
    border: 'border-amber-500/20 hover:border-amber-400/50',
    desc: 'High-intensity survival action, clutch endgame moments, squad synergy, and fast-paced highlight edits built for maximum retention.'
  },
  {
    id: 'tactical-fps',
    title: 'Tactical FPS',
    games: 'Valorant, Counter-Strike 2',
    accent: 'from-rose-500/20 via-zinc-900 to-black',
    border: 'border-rose-500/20 hover:border-rose-400/50',
    desc: 'Precision gunplay, strategic rounds, synced frag montages, and crisp short-form clips tailored for competitive gaming audiences.'
  },
  {
    id: 'open-world',
    title: 'Open World',
    games: 'GTA V, Red Dead Redemption 2',
    accent: 'from-emerald-500/20 via-zinc-900 to-black',
    border: 'border-emerald-500/20 hover:border-emerald-400/50',
    desc: 'Cinematic exploration, storytelling edits, immersive world captures, and narrative-driven content across iconic sandboxes.'
  },
  {
    id: 'racing',
    title: 'Racing',
    games: 'Forza Horizon, Need for Speed',
    accent: 'from-sky-500/20 via-zinc-900 to-black',
    border: 'border-sky-500/20 hover:border-sky-400/50',
    desc: 'High-speed visuals, beat-matched drifts, clean color grading, and adrenaline-fueled Reels and YouTube Shorts.'
  },
  {
    id: 'sports',
    title: 'Sports & Football',
    games: 'EA Sports FC',
    accent: 'from-blue-500/20 via-zinc-900 to-black',
    border: 'border-blue-500/20 hover:border-blue-400/50',
    desc: 'Matchday highlights, skill compilations, goal reels, and engaging community content built around global football culture.'
  },
  {
    id: 'horror',
    title: 'Survival & Horror',
    games: 'Resident Evil',
    accent: 'from-red-700/25 via-zinc-900 to-black',
    border: 'border-red-600/25 hover:border-red-500/50',
    desc: 'Atmospheric tension, suspenseful pacing, sound design emphasis, and gripping playthrough edits that keep viewers hooked.'
  },
  {
    id: 'action-adventure',
    title: 'Action & Adventure',
    games: 'God of War',
    accent: 'from-violet-500/20 via-zinc-900 to-black',
    border: 'border-violet-500/20 hover:border-violet-400/50',
    desc: 'Epic boss encounters, cinematic sequences, dramatic edits, and visually rich storytelling crafted for impact.'
  },
  {
    id: 'multiplayer',
    title: 'Multiplayer & Competitive',
    games: 'Call of Duty',
    accent: 'from-slate-400/20 via-zinc-900 to-black',
    border: 'border-slate-400/20 hover:border-slate-300/50',
    desc: 'Non-stop action, rapid transitions, hype montages, and cross-platform content designed for gaming creators and pages.'
  }
];

const PORTFOLIO_LAYERS = [
  {
    id: 'layer-01',
    num: '01',
    title: 'Gaming & Creator Services',
    icon: Gamepad2,
    tag: 'Media & Production',
    accent: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
    summary: 'End-to-end gaming video editing, short-form content formatting, and creator channel support built to keep gaming pages sharp and consistent.',
    groups: [
      {
        heading: 'Gaming Video Editing',
        items: ['Gameplay editing', 'Gaming montages', 'Highlight compilations', 'Short-form gaming videos', 'Reels and Shorts', 'Promotional gaming videos', 'Gaming content formatting']
      },
      {
        heading: 'Creator Support',
        items: ['Gaming Instagram page management', 'YouTube channel assistance', 'Gaming content planning', 'Video publishing support', 'Thumbnail design', 'Gaming graphics', 'Digital creator collaborations']
      }
    ]
  },
  {
    id: 'layer-02',
    num: '02',
    title: 'Brand Collaborations & Advertising',
    icon: Megaphone,
    tag: 'Partnerships',
    accent: 'text-violet-400 border-violet-500/30 bg-violet-500/10',
    summary: 'Connecting brands, creators, and digital communities through paid campaigns, barter collaborations, and strategic social promotions.',
    groups: [
      {
        heading: 'Campaign & Promotion Services',
        items: ['Paid brand partnerships', 'Barter-based collaborations', 'Sponsored Instagram content', 'YouTube brand integrations', 'Promotional videos', 'Product advertisements', 'Service promotions', 'Gaming page promotions', 'Influencer partnerships', 'Brand campaign coordination', 'Finding relevant creators for brands', 'Finding suitable brands for creators']
      }
    ]
  },
  {
    id: 'layer-03',
    num: '03',
    title: 'Social Media & Digital Marketing',
    icon: Share2,
    tag: 'Digital Growth',
    accent: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
    summary: 'Structured social media management, search visibility support, and audience engagement across major digital platforms.',
    groups: [
      {
        heading: 'Platforms & Visibility',
        items: ['Instagram management', 'YouTube management', 'Facebook management', 'LinkedIn management', 'Content scheduling', 'Social media planning', 'Online branding', 'Audience engagement support', 'Google SEO', 'Search visibility improvement', 'Digital marketing assistance', 'Online promotional activities']
      }
    ]
  },
  {
    id: 'layer-04',
    num: '04',
    title: 'Recruitment & Staffing',
    icon: Users,
    tag: 'Talent Operations',
    accent: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    summary: 'Dedicated staffing, US IT recruitment, and bench sales support spanning the US, India, and Canada markets.',
    groups: [
      {
        heading: 'Recruitment & Coordination',
        items: ['US IT recruitment', 'Technical recruitment', 'Bench sales', 'Consultant marketing', 'Candidate sourcing', 'Candidate screening', 'Resume evaluation', 'Interview coordination', 'Recruitment marketing', 'US, India and Canada staffing support', 'W2 and C2C staffing coordination where applicable']
      }
    ]
  },
  {
    id: 'layer-05',
    num: '05',
    title: 'BGV, Documentation & Project Support',
    icon: ShieldCheck,
    tag: 'Operations',
    accent: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10',
    summary: 'Reliable background verification coordination, documentation handling, and project administration across regions.',
    groups: [
      {
        heading: 'Verification & Coordination',
        items: ['Background verification support', 'US BGV assistance', 'India BGV assistance', 'Canada BGV assistance', 'Documentation support', 'Verification coordination', 'Recruitment process support', 'Authorised proxy and process support', 'IT project coordination', 'Project administration', 'Candidate and client communication']
      }
    ]
  },
  {
    id: 'layer-06',
    num: '06',
    title: 'Virtual Assistance & Customer Support',
    icon: Headphones,
    tag: 'Remote Support',
    accent: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
    summary: 'Dependable remote operational assistance, customer communication, research, and lead generation.',
    groups: [
      {
        heading: 'Assistance & Operations',
        items: ['Virtual assistant services', 'Chat support', 'Email support', 'Customer communication', 'Administrative support', 'Internet research', 'Lead generation', 'Online data management', 'Business coordination', 'Remote operational assistance']
      }
    ]
  },
  {
    id: 'layer-07',
    num: '07',
    title: 'Website Development & Technical Services',
    icon: Code2,
    tag: 'Web & Tech',
    accent: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
    summary: 'Modern, responsive business websites, personal portfolios, landing pages, and ongoing technical assistance.',
    isWebDemo: true,
    groups: [
      {
        heading: 'Development & Maintenance',
        items: ['Business websites', 'Portfolio websites', 'Landing pages', 'HTML, CSS and JavaScript development', 'Website design', 'Website updates', 'Website maintenance', 'Basic web integrations', 'Technical troubleshooting', 'Digital project assistance']
      }
    ]
  },
  {
    id: 'layer-08',
    num: '08',
    title: 'Video Editing & Graphic Design',
    icon: Film,
    tag: 'Creative Studio',
    accent: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
    summary: 'Clean visual storytelling, podcast and YouTube editing, high-converting thumbnails, and social media creatives.',
    groups: [
      {
        heading: 'Visual Production',
        items: ['Gaming video editing', 'Podcast editing', 'YouTube video editing', 'Instagram Reels', 'YouTube Shorts', 'Promotional videos', 'Social media creatives', 'Graphic designing', 'Posters and banners', 'Thumbnails', 'Digital promotional materials']
      }
    ]
  },
  {
    id: 'layer-09',
    num: '09',
    title: 'Writing & Content Development',
    icon: PenTool,
    tag: 'Editorial',
    accent: 'text-zinc-300 border-white/20 bg-white/5',
    summary: 'Sharp scripts, professional documentation, resume formatting, and clear copywriting tailored to each audience.',
    groups: [
      {
        heading: 'Writing Services',
        items: ['Resume writing', 'CV formatting', 'Professional content writing', 'Copywriting', 'YouTube script writing', 'Instagram script writing', 'Promotional script writing', 'Business descriptions', 'Professional documentation', 'Editing and proofreading']
      }
    ]
  },
  {
    id: 'layer-10',
    num: '10',
    title: 'Data & General Freelance Support',
    icon: Database,
    tag: 'General Support',
    accent: 'text-slate-300 border-slate-400/25 bg-slate-500/10',
    summary: 'Organised data management, Excel support, online research, and flexible remote project execution.',
    groups: [
      {
        heading: 'Data & Remote Tasks',
        items: ['Data entry', 'Data management', 'Excel-related work', 'Document formatting', 'Online research', 'Information collection', 'Data organisation', 'Online administrative tasks', 'Remote project assistance', 'General digital and freelance assignments']
      }
    ]
  }
];

const ENQUIRY_OPTIONS = [
  'Brand Collaboration',
  'Gaming Promotion',
  'Video Editing',
  'Business Project',
  'Recruitment Support',
  'Website Development',
  'Freelance Assignment',
  'General Enquiry'
];

/* Interactive Three.js Solar System Component */
const SolarSystemScene = ({ onNavigateSection }) => {
  const containerRef = useRef(null);
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [threeReady, setThreeReady] = useState(() => Boolean(window.THREE));

  // Dynamically load Three.js r128 if not already available
  useEffect(() => {
    if (window.THREE) {
      setThreeReady(true);
      return;
    }
    const existing = document.querySelector('script[data-threejs-loader="true"]');
    if (existing) {
      const onLoad = () => setThreeReady(true);
      existing.addEventListener('load', onLoad);
      return () => existing.removeEventListener('load', onLoad);
    }
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.async = true;
    script.dataset.threejsLoader = 'true';
    script.onload = () => setThreeReady(true);
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (!threeReady || !containerRef.current || !window.THREE) return;
    const THREE = window.THREE;
    const container = containerRef.current;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 560;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05060b, 0.0085);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 400);
    camera.position.set(0, 24, 46);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xfff4d6, 2.2, 160);
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 0.55);
    rimLight.position.set(-20, 30, -20);
    scene.add(rimLight);

    // Swirling Spiral Galaxy Starfield (gives true galaxy depth)
    const starGeo = new THREE.BufferGeometry();
    const starCount = 2400;
    const starPos = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      const isSpiral = i < 1600;
      if (isSpiral) {
        const radius = 12 + Math.random() * 68;
        const arm = (i % 4) * ((Math.PI * 2) / 4);
        const spin = radius * 0.08;
        const spread = (Math.random() - 0.5) * 6;
        starPos[i3] = Math.cos(arm + spin) * radius + spread;
        starPos[i3 + 1] = (Math.random() - 0.5) * (radius * 0.14);
        starPos[i3 + 2] = Math.sin(arm + spin) * radius + spread;
        starColors[i3] = 0.55 + Math.random() * 0.4;
        starColors[i3 + 1] = 0.72 + Math.random() * 0.25;
        starColors[i3 + 2] = 1.0;
      } else {
        starPos[i3] = (Math.random() - 0.5) * 240;
        starPos[i3 + 1] = (Math.random() - 0.5) * 160;
        starPos[i3 + 2] = (Math.random() - 0.5) * 240;
        starColors[i3] = 0.9;
        starColors[i3 + 1] = 0.92;
        starColors[i3 + 2] = 1.0;
      }
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.34,
      vertexColors: true,
      transparent: true,
      opacity: 0.85
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 3D Asteroid Belt orbiting between Mars and Jupiter
    const asteroidGeo = new THREE.BufferGeometry();
    const asteroidCount = 420;
    const asteroidPos = new Float32Array(asteroidCount * 3);
    for (let i = 0; i < asteroidCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 15.0 + Math.random() * 1.4;
      asteroidPos[i * 3] = Math.cos(a) * r;
      asteroidPos[i * 3 + 1] = (Math.random() - 0.5) * 0.75;
      asteroidPos[i * 3 + 2] = Math.sin(a) * r;
    }
    asteroidGeo.setAttribute('position', new THREE.BufferAttribute(asteroidPos, 3));
    const asteroidMat = new THREE.PointsMaterial({ color: 0x94a3b8, size: 0.16, transparent: true, opacity: 0.7 });
    const asteroidBelt = new THREE.Points(asteroidGeo, asteroidMat);
    scene.add(asteroidBelt);

    // Sun with Layered Glowing Corona
    const sunGeo = new THREE.SphereGeometry(2.6, 36, 36);
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xfde68a });
    const sun = new THREE.Mesh(sunGeo, sunMat);
    scene.add(sun);

    const haloGeo1 = new THREE.SphereGeometry(3.4, 32, 32);
    const haloMat1 = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.18 });
    scene.add(new THREE.Mesh(haloGeo1, haloMat1));

    const haloGeo2 = new THREE.SphereGeometry(4.6, 32, 32);
    const haloMat2 = new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.06 });
    scene.add(new THREE.Mesh(haloGeo2, haloMat2));

    // Planets & Orbits
    const planetMeshes = [];
    const clickableMeshes = [];

    PLANETS.forEach((p, idx) => {
      // Orbit ring
      const orbitGeo = new THREE.RingGeometry(p.distance - 0.045, p.distance + 0.045, 96);
      const orbitMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.11
      });
      const orbit = new THREE.Mesh(orbitGeo, orbitMat);
      orbit.rotation.x = Math.PI / 2;
      scene.add(orbit);

      // Planet
      const geo = new THREE.SphereGeometry(p.radius, 28, 28);
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(p.color),
        roughness: 0.65,
        metalness: 0.15
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData = p;

      // Saturn Rings
      if (p.hasRings) {
        const ringGeo = new THREE.RingGeometry(p.radius * 1.4, p.radius * 2.35, 64);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0xd6c3a1,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.65
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2.4;
        mesh.add(ring);

        const outerRingGeo = new THREE.RingGeometry(p.radius * 2.5, p.radius * 2.85, 64);
        const outerRingMat = new THREE.MeshBasicMaterial({
          color: 0x94a3b8,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.35
        });
        const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
        outerRing.rotation.x = Math.PI / 2.4;
        mesh.add(outerRing);
      }

      const angle = idx * 1.15;
      mesh.position.set(Math.cos(angle) * p.distance, 0, Math.sin(angle) * p.distance);
      scene.add(mesh);
      planetMeshes.push({ mesh, data: p, angle });
      clickableMeshes.push(mesh);
    });

    // Camera interaction (drag & subtle mouse move)
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let theta = 0;
    let phi = 0.52;
    let radius = 46;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      theta -= dx * 0.006;
      phi = Math.max(0.2, Math.min(1.25, phi + dy * 0.005));
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onClick = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(clickableMeshes, false);
      if (intersects.length > 0) {
        setSelectedPlanet(intersects[0].object.userData);
      }
    };

    renderer.domElement.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    renderer.domElement.addEventListener('click', onClick);

    const onResize = () => {
      if (!containerRef.current) return;
      width = containerRef.current.clientWidth || window.innerWidth;
      height = containerRef.current.clientHeight || 560;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize);

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      sun.rotation.y += 0.0025;
      stars.rotation.y += 0.00055;
      asteroidBelt.rotation.y -= 0.0012;

      planetMeshes.forEach((item) => {
        item.angle += 0.0042 * item.data.speed;
        item.mesh.position.x = Math.cos(item.angle) * item.data.distance;
        item.mesh.position.z = Math.sin(item.angle) * item.data.distance;
        item.mesh.position.y = Math.sin(item.angle * 2) * 0.35;
        item.mesh.rotation.y += 0.012;
      });

      if (!isDragging) {
        theta += 0.0012;
      }
      camera.position.x = radius * Math.sin(theta) * Math.cos(phi);
      camera.position.y = radius * Math.sin(phi);
      camera.position.z = radius * Math.cos(theta) * Math.cos(phi);
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.domElement.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      renderer.domElement.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [threeReady]);

  return (
    <div className="relative w-full rounded-3xl overflow-hidden border border-white/10 bg-[#07080B]">
      <div ref={containerRef} className="w-full h-[380px] sm:h-[480px] lg:h-[580px] cursor-grab active:cursor-grabbing" />

      {/* Subtle corner HUD */}
      <div className="pointer-events-none absolute top-5 left-5 flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] uppercase tracking-[0.2em] text-zinc-300">
        <Compass className="w-3.5 h-3.5 text-blue-400" />
        <span>Drag to orbit · Click any planet</span>
      </div>

      {/* Selected Planet Panel */}
      {selectedPlanet ? (
        <div className="absolute bottom-5 left-5 right-5 sm:left-auto sm:right-5 sm:w-80 rounded-2xl bg-[#0D0F14]/90 backdrop-blur-xl border border-white/15 p-5 shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className="w-4 h-4 rounded-full shrink-0 ring-2 ring-white/20"
                style={{ backgroundColor: selectedPlanet.color }}
              />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">Orbital Node</p>
                <h4 className="text-lg font-semibold text-white">{selectedPlanet.name}</h4>
              </div>
            </div>
            <button
              onClick={() => setSelectedPlanet(null)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition"
              aria-label="Close planet info"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="mt-3 text-sm text-zinc-300 leading-relaxed">{selectedPlanet.desc}</p>
          <button
            onClick={() => onNavigateSection(selectedPlanet.targetSection)}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-black text-xs font-semibold uppercase tracking-wider hover:bg-zinc-200 transition"
          >
            Explore Section
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="hidden sm:flex absolute bottom-5 left-5 right-5 flex-wrap gap-2">
          {PLANETS.map((planet) => (
            <button
              key={planet.id}
              onClick={() => setSelectedPlanet(planet)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/55 hover:bg-white/10 backdrop-blur-md border border-white/10 text-xs text-zinc-300 hover:text-white transition"
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: planet.color }} />
              {planet.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

/* Main Application */
export default function App() {
  const [page, setPage] = useState('home'); // 'home' | 'works' | 'contact' | 'blackhole'
  const [showIntro, setShowIntro] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collabTab, setCollabTab] = useState('paid'); // 'paid' | 'barter'
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [activeLayerId, setActiveLayerId] = useState('layer-01');
  const [selectedEnquiry, setSelectedEnquiry] = useState('Brand Collaboration');

  // Auto-dismiss cinematic intro
  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2600);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to top when changing pages
  const navigateTo = useCallback((targetPage, layerId = null) => {
    setPage(targetPage);
    setMobileMenuOpen(false);
    if (layerId) setActiveLayerId(layerId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToHomeSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const activeLayer = PORTFOLIO_LAYERS.find((l) => l.id === activeLayerId) || PORTFOLIO_LAYERS[0];

  // Dynamic mailto and WhatsApp links for Contact page
  const mailtoLink = `mailto:veehantiwari543@gmail.com?subject=${encodeURIComponent(
    `VIHAAN Enquiry — ${selectedEnquiry}`
  )}&body=${encodeURIComponent(
    `Hello VIHAAN,\n\nI would like to discuss a ${selectedEnquiry} opportunity.\n\nDetails:\n`
  )}`;

  const whatsappLink = `https://wa.me/919205614214?text=${encodeURIComponent(
    `Hello VIHAAN, I'm reaching out regarding: ${selectedEnquiry}.`
  )}`;

  return (
    <div className="min-h-screen bg-[#050507] text-[#F5F7FA] font-sans selection:bg-blue-500/30 selection:text-white overflow-x-hidden">
      {/* Custom keyframes for refined animations */}
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(22px) scale(0.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes introPulse {
          0% { transform: scale(0.92); opacity: 0; }
          30% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.03); opacity: 1; }
        }
        @keyframes floatClip3D {
          0%, 100% { transform: rotateX(2deg) rotateY(-3deg) translateY(0px); }
          50% { transform: rotateX(-2deg) rotateY(3deg) translateY(-4px); }
        }
        @keyframes scanY {
          0%, 100% { top: 8%; }
          50% { top: 88%; }
        }
        @keyframes barSweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(220%); }
        }
        @keyframes speedLine {
          0% { transform: translateX(-120%); opacity: 0; }
          40% { opacity: 1; }
          100% { transform: translateX(240%); opacity: 0; }
        }
        @keyframes driftX {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes pulseBar {
          0% { transform: scaleY(0.75); transform-origin: bottom; }
          100% { transform: scaleY(1.05); transform-origin: bottom; }
        }
        @keyframes orbitBall {
          0%, 100% { transform: translate(-24px, -10px); }
          50% { transform: translate(24px, 10px); }
        }
        @keyframes ekgDraw {
          0% { stroke-dashoffset: 220; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes eqBounce {
          0% { transform: scaleY(0.35); transform-origin: bottom; }
          100% { transform: scaleY(1); transform-origin: bottom; }
        }
        @keyframes clusterFloat {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
          50% { transform: translate(-50%, -50%) translateY(-16px); }
        }
        .animate-fade-up {
          animation: fadeSlideUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-intro-logo {
          animation: introPulse 1.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .vihaan-logo-ring {
          box-shadow: 0 0 32px rgba(59, 130, 246, 0.28), 0 0 70px rgba(124, 58, 237, 0.16);
        }
      `}</style>

      {/* GLOBAL LIVING UNIVERSE BUBBLES CANVAS */}
      <UniverseBubblesBackdrop />

      {/* CINEMATIC PRELOADER */}
      {showIntro && (
        <div className="fixed inset-0 z-[100] bg-[#040406] flex flex-col items-center justify-center px-6 transition-opacity duration-700 overflow-hidden">
          <div className="pointer-events-none absolute w-[420px] h-[420px] rounded-full border border-blue-500/20 animate-ping" style={{ animationDuration: '2.8s' }} />
          <div className="pointer-events-none absolute w-[290px] h-[290px] rounded-full border border-violet-500/20 animate-[spin_12s_linear_infinite]" />
          <div className="animate-intro-logo flex flex-col items-center gap-6 relative">
            <div className="relative p-2.5 rounded-2xl border border-white/15 bg-white/[0.03] backdrop-blur-md">
              <VihaanLogo size={108} animated />
            </div>
            <div className="text-center">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-[0.42em] text-white pl-[0.42em]">
                VIHAAN
              </h1>
              <p className="mt-2 text-xs uppercase tracking-[0.28em] text-zinc-400">
                Digital Universe · Creative Studio
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowIntro(false)}
            className="absolute bottom-10 px-5 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-[11px] uppercase tracking-[0.25em] text-zinc-300 hover:text-white transition"
          >
            Skip Intro
          </button>
        </div>
      )}

      {/* PERSISTENT NAVIGATION HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#050507]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <VihaanLogo size={38} className="group-hover:border-blue-400/50 transition" />
            <span className="text-base sm:text-lg font-semibold tracking-[0.3em] text-white">
              VIHAAN
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 p-1 rounded-full bg-white/[0.04] border border-white/10">
            {[
              { id: 'home', label: 'Home' },
              { id: 'works', label: 'My Works' },
              { id: 'contact', label: 'Contact' },
              { id: 'blackhole', label: 'Black Hole' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`px-5 py-2 rounded-full text-xs font-medium uppercase tracking-[0.18em] transition ${
                  page === item.id
                    ? 'bg-white text-black shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Quick CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => navigateTo('contact')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-medium text-white transition"
            >
              <span>Collaborate</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-blue-400" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-xl border border-white/10 bg-white/5 text-white"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#0A0B0F] px-5 py-4 space-y-2">
            {[
              { id: 'home', label: 'Home' },
              { id: 'works', label: 'My Works' },
              { id: 'contact', label: 'Contact' },
              { id: 'blackhole', label: 'Black Hole' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition ${
                  page === item.id ? 'bg-white text-black' : 'text-zinc-300 hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* PAGE CONTENT */}
      <main className="relative z-10 pt-16 sm:pt-20">
        {/* ============================================================
            PAGE 01: HOME — PERSONAL IDENTITY & DIGITAL UNIVERSE
        ============================================================ */}
        {page === 'home' && (
          <div className="animate-fade-up">
            {/* HERO */}
            <section className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-16 sm:pb-24">
              <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[520px] h-[320px] rounded-full bg-blue-600/10 blur-[120px]" />
              <div className="relative max-w-4xl">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] mb-8">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-zinc-300">
                    VIHAAN
                  </span>
                </div>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.035em] leading-[1.06] text-white">
                  Multiple Skills. One Vision. Unlimited Possibilities.
                </h1>
                <p className="mt-6 text-base sm:text-lg text-[#A8B0BC] max-w-2xl leading-relaxed">
                  Exploring the intersection of creativity, gaming, technology, digital media and business. Building connections, supporting projects and turning ideas into meaningful outcomes.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <button
                    onClick={() => scrollToHomeSection('solar-system')}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-black text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] hover:bg-zinc-200 transition"
                  >
                    Explore My World
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => navigateTo('contact')}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition"
                  >
                    Start a Collaboration
                    <ArrowRight className="w-4 h-4 text-blue-400" />
                  </button>
                </div>
              </div>
            </section>

            {/* SIGNATURE SOLAR SYSTEM EXPERIENCE */}
            <section id="solar-system" className="max-w-7xl mx-auto px-5 sm:px-8 pb-24">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.28em] text-blue-400">Interactive Experience</p>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    The VIHAAN Orbit
                  </h2>
                </div>
                <p className="text-sm text-zinc-400 max-w-md">
                  An interactive visual universe connecting creativity, gaming, collaborations, recruitment, and digital operations.
                </p>
              </div>
              <SolarSystemScene onNavigateSection={scrollToHomeSection} />
            </section>

            {/* INTERACTIVE 3D UNIVERSE CLUSTERS (BUBBLES WITH WORLDS INSIDE) */}
            <section id="clusters" className="max-w-7xl mx-auto px-5 sm:px-8 pb-24">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.28em] text-violet-400">Live 3D Bubbles</p>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    Explore the Clusters
                  </h2>
                </div>
                <p className="text-sm text-zinc-400 max-w-md">
                  Every floating bubble is a world inside VIHAAN — click any bubble to dive straight into its interactive layer.
                </p>
              </div>
              <UniverseClusterBubbles onSelectCluster={(layerId) => navigateTo('works', layerId)} />
            </section>

            {/* ABOUT ME — AN EXPANDING PERSONAL STORY */}
            <section id="about" className="border-t border-white/10 bg-[#090A0E]">
              <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24">
                <div className="grid lg:grid-cols-12 gap-12">
                  <div className="lg:col-span-5">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-400">About Me</p>
                    <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
                      There's More Than One Side to What I Do.
                    </h2>
                  </div>
                  <div className="lg:col-span-7 space-y-5 text-zinc-300 text-base leading-relaxed">
                    <p>
                      I believe that work should not be restricted to a single industry or a predefined set of skills. My interests and professional work span across multiple areas of the digital world, from creative content and gaming to recruitment, technology, marketing and business operations.
                    </p>
                    <p>
                      I work on individual freelance assignments while also collaborating with a team and other professionals to handle different types of projects. Some requirements demand creativity, some require technical knowledge, and others require communication, research, coordination or the ability to find the right people and resources.
                    </p>
                    <p className="text-white font-medium">
                      My approach is simple: understand the requirement, identify the right direction and work towards making the project happen. The goal is not just to offer a service. It is to build useful connections, contribute to meaningful projects and create opportunities through collaboration.
                    </p>
                  </div>
                </div>

                {/* Five Storytelling Sides */}
                <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {[
                    { icon: Film, title: 'The Creative Side', text: 'Gaming content, video editing, visual storytelling, graphics, digital media and creative production.' },
                    { icon: Megaphone, title: 'The Collaborative Side', text: 'Working with brands, businesses, creators, agencies and individuals through partnerships, promotions and joint projects.' },
                    { icon: Briefcase, title: 'The Professional Side', text: 'Recruitment, staffing, candidate sourcing, business assistance, documentation and project coordination.' },
                    { icon: Cpu, title: 'The Technical Side', text: 'Website development, digital solutions, SEO, online platforms and technical assistance.' },
                    { icon: TrendingUp, title: 'The Growth Side', text: 'Exploring new industries, learning new skills, building connections and taking on new challenges.' }
                  ].map((side) => {
                    const Icon = side.icon;
                    return (
                      <div key={side.title} className="p-6 rounded-2xl border border-white/10 bg-[#111216] hover:border-blue-500/40 transition group">
                        <Icon className="w-5 h-5 text-blue-400 mb-4 group-hover:scale-110 transition" />
                        <h3 className="text-base font-semibold text-white">{side.title}</h3>
                        <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">{side.text}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* OUR WORKING APPROACH */}
            <section id="approach" className="max-w-7xl mx-auto px-5 sm:px-8 py-24">
              <div className="max-w-3xl">
                <p className="text-[11px] uppercase tracking-[0.28em] text-violet-400">Working Approach</p>
                <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Different Skills. Different People. One Collaborative Approach.
                </h2>
                <p className="mt-4 text-zinc-400 leading-relaxed">
                  Alongside individual projects, I work with a team and collaborate with other professionals depending on the nature of the requirement. This allows us to work across different industries, coordinate resources and take on a wider variety of assignments.
                </p>
              </div>

              <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { step: '01', title: 'Understand the requirement' },
                  { step: '02', title: 'Identify the right approach' },
                  { step: '03', title: 'Organise people and resources' },
                  { step: '04', title: 'Execute the project' },
                  { step: '05', title: 'Coordinate and deliver' }
                ].map((stage) => (
                  <div key={stage.step} className="relative p-6 rounded-2xl border border-white/10 bg-[#111216]">
                    <span className="text-2xl font-mono font-semibold text-white/20">{stage.step}</span>
                    <h3 className="mt-4 text-sm font-semibold text-white leading-snug">{stage.title}</h3>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2.5">
                {['Individual Assignments', 'Project-Based Work', 'Ongoing Support', 'Long-Term Collaboration', 'Agency Partnerships'].map((tag) => (
                  <span key={tag} className="px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] text-xs text-zinc-300">
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            {/* GAMING & DIGITAL ENTERTAINMENT */}
            <section id="gaming" className="border-t border-white/10 bg-[#08090D]/80 backdrop-blur-sm">
              <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24">
                <div className="max-w-3xl">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-blue-400">Gaming Media</p>
                  <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                    Beyond the Screen. Into the Game.
                  </h2>
                  <p className="mt-3 text-sm text-zinc-400">
                    Hover over any 3D clip preview below to tilt it in space and explore the genre's visual energy.
                  </p>
                </div>

                <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {GAMING_GENRES.map((genre) => (
                    <div key={genre.id} className="flex flex-col gap-3">
                      <button
                        onClick={() => setSelectedGenre(genre)}
                        className={`text-left p-6 rounded-2xl border bg-gradient-to-br ${genre.accent} ${genre.border} transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_36px_rgba(59,130,246,0.12)] flex flex-col justify-between min-h-[168px]`}
                      >
                        <div>
                          <Gamepad2 className="w-5 h-5 text-white/80 mb-3" />
                          <h3 className="text-lg font-semibold text-white">{genre.title}</h3>
                          <p className="mt-1 text-xs uppercase tracking-wider text-zinc-400">{genre.games}</p>
                        </div>
                        <div className="mt-5 flex items-center justify-between text-xs text-zinc-300">
                          <span>Explore genre</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </button>

                      {/* 3D-Moving Mini Game Clip Preview directly below each genre card */}
                      <GameClipPreview3D
                        genreId={genre.id}
                        label={genre.games.split(',')[0]}
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-12 p-8 rounded-3xl border border-white/10 bg-[#111216]/90 backdrop-blur-md">
                  <h3 className="text-lg font-semibold text-white">Gaming Content & Creator Services</h3>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {[
                      'Gaming video editing',
                      'Gameplay highlights',
                      'Gaming montages',
                      'Instagram Reels',
                      'YouTube Shorts',
                      'Promotional gaming videos',
                      'Gaming channel assistance',
                      'Gaming thumbnails',
                      'Gaming graphics',
                      'Content management'
                    ].map((srv) => (
                      <span key={srv} className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-blue-400/40 hover:text-white text-xs text-zinc-300 transition">
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* BRAND COLLABORATIONS & ADVERTISEMENTS */}
            <section id="collaborations" className="max-w-7xl mx-auto px-5 sm:px-8 py-24">
              <div className="max-w-3xl">
                <p className="text-[11px] uppercase tracking-[0.28em] text-violet-400">Advertising & Partnerships</p>
                <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Let's Put Brands and Audiences Together.
                </h2>
                <p className="mt-4 text-zinc-400 leading-relaxed">
                  Collaborations create opportunities for brands, creators and digital communities to connect. We help explore promotional opportunities, creator partnerships and advertising projects across social platforms.
                </p>
              </div>

              <div className="mt-10 inline-flex p-1 rounded-full bg-white/[0.04] border border-white/10">
                <button
                  onClick={() => setCollabTab('paid')}
                  className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition ${
                    collabTab === 'paid' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Paid Collaborations
                </button>
                <button
                  onClick={() => setCollabTab('barter')}
                  className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition ${
                    collabTab === 'barter' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Barter Collaborations
                </button>
              </div>

              <div className="mt-8 p-8 sm:p-10 rounded-3xl border border-white/10 bg-[#111216]">
                {collabTab === 'paid' ? (
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="text-2xl font-semibold text-white">Commercial Partnerships & Promotions</h3>
                      <p className="mt-3 text-zinc-400 leading-relaxed">
                        For brands seeking targeted paid promotional opportunities and creators looking for commercial partnerships across Instagram, YouTube, and gaming pages.
                      </p>
                      <button
                        onClick={() => navigateTo('contact')}
                        className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-xs font-semibold uppercase tracking-wider hover:bg-zinc-200 transition"
                      >
                        Discuss a Collaboration
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm text-zinc-300">
                      {['Instagram promotions', 'YouTube promotions', 'Sponsored videos', 'Sponsored Reels', 'Product advertisements', 'Service promotions', 'Gaming page ads', 'Influencer coordination'].map((item) => (
                        <div key={item} className="flex items-center gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/10">
                          <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                          <span className="text-xs">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="text-2xl font-semibold text-white">Mutual Value & Exchange Partnerships</h3>
                      <p className="mt-3 text-zinc-400 leading-relaxed">
                        For suitable product exchanges, service exchanges, and mutually beneficial promotions connecting emerging brands with engaged digital creators.
                      </p>
                      <button
                        onClick={() => navigateTo('contact')}
                        className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-xs font-semibold uppercase tracking-wider hover:bg-zinc-200 transition"
                      >
                        Discuss a Collaboration
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm text-zinc-300">
                      {['Product exchanges', 'Service exchanges', 'Creator partnerships', 'Brand-to-creator matching', 'Review features', 'Cross-promotions', 'Gaming page shoutouts', 'Community campaigns'].map((item) => (
                        <div key={item} className="flex items-center gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/10">
                          <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0" />
                          <span className="text-xs">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* ADDITIONAL CAPABILITIES */}
            <section id="capabilities" className="border-t border-white/10 bg-[#090A0E]">
              <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24">
                <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-400">More Capabilities</p>
                <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Across Digital & Business Operations.
                </h2>
                <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Social Media & Digital Marketing', layer: 'layer-03', icon: Share2 },
                    { label: 'Recruitment & Staffing', layer: 'layer-04', icon: Users },
                    { label: 'BGV & Project Support', layer: 'layer-05', icon: ShieldCheck },
                    { label: 'Virtual Assistance & Support', layer: 'layer-06', icon: Headphones },
                    { label: 'Website Development', layer: 'layer-07', icon: Code2 },
                    { label: 'Video Editing & Graphic Design', layer: 'layer-08', icon: Film },
                    { label: 'Writing & Documentation', layer: 'layer-09', icon: PenTool },
                    { label: 'Data & Freelance Support', layer: 'layer-10', icon: Database }
                  ].map((cap) => {
                    const Icon = cap.icon;
                    return (
                      <button
                        key={cap.layer}
                        onClick={() => navigateTo('works', cap.layer)}
                        className="text-left p-5 rounded-2xl border border-white/10 bg-[#111216] hover:border-white/30 transition flex items-center justify-between gap-3 group"
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="w-4 h-4 text-zinc-400 group-hover:text-blue-400 transition shrink-0" />
                          <span className="text-sm font-medium text-white">{cap.label}</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* HOMEPAGE CLOSING */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-28 text-center">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white max-w-2xl mx-auto">
                Your Next Project Could Start Here.
              </h2>
              <p className="mt-5 text-zinc-400 max-w-xl mx-auto leading-relaxed">
                Whether you have a creative idea, a business requirement, an advertising opportunity or a project that needs the right support, let's start a conversation.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => navigateTo('works')}
                  className="px-7 py-3.5 rounded-full bg-white text-black text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] hover:bg-zinc-200 transition"
                >
                  Explore All Work
                </button>
                <button
                  onClick={() => navigateTo('contact')}
                  className="px-7 py-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition"
                >
                  Get in Touch
                </button>
              </div>
            </section>
          </div>
        )}

        {/* ============================================================
            PAGE 02: MY WORKS — INTERACTIVE LAYERED PORTFOLIO
        ============================================================ */}
        {page === 'works' && (
          <div className="animate-fade-up min-h-screen bg-[#07080C]">
            <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-12 border-b border-white/10">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-blue-400 mb-4">
                <Layers className="w-4 h-4" />
                <span>Interactive 10-Layer Portfolio</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-white">
                Explore What We Do.
              </h1>
              <p className="mt-4 text-zinc-400 max-w-2xl text-base sm:text-lg leading-relaxed">
                Different industries. Different challenges. Different possibilities. Explore the work, discover the services and find the right support for your next project.
              </p>
            </section>

            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid lg:grid-cols-12 gap-8 items-start">
              {/* Left Sticky Layer Navigation Sidebar */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-2 max-h-[75vh] overflow-y-auto pr-1">
                {PORTFOLIO_LAYERS.map((layer) => {
                  const Icon = layer.icon;
                  const isActive = layer.id === activeLayerId;
                  return (
                    <button
                      key={layer.id}
                      onClick={() => setActiveLayerId(layer.id)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-3 ${
                        isActive
                          ? 'bg-white text-black border-white shadow-[0_8px_30px_rgba(255,255,255,0.12)]'
                          : 'bg-[#111216]/80 text-zinc-300 border-white/10 hover:border-white/30 hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`p-2 rounded-xl shrink-0 ${
                            isActive ? 'bg-black/10 text-black' : 'bg-white/5 text-blue-400'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className={`text-[10px] font-mono uppercase tracking-widest ${isActive ? 'text-black/60' : 'text-zinc-500'}`}>
                            Layer {layer.num}
                          </p>
                          <p className="text-sm font-semibold truncate">{layer.title}</p>
                        </div>
                      </div>
                      <ChevronRight className={`w-4 h-4 shrink-0 ${isActive ? 'text-black' : 'text-zinc-600'}`} />
                    </button>
                  );
                })}
              </aside>

              {/* Right Active Layer Panel — 3D Stacked Layers Deck */}
              <div className="lg:col-span-8 relative" style={{ perspective: '1400px' }}>
                {(() => {
                  const activeIndex = PORTFOLIO_LAYERS.findIndex((l) => l.id === activeLayerId);
                  const nextLayer = PORTFOLIO_LAYERS[(activeIndex + 1) % PORTFOLIO_LAYERS.length];
                  const prevLayer = PORTFOLIO_LAYERS[(activeIndex - 1 + PORTFOLIO_LAYERS.length) % PORTFOLIO_LAYERS.length];
                  return (
                    <>
                      {/* Back Stacked Layer 2 */}
                      <div
                        className="hidden sm:block pointer-events-none absolute -top-6 left-6 right-6 h-full rounded-3xl border border-violet-500/20 bg-violet-950/20 backdrop-blur-sm transition-all duration-700"
                        style={{ transform: 'translateZ(-120px) scale(0.92) rotateX(4deg)', opacity: 0.45 }}
                      />
                      {/* Back Stacked Layer 1 */}
                      <div
                        className="hidden sm:block pointer-events-none absolute -top-3 left-3 right-3 h-full rounded-3xl border border-blue-500/25 bg-[#0D101A]/80 backdrop-blur-md transition-all duration-500"
                        style={{ transform: 'translateZ(-60px) scale(0.96) rotateX(2deg)', opacity: 0.72 }}
                      />

                      <div
                        key={activeLayer.id}
                        className="relative animate-fade-up p-8 sm:p-10 rounded-3xl border border-white/20 bg-[#111216]/95 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.65)] overflow-hidden"
                      >
                        {/* Live scanning border glow */}
                        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-[driftX_3.2s_linear_infinite]" />
                        <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-blue-500/15 blur-[90px]" />

                        <div className="relative flex flex-wrap items-center justify-between gap-4">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium uppercase tracking-wider ${activeLayer.accent}`}>
                              Layer {activeLayer.num} · {activeLayer.tag}
                            </span>
                            <span className="font-mono text-xs text-zinc-500">
                              {activeLayer.num} / 10
                            </span>
                          </div>

                          {/* Unique animated visual widget per layer */}
                          <LayerAnimatedWidget layerId={activeLayer.id} />
                        </div>

                        {/* Animated Layer Progress Track */}
                        <div className="mt-6 h-[3px] w-full bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 transition-all duration-500"
                            style={{ width: `${(parseInt(activeLayer.num, 10) / 10) * 100}%` }}
                          />
                        </div>

                        <h2 className="mt-6 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                          {activeLayer.title}
                        </h2>

                        {/* Prev / Next Layer Quick Controls */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                          <button
                            onClick={() => setActiveLayerId(prevLayer.id)}
                            className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-white/30 text-[11px] uppercase tracking-wider text-zinc-300 hover:text-white transition"
                          >
                            ← {prevLayer.num} {prevLayer.title.split(' ')[0]}
                          </button>
                          <button
                            onClick={() => setActiveLayerId(nextLayer.id)}
                            className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-blue-400/50 text-[11px] uppercase tracking-wider text-blue-300 hover:text-white transition"
                          >
                            {nextLayer.num} {nextLayer.title.split(' ')[0]} →
                          </button>
                        </div>

                        {/* Interactive Visual Metrics Strip */}
                        <div className="mt-5 grid grid-cols-3 gap-3">
                          <div className="p-3.5 rounded-2xl bg-black/45 border border-white/10">
                            <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">Depth</p>
                            <p className="mt-1 text-lg font-mono font-semibold text-white">L-{activeLayer.num}</p>
                          </div>
                          <div className="p-3.5 rounded-2xl bg-black/45 border border-white/10">
                            <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">Capabilities</p>
                            <p className="mt-1 text-lg font-mono font-semibold text-blue-400">
                              {activeLayer.groups.reduce((acc, g) => acc + g.items.length, 0)}+
                            </p>
                          </div>
                          <div className="p-3.5 rounded-2xl bg-black/45 border border-white/10">
                            <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">Status</p>
                            <p className="mt-1 text-sm font-semibold text-emerald-400 truncate">Live 3D</p>
                          </div>
                        </div>

                        <div className="mt-7 space-y-6">
                          {activeLayer.groups.map((grp) => (
                            <div key={grp.heading} className="p-6 rounded-2xl bg-black/45 border border-white/10">
                              <h3 className="text-xs uppercase tracking-[0.22em] text-zinc-400 mb-4">
                                {grp.heading}
                              </h3>
                              <div className="grid sm:grid-cols-2 gap-3">
                                {grp.items.map((item, idx) => (
                                  <div
                                    key={item}
                                    className="animate-fade-up flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-blue-400/50 hover:bg-blue-500/10 hover:-translate-y-1 transition-all duration-300 text-sm text-zinc-200 cursor-default"
                                    style={{ animationDelay: `${idx * 35}ms` }}
                                  >
                                    <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                                    <span>{item}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>

                        {activeLayer.isWebDemo && (
                          <div className="mt-8 p-6 rounded-2xl border border-blue-500/30 bg-blue-500/5">
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-[11px] uppercase tracking-[0.2em] text-blue-400 font-semibold">
                                Demonstration Showcase
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-[10px] uppercase tracking-wider text-blue-300">
                                Demonstration Only
                              </span>
                            </div>
                            <h4 className="mt-3 text-lg font-semibold text-white">
                              Interactive Multi-Page Digital Portfolio
                            </h4>
                            <p className="mt-1.5 text-sm text-zinc-300">
                              This VIHAAN platform itself serves as a live demonstration of responsive UI architecture, custom 3D integration, and interactive navigation.
                            </p>
                          </div>
                        )}

                        <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                          <p className="text-xs text-zinc-400">
                            Need support in this layer? Let's discuss your requirement.
                          </p>
                          <button
                            onClick={() => navigateTo('contact')}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-xs font-semibold uppercase tracking-wider hover:bg-zinc-200 transition"
                          >
                            Start a Conversation
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </>
                  );
                })()}

                {/* Beyond the Listed Services */}
                <div className="mt-8 p-8 sm:p-10 rounded-3xl border border-white/10 bg-gradient-to-br from-[#141720] to-[#0A0B0F]">
                  <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                    Something Different in Mind?
                  </h3>
                  <p className="mt-3 text-zinc-400 leading-relaxed max-w-2xl">
                    Not every project fits into a predefined category. If you have an online requirement, remote assignment, business idea or digital project that isn't mentioned here, you can still reach out.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {['Custom assignments', 'New project enquiries', 'Agency partnerships', 'Outsourced project support', 'Long-term collaborations', 'Individual freelance work'].map((tag) => (
                      <span key={tag} className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-zinc-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => navigateTo('contact')}
                    className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-wider transition"
                  >
                    Tell Us What You Need
                    <ArrowRight className="w-4 h-4 text-blue-400" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ============================================================
            PAGE 03: CONTACT — FUTURISTIC COMMUNICATION INTERFACE
        ============================================================ */}
        {page === 'contact' && (
          <div className="animate-fade-up min-h-[82vh] relative flex flex-col justify-center overflow-hidden">
            {/* Pulsing Holographic Communication Core */}
            <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full border border-blue-500/10 animate-[spin_28s_linear_infinite]" />
            <div className="pointer-events-none absolute top-28 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full border border-dashed border-violet-500/15 animate-[spin_18s_linear_infinite_reverse]" />
            <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[560px] h-[340px] rounded-full bg-violet-600/12 blur-[130px]" />
            <div className="max-w-4xl mx-auto px-5 sm:px-8 py-20 w-full relative">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-[11px] uppercase tracking-[0.26em] text-blue-400 mb-6">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>Direct Communication Interface</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-white leading-tight">
                Every Good Project Starts With a Conversation.
              </h1>
              <p className="mt-5 text-zinc-400 text-base sm:text-lg max-w-2xl leading-relaxed">
                Whether you represent a brand, manage a business, create digital content or simply have an interesting project in mind, there is always room for a meaningful collaboration.
              </p>

              {/* Intelligent Enquiry Selector */}
              <div className="mt-12 p-6 sm:p-8 rounded-3xl border border-white/10 bg-[#111216]">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-zinc-400 mb-5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400" />
                  <span>Select Your Enquiry Type</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {ENQUIRY_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedEnquiry(opt)}
                      className={`px-4 py-2.5 rounded-full text-xs font-medium border transition ${
                        selectedEnquiry === opt
                          ? 'bg-white text-black border-white'
                          : 'bg-white/[0.03] text-zinc-300 border-white/10 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {/* Primary Communication Actions */}
                <div className="mt-8 grid sm:grid-cols-2 gap-4">
                  {/* Email Option */}
                  <a
                    href={mailtoLink}
                    className="group p-6 rounded-2xl border border-white/10 bg-black/50 hover:border-blue-400/50 transition flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        <Mail className="w-5 h-5" />
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-zinc-400">Email</p>
                      <p className="mt-1 text-sm sm:text-base font-medium text-white break-all">
                        veehantiwari543@gmail.com
                      </p>
                    </div>
                  </a>

                  {/* WhatsApp Option (Icon only — phone number NEVER displayed as text) */}
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-6 rounded-2xl border border-white/10 bg-black/50 hover:border-emerald-400/50 transition flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <WhatsAppIcon className="w-5 h-5" />
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-zinc-400">Instant Chat</p>
                      <p className="mt-1 text-sm sm:text-base font-medium text-white">
                        Open WhatsApp Conversation
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 px-2">
                <span className="text-xs uppercase tracking-[0.22em] text-zinc-500">Social Platforms</span>
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.instagram.com/pvt_vihaanxt?jplx=OTB1MDhudTR5YTJm&utm_source=qr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/10 text-xs text-zinc-300 hover:text-white transition"
                    aria-label="Instagram"
                  >
                    <InstagramIcon className="w-4 h-4" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="https://youtube.com/@pvt_vihaanxt?si=kbtjo-v4OvJzsAQZ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/10 text-xs text-zinc-300 hover:text-white transition"
                    aria-label="YouTube"
                  >
                    <YouTubeIcon className="w-4 h-4" />
                    <span>YouTube</span>
                  </a>
                </div>
              </div>

              <div className="mt-20 pt-10 border-t border-white/10 text-center">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  Have Something in Mind? Let's Make It Happen.
                </h2>
                <button
                  onClick={() => navigateTo('blackhole')}
                  className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-violet-500/40 bg-violet-500/10 hover:bg-violet-500/20 text-xs font-semibold uppercase tracking-[0.2em] text-violet-200 transition"
                >
                  Enter the Black Hole →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            PAGE 04: BLACK HOLE — THE GRAVITY OF COLLABORATION
        ============================================================ */}
        {page === 'blackhole' && (
          <div className="animate-fade-up min-h-[88vh] relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
              <div className="text-center max-w-3xl mx-auto mb-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-[11px] uppercase tracking-[0.28em] text-violet-300 mb-5">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  <span>The Event Horizon</span>
                </div>
                <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-white leading-tight">
                  Once You're In, You Won't Want to Leave.
                </h1>
                <p className="mt-5 text-zinc-400 text-base sm:text-lg leading-relaxed">
                  Our collaborations are built like gravity — smooth onboarding, clear communication, zero friction, and results that pull great teams back together again and again.
                </p>
              </div>

              <BlackHoleCanvas />

              <div className="mt-12 grid sm:grid-cols-3 gap-5">
                {[
                  { title: 'Seamless Entry', desc: 'Fast alignment on goals, deliverables, and timelines without confusing layers or delays.', glow: 'hover:border-blue-400/50' },
                  { title: 'Strong Trust Gravity', desc: 'Transparent updates, honest execution, and long-term focus that turns one project into a partnership.', glow: 'hover:border-violet-400/50' },
                  { title: 'Lasting Connections', desc: 'Every client, creator, and brand enters a positive network designed to grow together.', glow: 'hover:border-fuchsia-400/50' }
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    className={`p-6 rounded-3xl border border-white/10 bg-[#0C0D14]/90 backdrop-blur-md transition duration-300 hover:-translate-y-1 ${pillar.glow}`}
                  >
                    <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
                    <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 text-center">
                <button
                  onClick={() => navigateTo('contact')}
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-black text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] hover:bg-zinc-200 transition shadow-[0_0_40px_rgba(139,92,246,0.35)]"
                >
                  Step Into Our Orbit
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* GAMING GENRE MODAL */}
      {selectedGenre && (
        <div
          className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-md flex items-center justify-center p-5"
          onClick={() => setSelectedGenre(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-white/15 bg-[#111216] p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-blue-400">Gaming Genre</p>
                <h3 className="mt-1 text-2xl font-semibold text-white">{selectedGenre.title}</h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-zinc-400">{selectedGenre.games}</p>
              </div>
              <button
                onClick={() => setSelectedGenre(null)}
                className="p-2 rounded-xl hover:bg-white/10 text-zinc-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-5 text-sm text-zinc-300 leading-relaxed">{selectedGenre.desc}</p>
            <div className="mt-7 flex gap-3">
              <button
                onClick={() => {
                  setSelectedGenre(null);
                  navigateTo('works', 'layer-01');
                }}
                className="flex-1 py-3 rounded-xl bg-white text-black text-xs font-semibold uppercase tracking-wider hover:bg-zinc-200 transition"
              >
                Creator Services
              </button>
              <button
                onClick={() => {
                  setSelectedGenre(null);
                  navigateTo('contact');
                }}
                className="flex-1 py-3 rounded-xl border border-white/15 bg-white/5 text-white text-xs font-semibold uppercase tracking-wider hover:bg-white/10 transition"
              >
                Discuss Edit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#040406]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex items-center gap-3.5">
              <VihaanLogo size={42} />
              <div>
                <p className="text-base font-semibold tracking-[0.3em] text-white">VIHAAN</p>
                <p className="text-xs text-zinc-500 mt-0.5">Designed to explore. Built to collaborate.</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.2em] text-zinc-400">
              <button onClick={() => navigateTo('home')} className="hover:text-white transition">Home</button>
              <button onClick={() => navigateTo('works')} className="hover:text-white transition">My Works</button>
              <button onClick={() => navigateTo('contact')} className="hover:text-white transition">Contact</button>
              <button onClick={() => navigateTo('blackhole')} className="hover:text-white transition">Black Hole</button>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/pvt_vihaanxt?jplx=OTB1MDhudTR5YTJm&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/10 text-zinc-400 hover:text-white transition"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com/@pvt_vihaanxt?si=kbtjo-v4OvJzsAQZ"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/10 text-zinc-400 hover:text-white transition"
                aria-label="YouTube"
              >
                <YouTubeIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:veehantiwari543@gmail.com"
                className="p-2.5 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/10 text-zinc-400 hover:text-white transition"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] tracking-[0.2em] text-zinc-600 uppercase">
            <span>WEBSITE UNDER CONSTRUCTION</span>
            <span>Designed to explore. Built to collaborate.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
