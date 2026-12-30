import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Sparkles } from "lucide-react";
import InteractiveEnvelope from "../envelope/InteractiveEnvelope";

interface EnvelopeSceneProps {
  /** Fired the instant the visitor clicks (or activates) the envelope. */
  onActivated: () => void;
}

/**
 * Scene 2 — the interactive envelope. Supporting copy, the dimensional
 * envelope, and the invitation to read the message.
 */
export default function EnvelopeScene({
  onActivated,
}: EnvelopeSceneProps) {
  const reducedMotion = useReducedMotion();
  const [opening, setOpening] = useState(false);

  const handleActivate = () => {
    if (opening) {
      return;
    }

    setOpening(true);

    // Launch the fireworks celebration together with the opening animation.
    onActivated();
  };

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: reducedMotion ? 8 : 22 },
    animate: opening
      ? { opacity: 0, y: reducedMotion ? 0 : -14 }
      : { opacity: 1, y: 0 },
    transition: {
      delay: opening ? 0 : delay,
      duration: reducedMotion ? 0.3 : opening ? 0.5 : 0.95,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <motion.section
      className="scene"
      role="region"
      aria-label="A message for you"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.97 }}
      transition={{ duration: reducedMotion ? 0.25 : 0.6, ease: [0.65, 0, 0.35, 1] }}
    >
      <motion.h2 className="support-text" {...fade(0.1)}>
        A little something from my heart...
      </motion.h2>

      {/* The envelope stays open here while the heart celebration completes;
          the letter scene is entered from the coordinated heart callback. */}
      <InteractiveEnvelope opening={opening} onActivate={handleActivate} />

      <motion.p className="instruction-text" {...fade(0.85)}>
        A message awaits you. Click to read.
      </motion.p>

      {/* Explicit invitation so the gift is never opened accidentally. */}
      <motion.div className="invite-wrap" {...fade(1.05)}>
        <button
          type="button"
          className="invite-btn"
          onClick={handleActivate}
          disabled={opening}
        >
          <Sparkles size={16} strokeWidth={1.75} aria-hidden />
          Open Your Surprise
        </button>
      </motion.div>
    </motion.section>
  );
}
