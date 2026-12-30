import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
  color: string;
}

const PALETTE = [
  "rgba(217, 121, 168, {a})",
  "rgba(243, 187, 209, {a})",
  "rgba(215, 185, 232, {a})",
  "rgba(232, 198, 139, {a})",
  "rgba(255, 247, 252, {a})",
];

function colorAt(color: string, alpha: number): string {
  return color.replace("{a}", alpha.toFixed(3));
}

/**
 * Slow floating dust and sparkles behind the content. A single canvas,
 * density-aware, paused while the tab is hidden, and static (drawn once)
 * when the visitor prefers reduced motion.
 */
export default function AmbientParticles({
  dimmed = false,
}: {
  dimmed?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dimmedRef = useRef(dimmed);
  dimmedRef.current = dimmed;

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let particles: Particle[] = [];
    let frameId = 0;
    let width = 0;
    let height = 0;
    let lastTime = performance.now();

    const buildParticles = () => {
      const density = width < 640 ? 26 : width < 1200 ? 40 : 56;
      particles = Array.from({ length: density }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.6 + Math.random() * 1.8,
        speed: 6 + Math.random() * 14,
        drift: 6 + Math.random() * 16,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.24 + Math.random() * 0.5,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)] as string,
      }));
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      buildParticles();
    };

    const draw = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      context.clearRect(0, 0, width, height);

      const baseAlpha = dimmedRef.current ? 0.45 : 1;

      for (const particle of particles) {
        particle.y -= particle.speed * delta;
        particle.phase += delta * 0.9;

        if (particle.y < -8) {
          particle.y = height + 8;
          particle.x = Math.random() * width;
        }

        const twinkle =
          particle.alpha * (0.62 + 0.38 * Math.sin(particle.phase)) *
          baseAlpha;

        if (twinkle <= 0.01) {
          continue;
        }

        const x =
          particle.x + Math.sin(particle.phase * 0.6) * particle.drift;

        context.beginPath();
        context.fillStyle = colorAt(particle.color, twinkle);
        context.arc(x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }

      frameId = window.requestAnimationFrame(draw);
    };

    resize();

    if (reducedMotion) {
      // Draw one calm, static frame instead of an endless loop.
      context.clearRect(0, 0, width, height);
      for (const particle of particles.slice(0, Math.ceil(particles.length / 3))) {
        context.beginPath();
        context.fillStyle = colorAt(particle.color, particle.alpha * 0.5);
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }
    } else {
      frameId = window.requestAnimationFrame(draw);
    }

    const onVisibility = () => {
      if (reducedMotion) {
        return;
      }

      if (document.hidden) {
        window.cancelAnimationFrame(frameId);
      } else {
        lastTime = performance.now();
        frameId = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="effects-canvas" aria-hidden="true" />;
}
