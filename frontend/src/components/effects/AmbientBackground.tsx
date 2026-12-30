import StarfieldCanvas from "./StarfieldCanvas";

/**
 * Full layered sky — bottom to top:
 *
 * 1. bg-photo      – the uploaded pink midnight sky image (cover, fixed)
 * 2. bg-cloud-*    – three CSS pseudo-cloud layers that slowly drift left at
 *                    different speeds to create a subtle parallax effect;
 *                    each is a blurred, semi-transparent gradient blob whose
 *                    shape echoes the pink-magenta cloud masses in the photo
 * 3. bg-shimmer    – a large, very slow breathing glow that makes the sky
 *                    feel alive without overwhelming the photo
 * 4. bg-shade      – the readability darkening gradient
 * 5. bg-base       – pink/purple ambient glows that drift over the photo
 * 6. <StarfieldCanvas> – twinkling stars and drifting sparkle particles
 * 7. bg-vignette   – edge darkening to frame the content
 *
 * Fireworks canvas (z-index 20) and scenes (z-index 30) live above all this.
 */
export default function AmbientBackground() {
  return (
    <>
      {/* Layer 1 — base photograph */}
      <div className="bg-layer bg-photo" aria-hidden="true" />

      {/* Layer 2 — drifting cloud parallax (three speeds, three regions) */}
      <div className="bg-layer bg-clouds" aria-hidden="true">
        <div className="bg-cloud bg-cloud--slow" />
        <div className="bg-cloud bg-cloud--mid" />
        <div className="bg-cloud bg-cloud--fast" />
      </div>

      {/* Layer 3 — atmospheric shimmer */}
      <div className="bg-layer bg-shimmer" aria-hidden="true" />

      {/* Layer 4 — readability shade */}
      <div className="bg-layer bg-shade" aria-hidden="true" />

      {/* Layer 5 — pink/purple ambient glows */}
      <div className="bg-layer bg-base" aria-hidden="true">
        <div className="bg-glow bg-glow--pink" />
        <div className="bg-glow bg-glow--violet" />
        <div className="bg-glow bg-glow--gold" />
      </div>

      {/* Layer 6 — twinkling stars and drifting sparkles */}
      <StarfieldCanvas />

      {/* Layer 7 — edge vignette */}
      <div className="bg-layer bg-vignette" aria-hidden="true" />
    </>
  );
}
