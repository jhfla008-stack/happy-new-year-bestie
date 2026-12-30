import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import AmbientBackground from "../components/effects/AmbientBackground";
import AmbientParticles from "../components/effects/AmbientParticles";
import FireworksCanvas, {
  type FireworksMode,
} from "../components/effects/FireworksCanvas";
import IntroScene from "../components/scenes/IntroScene";
import EnvelopeScene from "../components/scenes/EnvelopeScene";
import LetterScene from "../components/scenes/LetterScene";

export type Scene = "intro" | "envelope" | "letter";

export default function App() {
  const [scene, setScene] = useState<Scene>("intro");
  // Grand fireworks run from page load; the heart sequence begins only when
  // the envelope invitation is activated and the letter follows the main
  // heart celebration rather than covering it.
  const [heartFireworks, setHeartFireworks] = useState(false);
  const letterFallbackTimer = useRef<number | null>(null);

  const fireworksMode: FireworksMode = heartFireworks
    ? scene === "letter"
      ? "heartLetter"
      : "heart"
    : "opening";

  const enterEnvelopeScene = useCallback(() => {
    setScene((current) => (current === "intro" ? "envelope" : current));
  }, []);

  const startHeartFireworks = useCallback(() => {
    setHeartFireworks(true);

    // Safety net: the letter must appear even if a celebration callback is
    // somehow missed. Long enough to never cut the heart short.
    letterFallbackTimer.current = window.setTimeout(() => {
      setScene((current) => (current === "envelope" ? "letter" : current));
    }, 10_000);
  }, []);

  /** Fired when the main heart finishes shimmering and releases its sparks. */
  const enterLetterScene = useCallback(() => {
    if (letterFallbackTimer.current !== null) {
      window.clearTimeout(letterFallbackTimer.current);
      letterFallbackTimer.current = null;
    }

    setScene((current) => (current === "envelope" ? "letter" : current));
  }, []);

  useEffect(
    () => () => {
      if (letterFallbackTimer.current !== null) {
        window.clearTimeout(letterFallbackTimer.current);
      }
    },
    []
  );

  return (
    <div className="stage">
      <AmbientBackground />

      {/* Layered above the background photograph, below every scene. */}
      <FireworksCanvas mode={fireworksMode} onHeartCelebrated={enterLetterScene} />

      <AmbientParticles dimmed={scene === "letter"} />

      <AnimatePresence mode="wait">
        {scene === "intro" && (
          <IntroScene key="intro" onContinue={enterEnvelopeScene} />
        )}

        {scene === "envelope" && (
          <EnvelopeScene key="envelope" onActivated={startHeartFireworks} />
        )}

        {scene === "letter" && <LetterScene key="letter" />}
      </AnimatePresence>
    </div>
  );
}
