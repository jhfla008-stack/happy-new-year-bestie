import { motion, useReducedMotion } from "motion/react";
import { Heart } from "lucide-react";
import { newYearMessage } from "../../content/message";

/**
 * Scene 3 — the personal letter. Ivory paper rises from the celebration and
 * unfolds into a calm, beautiful keepsake. All copy lives in
 * src/content/message.ts — only edit that file to change the letter.
 */
export default function LetterScene() {
  const reducedMotion = useReducedMotion();
  const year = new Date().getFullYear();

  const unfold = (delay: number) => ({
    initial: {
      opacity: 0,
      y: reducedMotion ? 10 : 52,
      scale: reducedMotion ? 1 : 0.94,
    },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: {
      delay,
      duration: reducedMotion ? 0.3 : 1.1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <motion.section
      className="scene scene--letter"
      role="region"
      aria-label="Your personal New Year letter"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: reducedMotion ? 0.2 : 0.55,
        ease: [0.65, 0, 0.35, 1],
      }}
    >
      <div className="letter-scroll">
        <motion.article
          className="letter-paper"
          {...unfold(0.1)}
          style={{ transformOrigin: "50% 28%" }}
        >
          {/* Wax-seal stamp — top-right corner */}
          <div className="letter-stamp" aria-hidden>
            <Heart size="44%" strokeWidth={1.5} fill="currentColor" />
          </div>

          {/* Pulsing corner heart accents (CSS-only, pointer-events:none) */}
          <div className="letter-corner-hearts" aria-hidden />

          {/* Date chip */}
          <motion.span className="letter-date" {...unfold(0.42)}>
            Happy New Year — {year}
          </motion.span>

          {/* Greeting in Caveat handwriting */}
          <motion.h2 className="letter-heading" {...unfold(0.52)}>
            {newYearMessage.greeting}
          </motion.h2>

          {/* Thin champagne rule separating greeting from body */}
          <motion.hr
            className="letter-heading-rule"
            aria-hidden
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              delay: 0.7,
              duration: reducedMotion ? 0.2 : 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: "0% 50%" }}
          />

          {/* Body paragraphs — staggered entrance */}
          {newYearMessage.paragraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              className="letter-paragraph"
              {...unfold(0.72 + index * 0.1)}
            >
              {paragraph}
            </motion.p>
          ))}

          {/* Closing */}
          <motion.p className="letter-closing" {...unfold(1.72)}>
            {newYearMessage.closing}
          </motion.p>

          {/* Signature */}
          <motion.p className="letter-signature" {...unfold(1.84)}>
            {newYearMessage.signature}
          </motion.p>

          {/* Closing ornament — tiny hearts + horizontal rule */}
          <motion.div
            className="letter-ornament"
            aria-hidden
            {...unfold(1.98)}
          >
            <svg
              width="140"
              height="16"
              viewBox="0 0 140 16"
              fill="none"
              aria-hidden
            >
              <path
                d="M0 8 H52"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.55"
              />
              {/* Centre heart */}
              <path
                d="M70 4 C70 4 65 0 62 3 C59 6 62 10 70 14 C78 10 81 6 78 3 C75 0 70 4 70 4Z"
                fill="currentColor"
                opacity="0.6"
              />
              <path
                d="M88 8 H140"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.55"
              />
            </svg>
          </motion.div>
        </motion.article>
      </div>
    </motion.section>
  );
}
