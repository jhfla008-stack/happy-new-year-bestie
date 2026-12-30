import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Heart } from "lucide-react";

interface InteractiveEnvelopeProps {
  opening: boolean;
  onActivate: () => void;
  /** Optional completion hook; the envelope stays open once animated. */
  onOpened?: () => void;
}

/**
 * A dimensional letter envelope built from layered CSS shapes: paper pocket,
 * folded front panel, triangular flap hinged at its top edge, and a champagne
 * wax seal. Clicking (or activating with a keyboard) rotates the flap open,
 * releases the seal, and raises the folded letter out of the pocket.
 */
export default function InteractiveEnvelope({
  opening,
  onActivate,
  onOpened,
}: InteractiveEnvelopeProps) {
  const reducedMotion = useReducedMotion();
  const [engaged, setEngaged] = useState(false);
  const notifiedRef = useRef(false);

  const engagedState = engaged || opening;

  const handleNoteAnimationComplete = () => {
    if (opening && !notifiedRef.current) {
      notifiedRef.current = true;
      onOpened?.();
    }
  };

  return (
    <motion.div
      className="envelope-float"
      initial={{ opacity: 0, y: 46, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: reducedMotion ? 0.3 : 1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        animate={
          reducedMotion || opening
            ? undefined
            : { y: [0, -10, 0], rotate: [-0.5, 0.5, -0.5] }
        }
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.button
          type="button"
          className="envelope"
          aria-label="Open your New Year letter"
          disabled={opening}
          onClick={onActivate}
          onMouseEnter={() => setEngaged(true)}
          onMouseLeave={() => setEngaged(false)}
          onFocus={() => setEngaged(true)}
          onBlur={() => setEngaged(false)}
          animate={{
            scale: engagedState && !reducedMotion && !opening ? 1.045 : 1,
          }}
          whileTap={reducedMotion || opening ? undefined : { scale: 0.97 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.28, ease: "easeOut" }}
        >
          <div className="envelope-glow" style={{ opacity: engagedState ? 1 : 0.55 }} />

          <div className="envelope-body">
            <div className="envelope-back" />

            <motion.div
              className={`envelope-note${opening ? " envelope-note--lift" : ""}`}
              initial={{ y: "8%", opacity: 0 }}
              animate={
                opening
                  ? { y: "-72%", opacity: 1, scale: 1.02 }
                  : { y: "8%", opacity: 0, scale: 1 }
              }
              transition={{
                delay: reducedMotion ? 0.05 : 0.62,
                duration: reducedMotion ? 0.25 : 1.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              onAnimationComplete={handleNoteAnimationComplete}
            >
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: "18%",
                  textAlign: "center",
                  fontFamily: "var(--font-hand)",
                  fontSize: "clamp(1.1rem, 4vw, 1.5rem)",
                  color: "var(--color-muted-rose)",
                }}
              >
                for you
              </span>
            </motion.div>

            <div className="envelope-front">
              <div className="envelope-front__edge" />
            </div>

            <motion.div
              className="envelope-flap"
              initial={false}
              animate={{ rotateX: opening ? 180 : 0 }}
              transition={{
                delay: reducedMotion ? 0 : 0.12,
                duration: reducedMotion ? 0.25 : 1.15,
                ease: [0.65, 0, 0.35, 1],
              }}
            />

            <motion.div
              className="envelope-seal"
              initial={false}
              animate={{
                opacity: opening ? 0 : 1,
                scale: opening ? 0.4 : 1,
                rotate: opening ? -18 : 0,
              }}
              transition={{
                duration: reducedMotion ? 0.2 : 0.42,
                ease: [0.65, 0, 0.35, 1],
              }}
            >
              <Heart size="42%" strokeWidth={1.75} fill="currentColor" aria-hidden />
            </motion.div>
          </div>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
