import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  twinkle: boolean;
  color: string;
}

interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
}

const STAR_COLORS = [
  "rgba(255, 247, 252, {a})", // pearl white — dominant
  "rgba(243, 187, 209, {a})", // soft blush
  "rgba(215, 185, 232, {a})", // pale lavender
  "rgba(232, 198, 139, {a})", // champagne
];

function paint(template: string, alpha: number): string {
  return template.replace("{a}", Math.max(0, Math.min(1, alpha)).toFixed(3));
}

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)] as T;
}

/**
 * Twinkling stars and occasional tiny drifting sparkle motes.
 *
 * Stars are placed once and held at fixed positions; each one twinkles
 * independently with a gentle sine wave.  A small number of motes are
 * continuously spawned and drift slowly upward, fading out as they go.
 * The canvas lives at z-index 15 (above glows, below fireworks at 20).
 * Respects prefers-reduced-motion: pauses mote spawning and slows
 * twinkle rates.  Pauses the RAF loop when the tab is hidden.
 */
export default function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let reducedMotion = reducedMotionQuery.matches;

    const onPreferenceChange = () => {
      reducedMotion = reducedMotionQuery.matches;
    };

    reducedMotionQuery.addEventListener?.("change", onPreferenceChange);

    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastTime = performance.now();
    let moteTimer = 0;
    let stars: Star[] = [];
    let motes: Mote[] = [];

    const buildStars = () => {
      // Fewer stars on small phones: they're barely visible at that density
      // and the Canvas work is wasted on a 360px screen.
      const count = width < 480 ? 36 : width < 768 ? 55 : width < 1200 ? 90 : 130;

      stars = Array.from({ length: count }, () => {
        const radiusRoll = Math.random();
        const radius =
          radiusRoll < 0.72
            ? 0.6 + Math.random() * 0.9    // most: tiny
            : radiusRoll < 0.93
              ? 1.1 + Math.random() * 0.8  // some: medium
              : 1.6 + Math.random() * 0.9; // few:  bright

        return {
          x: Math.random() * width,
          // Concentrate in the upper 65% — the sky area of the photo
          y: Math.random() * height * (Math.random() < 0.8 ? 0.65 : 1),
          radius,
          baseAlpha: 0.35 + Math.random() * 0.55,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed:
            (0.4 + Math.random() * 0.9) * (reducedMotion ? 0.3 : 1),
          twinkle: Math.random() < 0.72,
          color: pick(STAR_COLORS),
        };
      });
    };

    const spawnMote = () => {
      if (motes.length > 24) {
        return;
      }

      motes.push({
        x: Math.random() * width,
        y: height * (0.1 + Math.random() * 0.8),
        vx: (Math.random() - 0.5) * 0.18,
        vy: -(0.14 + Math.random() * 0.22),
        radius: 0.5 + Math.random() * 0.9,
        alpha: 0.35 + Math.random() * 0.45,
        life: 0,
        maxLife: 2.8 + Math.random() * 2.4,
        color: pick(STAR_COLORS),
      });
    };

    const resize = () => {
      // On sub-480px phones cap at DPR 1 — the star layer is subtle enough
      // that the half-resolution saving matters more than pixel sharpness.
      const rawDpr = window.devicePixelRatio || 1;
      const ratio = width < 480 ? Math.min(rawDpr, 1) : Math.min(rawDpr, 2);
      width = Math.max(window.innerWidth || canvas.clientWidth, 1);
      height = Math.max(window.innerHeight || canvas.clientHeight, 1);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      buildStars();
    };

    const draw = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      context.clearRect(0, 0, width, height);

      // ── Stars ─────────────────────────────────────────────────────────
      context.globalCompositeOperation = "lighter";

      for (const star of stars) {
        star.twinklePhase += star.twinkleSpeed * delta;

        const alpha =
          star.twinkle
            ? star.baseAlpha *
              (0.42 + 0.58 * Math.abs(Math.sin(star.twinklePhase)))
            : star.baseAlpha;

        // Halo for brighter stars
        if (star.radius > 1.3) {
          context.beginPath();
          context.fillStyle = paint(star.color, alpha * 0.22);
          context.arc(star.x, star.y, star.radius * 2.4, 0, Math.PI * 2);
          context.fill();
        }

        context.beginPath();
        context.fillStyle = paint(star.color, alpha);
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fill();

        // Sparkle cross on the brightest twinkle peaks
        if (star.radius > 1.5 && Math.abs(Math.sin(star.twinklePhase)) > 0.9) {
          context.beginPath();
          context.strokeStyle = paint(star.color, alpha * 0.55);
          context.lineWidth = 0.8;
          context.moveTo(star.x - star.radius * 2.2, star.y);
          context.lineTo(star.x + star.radius * 2.2, star.y);
          context.moveTo(star.x, star.y - star.radius * 2.2);
          context.lineTo(star.x, star.y + star.radius * 2.2);
          context.stroke();
        }
      }

      // ── Drifting sparkle motes ─────────────────────────────────────────
      if (!reducedMotion) {
        moteTimer -= delta;

        if (moteTimer <= 0) {
          spawnMote();
          moteTimer = 0.6 + Math.random() * 0.8;
        }

        for (let index = motes.length - 1; index >= 0; index -= 1) {
          const mote = motes[index];
          mote.life += delta;

          if (mote.life >= mote.maxLife) {
            motes.splice(index, 1);
            continue;
          }

          mote.x += mote.vx;
          mote.y += mote.vy;

          const progress = mote.life / mote.maxLife;
          const fade =
            progress < 0.2
              ? progress / 0.2
              : progress > 0.75
                ? 1 - (progress - 0.75) / 0.25
                : 1;

          context.beginPath();
          context.fillStyle = paint(mote.color, mote.alpha * fade);
          context.arc(mote.x, mote.y, mote.radius, 0, Math.PI * 2);
          context.fill();
        }
      }

      context.globalCompositeOperation = "source-over";

      frameId = window.requestAnimationFrame(draw);
    };

    resize();
    frameId = window.requestAnimationFrame(draw);

    const onVisibility = () => {
      window.cancelAnimationFrame(frameId);

      if (!document.hidden) {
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
      reducedMotionQuery.removeEventListener?.("change", onPreferenceChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 15,
        pointerEvents: "none",
        width: "100%",
        height: "100%",
      }}
    />
  );
}
