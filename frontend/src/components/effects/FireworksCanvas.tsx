import { useEffect, useRef } from "react";

export type FireworksMode = "opening" | "heart" | "heartLetter";

/** Three device tiers drive particle budget and geometry. */
type DeviceTier = "low" | "mid" | "high";

function getDeviceTier(w: number): DeviceTier {
  if (w < 480) return "low";
  if (w < 900) return "mid";
  return "high";
}


interface Rocket {
  x: number;
  y: number;
  targetY: number;
  speed: number;
  hueIndex: number;
  cinematic: boolean;
  anchor: boolean;
}

interface Spark {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
  flicker: boolean;
  color: string;
  gravity: number;
  trail: number;
  glow: number;
}

interface HeartPoint {
  px: number;
  py: number;
  appearDelay: number;
  sparklePhase: number;
  radius: number;
  color: string;
}

type BurstPattern =
  | "ring"
  | "wideRing"
  | "scatter"
  | "layered"
  | "sparkle"
  | "cinematic"
  | "hero";

/* Rose pink, blush, magenta, champagne gold, lavender, purple, pearl white. */
const COLORS = [
  "rgba(217, 121, 168, {a})", // rose pink
  "rgba(243, 187, 209, {a})", // blush
  "rgba(233, 79, 168, {a})", // magenta
  "rgba(232, 198, 139, {a})", // champagne gold
  "rgba(215, 185, 232, {a})", // lavender
  "rgba(154, 108, 199, {a})", // soft purple
  "rgba(255, 247, 252, {a})", // pearl white
];

const HEART_COLORS = [
  "rgba(217, 121, 168, {a})", // rose pink — dominant
  "rgba(243, 187, 209, {a})", // blush
  "rgba(233, 79, 168, {a})", // magenta
  "rgba(232, 198, 139, {a})", // champagne gold
  "rgba(255, 247, 252, {a})", // pearl white
  "rgba(215, 185, 232, {a})", // lavender
];

const GOLD = "rgba(232, 198, 139, {a})";

const MAX_SPARKS = 560;
const MAX_ROCKETS = 7;
function paint(color: string, alpha: number): string {
  return color.replace("{a}", Math.max(0, Math.min(1, alpha)).toFixed(3));
}

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)] as T;
}

/** Classic parametric heart curve, x/y in roughly ±16 / −17..12 units. */
function heartAt(t: number): { x: number; y: number } {
  const sin = Math.sin(t);

  return {
    x: 16 * sin * sin * sin,
    y:
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t),
  };
}

/**
 * Three coordinated fireworks stages share one canvas:
 *
 * - "opening": the grand celebration running the moment the website link is
 *   opened — frequent rockets from varied positions, large layered bursts,
 *   hero explosions with bright cores, long luminous trails and golden
 *   falling sparks.
 * - "heart": after envelope activation only — rockets burst at arranged
 *   anchor points and animated particles assemble into a large, clearly
 *   recognisable heart that breathes and shimmers for several seconds before
 *   releasing into falling sparks. The parent is notified when this main
 *   celebration finishes so the letter reveal never covers the heart.
 * - "heartLetter": smaller hearts continue forming in the open sky above the
 *   letter while it is read.
 *
 * Everything renders with additive ("lighter") compositing so bursts and the
 * heart glow brightly above the background photograph. Reduced-motion
 * visitors still receive a visible but calmer show. The loop pauses while the
 * tab is hidden, resizes with the viewport and device pixel ratio, and
 * cleans up every frame and listener.
 */
export default function FireworksCanvas({
  mode,
  onHeartCelebrated,
}: {
  mode: FireworksMode;
  onHeartCelebrated?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<FireworksMode>(mode);
  modeRef.current = mode;

  const celebratedRef = useRef(false);

  useEffect(() => {
    celebratedRef.current = false;
  }, [mode]);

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

    const onMotionPreferenceChange = () => {
      reducedMotion = reducedMotionQuery.matches;
    };

    reducedMotionQuery.addEventListener?.("change", onMotionPreferenceChange);

    let width = 0;
    let height = 0;
    let frameId = 0;
    let launchTimer = 0;
    let lastTime = performance.now();
    let tier: DeviceTier = "high" as DeviceTier;
    let maxSparks: number = MAX_SPARKS;
    let maxRockets: number = MAX_ROCKETS;

    // Real-time clock keeps heart phase deadlines accurate even when the
    // compositor throttles frame delivery (low-power or occluded tabs).
    const clockStartMs = performance.now();
    let clockPausedMs = 0;
    let hiddenAtMs = 0;

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];

    // Seconds since the effect started; drives the heart timeline.
    const clockRef = { current: 0 };

    type HeartPhase = "idle" | "forming" | "holding";
    let heartPhase: HeartPhase = "idle";    let heartPoints: HeartPoint[] = [];
    let heartCenterX = 0;
    let heartCenterY = 0;
    let heartScale = 1;
    let heartStartedAt = 0;
    let formationSeconds = 1.4;
    let holdSeconds = 5.6;
    let reformDelay = 3;
    let heartHoldUntil = 0;
    let nextHeartStart = Number.POSITIVE_INFINITY;
    let emberTimer = 0;
    let scatterTimer = 0;
    let shimmerTimer = 0;
    let ambientHeartLaunch = 0;

    /** Geometry for the current mode: grand heart or reading-sized heart. */
    const heartGeometryFor = (currentMode: FireworksMode) => {
      const small = currentMode === "heartLetter";
      const portrait = height > width * 1.2; // phone in portrait orientation

      heartCenterX = width / 2;

      if (small) {
        // Reading-phase heart: tiny, tucked into the top 18% of the screen
        heartCenterY = height * 0.14;
      } else if (portrait) {
        // Grand heart on a phone: centre vertically higher so it clears
        // the envelope scene content sitting below it.
        heartCenterY = height * 0.28;
      } else {
        heartCenterY = height * 0.32;
      }

      // On portrait phones the heart must stay well inside the viewport
      // horizontally AND vertically. Use the narrower dimension as the cap.
      const heartWidthLimit = portrait
        ? Math.min(width * 0.82, height * 0.46)
        : width * 0.68;

      const targetWidth = small
        ? Math.min(width * 0.38, height * 0.28, 320)
        : Math.min(heartWidthLimit, 680);

      heartScale = targetWidth / 32;

      formationSeconds = small
        ? reducedMotion ? 1.8 : 1.2
        : reducedMotion ? 2.2 : 1.4;

      holdSeconds = small
        ? reducedMotion ? 2.8 : 3.6
        : reducedMotion ? 3.6 : 5.6;

      reformDelay = small ? (reducedMotion ? 3.4 : 3) : 3;
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(window.innerWidth || canvas.clientWidth, 1);
      height = Math.max(window.innerHeight || canvas.clientHeight, 1);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      // Recalculate device tier and budgets on resize.
      tier = getDeviceTier(width);
      maxSparks = tier === "low" ? 180 : tier === "mid" ? 320 : MAX_SPARKS;
      maxRockets = tier === "low" ? 4 : tier === "mid" ? 5 : MAX_ROCKETS;

      // Keep any live heart anchored to the current viewport.
      if (heartPhase !== "idle") {
        beginHeartFormation(clockRef.current);
      }
    };

    const budget = () => maxSparks - sparks.length;

    const launch = (
      cinematicChance = 0.18,
      anchor = false,
      targetX?: number,
      targetY?: number,
      anchorHue?: number
    ) => {
      if (rockets.length >= maxRockets) {
        return;
      }

      rockets.push({
        // On mobile keep rockets well within the visible column so they never
        // fly off-screen before exploding.
        x: anchor && targetX !== undefined
          ? targetX
          : width * (tier === "low" ? 0.1 + Math.random() * 0.8 : 0.06 + Math.random() * 0.88),
        y: height + 16,
        targetY:
          targetY !== undefined
            ? targetY
            : height * (tier === "low" ? 0.14 + Math.random() * 0.3 : 0.08 + Math.random() * 0.38),
        speed: height * (0.5 + Math.random() * 0.3),
        hueIndex: anchorHue ?? Math.floor(Math.random() * COLORS.length),
        cinematic: !anchor && !reducedMotion && tier === "high" && Math.random() < cinematicChance,
        anchor,
      });
    };

    const addSparks = (
      x: number,
      y: number,
      count: number,
      pattern: BurstPattern,
      colorA: string,
      colorB: string,
      scale: number,
      forceScale: number,
      delay = 0
    ) => {
      let room = Math.min(count, budget());

      if (reducedMotion) {
        room = Math.max(Math.floor(room * 0.45), 10);
      }

      const visual = scale * 1.9;
      const speedBoost = 1.35;

      for (let index = 0; index < room; index += 1) {
        let angle: number;
        let force: number;
        let radius: number;
        let maxLife: number;
        let flicker = Math.random() < 0.3;
        let gravity = 4.4;
        let trail = 0.5;
        let glow = 0.14;

        switch (pattern) {
          case "ring": {
            angle = (index / room) * Math.PI * 2;
            force = (2.6 + Math.random() * 0.4) * forceScale;
            radius = 1.4 + Math.random() * 2.3;
            maxLife = 1 + Math.random() * 1;
            break;
          }
          case "wideRing": {
            angle = (index / room) * Math.PI * 2 + Math.random() * 0.06;
            force = (4.2 + Math.random() * 0.6) * forceScale;
            radius = 1.6 + Math.random() * 2.6;
            maxLife = 1.1 + Math.random() * 1.1;
            trail = 0.6;
            break;
          }
          case "layered": {
            angle = (index / room) * Math.PI * 2 + Math.random() * 0.2;
            force = (index % 2 === 0 ? 4.6 : 2.4) * forceScale;
            radius = 1.6 + Math.random() * 2.6;
            maxLife = 1.1 + Math.random() * 1;
            break;
          }
          case "sparkle": {
            angle = Math.random() * Math.PI * 2;
            force = (1.1 + Math.random() * 3.2) * forceScale;
            radius = 1.2 + Math.random() * 2;
            maxLife = 0.9 + Math.random() * 0.9;
            flicker = true;
            break;
          }
          case "cinematic": {
            angle = Math.random() * Math.PI * 2;
            force = (1.8 + Math.random() * 4.2) * forceScale;
            radius = 1.7 + Math.random() * 2.8;
            maxLife = 1.3 + Math.random() * 1.3;
            gravity = 5;
            trail = 0.65;
            break;
          }
          case "hero": {
            angle = Math.random() * Math.PI * 2;
            force = (2.2 + Math.random() * 5) * forceScale;
            radius = 1.8 + Math.random() * 3;
            maxLife = 1.5 + Math.random() * 1.4;
            gravity = 4.8;
            trail = 0.7;
            glow = 0.2;
            break;
          }
          default: {
            angle = Math.random() * Math.PI * 2;
            force = (1.8 + Math.random() * 2.6) * forceScale;
            radius = 1.4 + Math.random() * 2.2;
            maxLife = 1 + Math.random() * 0.9;
            break;
          }
        }

        const speed = force * scale * speedBoost;

        sparks.push({
          x,
          y,
          prevX: x,
          prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: -delay,
          maxLife,
          radius: radius * visual,
          flicker,
          color: index % 3 === 0 ? colorB : colorA,
          gravity,
          trail,
          glow,
        });
      }

      // Bright center flashes for layered, cinematic and hero bursts.
      if (pattern === "cinematic" || pattern === "hero" || pattern === "layered") {
        const flashCount = pattern === "hero" ? 5 : 3;

        for (let index = 0; index < flashCount && budget() > 0; index += 1) {
          sparks.push({
            x,
            y,
            prevX: x,
            prevY: y,
            vx: 0,
            vy: 0,
            life: 0,
            maxLife: 0.22 + Math.random() * 0.16,
            radius: (9 + Math.random() * 8) * scale,
            flicker: false,
            color: "rgba(255, 247, 252, {a})",
            gravity: 0,
            trail: 0,
            glow: 0.5,
          });
        }
      }

      // Falling champagne-gold sparks; generous for hero bursts.
      const emberCount =
        pattern === "hero"
          ? Math.min(9 + Math.floor(Math.random() * 5), budget())
          : pattern === "cinematic" || pattern === "layered"
            ? Math.min(6 + Math.floor(Math.random() * 4), budget())
            : pattern === "sparkle"
              ? Math.min(3, budget())
              : 0;

      for (let index = 0; index < emberCount; index += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.7 + Math.random() * 1.2) * scale;

        sparks.push({
          x,
          y,
          prevX: x,
          prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.abs(Math.sin(angle)) * speed * 0.6 + 0.45,
          life: 0,
          maxLife: 1.7 + Math.random() * 1.3,
          radius: (1.1 + Math.random() * 1.2) * visual,
          flicker: true,
          color: GOLD,
          gravity: 7.5,
          trail: 0.75,
          glow: 0.18,
        });
      }
    };

    const explode = (rocket: Rocket) => {
      const scale = Math.max(width / 1280, 0.55);
      const colorA = COLORS[rocket.hueIndex];
      const colorB = pick(COLORS);

      // Use device tier (set at resize time) for all count decisions.
      const lo = tier === "low";
      const hi = tier === "high";

      if (rocket.anchor) {
        addSparks(
          rocket.x,
          rocket.targetY,
          lo ? 14 : hi ? 28 : 20,
          "wideRing",
          colorA,
          colorB,
          scale,
          0.9
        );
        return;
      }

      if (rocket.cinematic) {
        addSparks(
          rocket.x,
          rocket.targetY,
          lo ? 60 : hi ? 150 : 100,
          "hero",
          colorA,
          colorB,
          scale,
          1.4
        );
        addSparks(
          rocket.x,
          rocket.targetY,
          lo ? 20 : hi ? 44 : 30,
          "wideRing",
          colorB,
          colorA,
          scale,
          0.9,
          0.25
        );
        return;
      }

      const patterns: BurstPattern[] = [
        "ring",
        "wideRing",
        "scatter",
        "layered",
        "sparkle",
      ];
      const pattern = pick(patterns);

      const count = lo
        ? 32 + Math.floor(Math.random() * 14)
        : hi
          ? 74 + Math.floor(Math.random() * 46)
          : 50 + Math.floor(Math.random() * 24);

      addSparks(
        rocket.x,
        rocket.targetY,
        count,
        pattern,
        colorA,
        colorB,
        scale,
        0.9 + Math.random() * 0.6
      );
    };

    /** Builds the particle heart and launches rockets at arranged anchors. */
    const beginHeartFormation = (now: number) => {
      const currentMode = modeRef.current;
      heartGeometryFor(currentMode);

      const outlineCount = tier === "low" ? 34 : tier === "mid" ? 48 : 64;
      const interiorCount = tier === "low" ? 10 : tier === "mid" ? 16 : 22;

      heartPoints = [];

      const anchors: Array<{ x: number; y: number }> = [];
      const anchorsWanted = tier === "low" ? 5 : reducedMotion ? 5 : 9;

      for (let index = 0; index < outlineCount; index += 1) {
        const t = (index / outlineCount) * Math.PI * 2;
        const point = heartAt(t);

        const px = heartCenterX + point.x * heartScale;
        const py = heartCenterY - point.y * heartScale;

        heartPoints.push({
          px,
          py,
          appearDelay:
            (index / outlineCount) * (formationSeconds * 0.68) +
            Math.random() * 0.08,
          sparklePhase: Math.random() * Math.PI * 2,
          radius: 2.1 + Math.random() * 1.4,
          color: pick(HEART_COLORS),
        });

        if (
          anchors.length < anchorsWanted &&
          index % Math.max(1, Math.floor(outlineCount / anchorsWanted)) === 0
        ) {
          anchors.push({ x: px, y: py });
        }
      }

      for (let index = 0; index < interiorCount; index += 1) {
        const t = Math.random() * Math.PI * 2;
        const point = heartAt(t);
        const fill = 0.3 + Math.random() * 0.55;

        heartPoints.push({
          px: heartCenterX + point.x * heartScale * fill,
          py: heartCenterY - point.y * heartScale * fill,
          appearDelay: formationSeconds * 0.72 + Math.random() * 0.4,
          sparklePhase: Math.random() * Math.PI * 2,
          radius: 1.6 + Math.random() * 1.1,
          color: pick(HEART_COLORS),
        });
      }

      heartStartedAt = now;
      heartPhase = "forming";

      anchors.forEach((anchor) => {
        launch(
          0,
          true,
          anchor.x + (Math.random() - 0.5) * 30,
          anchor.y + (Math.random() - 0.5) * 26,
          Math.floor(Math.random() * HEART_COLORS.length) % COLORS.length
        );
      });

      launch(1);
    };

    const releaseHeart = (now: number) => {
      for (const point of heartPoints) {
        if (budget() <= 0) {
          break;
        }

        const dx = point.px - heartCenterX;
        const dy = point.py - heartCenterY;
        const length = Math.max(Math.hypot(dx, dy), 1);

        sparks.push({
          x: point.px,
          y: point.py,
          prevX: point.px,
          prevY: point.py,
          vx: (dx / length) * (0.9 + Math.random() * 1.6),
          vy: (dy / length) * (0.9 + Math.random() * 1.6) - 0.5,
          life: 0,
          maxLife: 1.6 + Math.random() * 0.9,
          radius: point.radius * 1.05,
          flicker: true,
          color: point.color,
          gravity: 5.5,
          trail: 0.7,
          glow: 0.2,
        });
      }

      heartPoints = [];
      heartPhase = "idle";
      nextHeartStart = now + reformDelay;

      // The main heart celebration has finished — the letter may now appear.
      if (modeRef.current === "heart" && !celebratedRef.current) {
        celebratedRef.current = true;
        onHeartCelebrated?.();
      }
    };

    const spawnHeartEmber = () => {
      if (heartPoints.length === 0 || budget() <= 0) {
        return;
      }

      const point = pick(heartPoints);

      sparks.push({
        x: point.px,
        y: point.py,
        prevX: point.px,
        prevY: point.py,
        vx: (Math.random() - 0.5) * 0.7,
        vy: 0.3 + Math.random() * 0.6,
        life: 0,
        maxLife: 1.5 + Math.random(),
        radius: 1.1 + Math.random() * 1.1,
        flicker: true,
        color: GOLD,
        gravity: 7.5,
        trail: 0.75,
        glow: 0.18,
      });
    };

    const spawnHeartScatter = () => {
      if (heartPoints.length === 0 || budget() <= 0) {
        return;
      }

      const point = pick(heartPoints);
      const angle = Math.random() * Math.PI * 2;

      sparks.push({
        x: point.px,
        y: point.py,
        prevX: point.px,
        prevY: point.py,
        vx: Math.cos(angle) * 1.9,
        vy: Math.sin(angle) * 1.9 - 0.6,
        life: 0,
        maxLife: 1 + Math.random() * 0.8,
        radius: 1.3 + Math.random() * 1.4,
        flicker: true,
        color: point.color,
        gravity: 5.5,
        trail: 0.6,
        glow: 0.18,
      });
    };

    /** Short shimmering streaks that glide off the assembled heart. */
    const spawnHeartShimmer = () => {
      if (heartPoints.length === 0 || budget() <= 0) {
        return;
      }

      const point = pick(heartPoints);
      const angle = Math.random() * Math.PI * 2;

      sparks.push({
        x: point.px,
        y: point.py,
        prevX: point.px,
        prevY: point.py,
        vx: Math.cos(angle) * 0.5,
        vy: Math.sin(angle) * 0.5 - 0.35,
        life: 0,
        maxLife: 0.4 + Math.random() * 0.35,
        radius: 0.9 + Math.random() * 0.9,
        flicker: true,
        color: pick(HEART_COLORS),
        gravity: 2.2,
        trail: 0.85,
        glow: 0.22,
      });
    };

    const updateHeartSequence = (clock: number, delta: number) => {
      const slowFactor = reducedMotion ? 2 : 1;
      const currentMode = modeRef.current;

      if (currentMode !== "heart" && currentMode !== "heartLetter") {
        if (heartPhase !== "idle") {
          heartPoints = [];
          heartPhase = "idle";
          nextHeartStart = Number.POSITIVE_INFINITY;
        }
        return;
      }

      switch (heartPhase) {
        case "idle": {
          if (!Number.isFinite(nextHeartStart)) {
            nextHeartStart = clock;
          }

          if (clock >= nextHeartStart) {
            beginHeartFormation(clock);
          }
          break;
        }
        case "forming": {
          if (clock - heartStartedAt >= formationSeconds) {
            heartPhase = "holding";
            heartHoldUntil = clock + holdSeconds;
          }
          break;
        }
        case "holding": {
          emberTimer -= delta;
          scatterTimer -= delta;
          shimmerTimer -= delta;
          ambientHeartLaunch -= delta;

          if (emberTimer <= 0) {
            spawnHeartEmber();
            emberTimer = (0.16 + Math.random() * 0.14) * slowFactor;
          }

          if (scatterTimer <= 0) {
            spawnHeartScatter();
            scatterTimer = (0.3 + Math.random() * 0.26) * slowFactor;
          }

          if (shimmerTimer <= 0) {
            spawnHeartShimmer();
            shimmerTimer = (0.07 + Math.random() * 0.07) * slowFactor;
          }

          if (ambientHeartLaunch <= 0 && rockets.length < MAX_ROCKETS) {
            launch(0.08);
            ambientHeartLaunch =
              (2.2 + Math.random() * 1.4) * (reducedMotion ? 1.8 : 1);
          }

          if (clock >= heartHoldUntil) {
            releaseHeart(clock);
          }
          break;
        }
        default: {
          break;
        }
      }
    };

    const drawHeart = (clock: number) => {
      const formed = clock - heartStartedAt;
      const breathe = 1 + (reducedMotion ? 0.012 : 0.045) * Math.sin(clock * 1.5);
      const wobble = reducedMotion ? 0.35 : 1.4;

      for (const point of heartPoints) {
        if (formed < point.appearDelay) {
          continue;
        }

        const wobbleX = Math.sin(clock * 2 + point.sparklePhase) * wobble;
        const wobbleY = Math.cos(clock * 1.7 + point.sparklePhase) * wobble;

        const x = heartCenterX + (point.px - heartCenterX) * breathe + wobbleX;
        const y = heartCenterY + (point.py - heartCenterY) * breathe + wobbleY;

        const twinkle =
          0.6 + 0.4 * Math.abs(Math.sin(clock * 3 + point.sparklePhase));

        // Layered halo for a luminous, dimensional glow.
        context.beginPath();
        context.fillStyle = paint(point.color, 0.1 * twinkle);
        context.arc(x, y, point.radius * 4.4, 0, Math.PI * 2);
        context.fill();

        context.beginPath();
        context.fillStyle = paint(point.color, 0.22 * twinkle);
        context.arc(x, y, point.radius * 2.6, 0, Math.PI * 2);
        context.fill();

        context.beginPath();
        context.fillStyle = paint(point.color, 0.95 * twinkle);
        context.arc(x, y, point.radius * 1.3, 0, Math.PI * 2);
        context.fill();

        if (twinkle > 0.92) {
          context.beginPath();
          context.strokeStyle = paint(point.color, 0.55 * twinkle);
          context.lineWidth = 1;
          context.moveTo(x - point.radius * 2.6, y);
          context.lineTo(x + point.radius * 2.6, y);
          context.moveTo(x, y - point.radius * 2.6);
          context.lineTo(x, y + point.radius * 2.6);
          context.stroke();
        }
      }
    };

    const tick = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      clockRef.current =
        (performance.now() - clockStartMs - clockPausedMs) / 1000;
      const clock = clockRef.current;

      if (width <= 0 || height <= 0 || canvas.width <= 0 || canvas.height <= 0) {
        resize();
      }

      context.clearRect(0, 0, width, height);

      // Additive blending makes rockets, bursts and the heart glow brightly
      // above the background photograph instead of mixing flatly into it.
      context.globalCompositeOperation = "lighter";

      if (modeRef.current === "opening") {
        launchTimer -= delta;

        if (launchTimer <= 0 && rockets.length < maxRockets) {
          launch();

          // Volleys from varied horizontal positions; limit simultaneous
          // rockets on low-tier devices to stay within budget.
          if (!reducedMotion && tier !== "low") {
            if (Math.random() < 0.5 && rockets.length < maxRockets) {
              launch(0.12);
            }

            if (tier === "high" && Math.random() < 0.2 && rockets.length < maxRockets) {
              launch(0.2);
            }
          }

          launchTimer = reducedMotion
            ? 1.7 + Math.random() * 1.1
            : tier === "low"
              ? 0.65 + Math.random() * 0.5
              : 0.25 + Math.random() * 0.4;
        }
      }

      updateHeartSequence(clock, delta);

      // Rockets with long luminous trails.
      for (let index = rockets.length - 1; index >= 0; index -= 1) {
        const rocket = rockets[index];
        rocket.y -= rocket.speed * delta;

        const trailLength = 132;
        const trailGradient = context.createLinearGradient(
          rocket.x,
          rocket.y,
          rocket.x,
          rocket.y + trailLength
        );
        trailGradient.addColorStop(0, paint(COLORS[rocket.hueIndex], 0.6));
        trailGradient.addColorStop(1, paint(COLORS[rocket.hueIndex], 0));

        context.beginPath();
        context.strokeStyle = trailGradient;
        context.lineWidth = rocket.cinematic || rocket.anchor ? 3.2 : 2.6;
        context.lineCap = "round";
        context.moveTo(rocket.x, rocket.y);
        context.lineTo(rocket.x, rocket.y + trailLength);
        context.stroke();

        context.beginPath();
        context.fillStyle = paint(COLORS[rocket.hueIndex], 0.95);
        context.arc(
          rocket.x,
          rocket.y,
          rocket.cinematic || rocket.anchor ? 3.6 : 3,
          0,
          Math.PI * 2
        );
        context.fill();

        if (rocket.y <= rocket.targetY) {
          explode(rocket);
          rockets.splice(index, 1);
        }
      }

      // Sparks with glowing halos and trail segments.
      for (let index = sparks.length - 1; index >= 0; index -= 1) {
        const spark = sparks[index];
        spark.life += delta;
        spark.prevX = spark.x;
        spark.prevY = spark.y;
        spark.vy += spark.gravity * delta;
        spark.vx *= 0.985;
        spark.vy *= 0.985;
        spark.x += spark.vx * delta * 60;
        spark.y += spark.vy * delta * 60;

        const progress = spark.life / spark.maxLife;

        if (progress >= 1) {
          sparks.splice(index, 1);
          continue;
        }

        if (spark.life < 0) {
          continue;
        }

        const alpha =
          (1 - progress) *
          (spark.flicker
            ? 0.4 + 0.6 * Math.abs(Math.sin(spark.life * 18))
            : 1);

        context.beginPath();
        context.strokeStyle = paint(spark.color, alpha * spark.trail);
        context.lineWidth = spark.radius * 1.05;
        context.lineCap = "round";
        context.moveTo(spark.prevX, spark.prevY);
        context.lineTo(spark.x, spark.y);
        context.stroke();

        if (spark.glow > 0) {
          context.beginPath();
          context.fillStyle = paint(spark.color, alpha * spark.glow);
          context.arc(spark.x, spark.y, spark.radius * 2.1, 0, Math.PI * 2);
          context.fill();
        }

        context.beginPath();
        context.fillStyle = paint(spark.color, alpha);
        context.arc(spark.x, spark.y, spark.radius, 0, Math.PI * 2);
        context.fill();
      }

      if (heartPhase === "forming" || heartPhase === "holding") {
        drawHeart(clock);
      }

      context.globalCompositeOperation = "source-over";

      frameId = window.requestAnimationFrame(tick);
    };

    resize();

    // Grand celebration begins the instant the website link is opened.
    // Initial volley: two on desktop/tablet, one on phones to avoid a burst
    // that immediately eats the entire mobile particle budget.
    launch(0.35);
    if (tier !== "low") {
      launch(0.2);
    }
    launchTimer = reducedMotion ? 1.4 : tier === "low" ? 0.9 : 0.55;

    frameId = window.requestAnimationFrame(tick);

    const onVisibility = () => {
      window.cancelAnimationFrame(frameId);

      if (document.hidden) {
        hiddenAtMs = performance.now();
      } else {
        if (hiddenAtMs > 0) {
          clockPausedMs += performance.now() - hiddenAtMs;
          hiddenAtMs = 0;
        }

        lastTime = performance.now();
        frameId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotionQuery.removeEventListener?.("change", onMotionPreferenceChange);
    };
  }, [onHeartCelebrated]);

  return <canvas ref={canvasRef} className="effects-canvas" aria-hidden="true" />;
}
