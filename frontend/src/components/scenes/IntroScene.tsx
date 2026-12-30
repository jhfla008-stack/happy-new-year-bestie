import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Sparkles } from "lucide-react";

interface IntroSceneProps {
  onContinue: () => void;
}

/**
 * Scene 1 — cinematic greeting. The midnight atmosphere fades in, the display
 * typography rises into place, and the scene hands over to the envelope
 * automatically or whenever the visitor taps / presses a key.
 */
export default function IntroScene({ onContinue }: IntroSceneProps) {
  const reducedMotion = useReducedMotion();
  const advancedRef = useRef(false);

  const advance = () => {
    if (advancedRef.current) {
      return;
    }

    advancedRef.current = true;
    onContinue();
  };

  useEffect(() => {
    const autoAdvance = window.setTimeout(advance, reducedMotion ? 2600 : 5400);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " " || event.key === "ArrowRight") {
        advance();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(autoAdvance);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reducedMotion]);

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reducedMotion ? 10 : 28, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: {
      delay,
      duration: reducedMotion ? 0.35 : 1.15,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <motion.section
      className="scene scene--intro"
      role="region"
      aria-label="New Year greeting"
      onClick={advance}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: reducedMotion ? 0 : -26 }}
      transition={{ duration: reducedMotion ? 0.3 : 0.75, ease: [0.65, 0, 0.35, 1] }}
    >
      <motion.p
        className="instruction-text"
        style={{ color: "var(--color-champagne)" }}
        {...rise(0.35)}
      >
        Under a pink midnight sky
      </motion.p>

      <h1 className="display-title title-greeting">
        <motion.span style={{ display: "block" }} {...rise(0.6)}>
          Happy New Year,
        </motion.span>
        <motion.span
          {...rise(0.95)}
          style={{
            display: "block",
            fontStyle: "italic",
            fontWeight: 500,
          }}
        >
          Bestie!
        </motion.span>
      </h1>

      <motion.div className="gold-rule" {...rise(1.35)}>
        <Sparkles size={16} strokeWidth={1.5} aria-hidden />
      </motion.div>

      <motion.p className="support-text" {...rise(1.55)}>
        Another year of us — louder laughs, softer days,
        <br className="hidden sm:block" /> and dreams worth chasing together.
      </motion.p>

      <motion.p
        className="instruction-text"
        {...rise(2.1)}
        animate={
          reducedMotion
            ? { opacity: 1 }
            : { opacity: [0.45, 1, 0.45] }
        }
        transition={
          reducedMotion
            ? { delay: 2.1, duration: 0.35 }
            : { delay: 2.1, duration: 2.6, repeat: Infinity, ease: "easeInOut" }
        }
      >
        Tap anywhere to continue
      </motion.p>
    </motion.section>
  );
}
