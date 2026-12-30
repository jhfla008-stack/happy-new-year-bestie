# 03-ANIMATION AND EFFECTS
## Cinematic Motion, Fireworks and Interactive Experience

**Animation Direction:** Cinematic Luxury  
**Motion Style:** Smooth, Fluid, Elegant and Atmospheric  
**Primary Library:** Motion for React  
**Visual Effects:** HTML5 Canvas + CSS  
**Performance Priority:** Smooth and Responsive

---

# 1. ANIMATION PHILOSOPHY

Animation is a core part of the website's identity.

The experience must feel like a premium digital New Year surprise.

Every animation must have a purpose.

The motion design must communicate:

- Celebration.
- Anticipation.
- Discovery.
- Interaction.
- Emotional connection.

Avoid excessive movement, distracting effects, aggressive flashing, and unnecessary transitions.

Use natural easing, coordinated timing, and carefully layered movement.

# 2. GLOBAL ATMOSPHERIC EFFECTS

Create a consistent animated midnight atmosphere throughout the experience.

## Background Effects

Implement:

- Deep pink and purple gradient atmosphere.
- Subtle animated ambient lighting.
- Soft blurred light elements.
- Slowly moving decorative glow.
- Small floating particles.
- Occasional sparkling highlights.

## Particle Effects

Particles must:

- Move naturally.
- Have varying sizes.
- Use different opacity levels.
- Fade smoothly.
- Move at different speeds.
- Remain subtle behind the main content.

Use pink, lavender, champagne-gold, and soft-white tones.

Do not allow particles to interfere with text readability or interaction.

# 3. SCENE 01 — CINEMATIC NEW YEAR INTRODUCTION

The opening scene must immediately establish the celebration atmosphere.

## Entrance Sequence

Recommended choreography:

1. Fade in the midnight background.
2. Introduce soft ambient lighting.
3. Reveal subtle floating particles.
4. Bring in the greeting typography.
5. Start the fireworks celebration when the date condition is satisfied.

Use coordinated transitions rather than showing every effect simultaneously.

## Greeting Animation

Text:

"Happy New Year, Bestie!"

Animation requirements:

- Smooth opacity entrance.
- Subtle upward movement.
- Elegant scale transition.
- Soft pink or champagne glow.
- Refined text appearance.
- Optional subtle letter-by-letter reveal.

The greeting must remain the primary visual focus.

Avoid excessive bouncing or aggressive text movement.

## Fireworks System

Implement custom particle-based fireworks using HTML5 Canvas.

### Firework Launch

- Small glowing projectile.
- Smooth upward movement.
- Subtle trail.
- Controlled launch frequency.

### Explosion

- Circular or naturally varied particle bursts.
- Multiple particle directions.
- Different burst sizes.
- Pink, purple, champagne-gold, and white particles.

### Particle Behavior

- Natural outward movement.
- Gradual gravity influence.
- Smooth fading.
- Controlled lifespan.
- Subtle trails.

### Firework Variation

Create a variety of burst patterns:

- Classic circular burst.
- Soft scattered burst.
- Multi-layer burst.
- Delicate sparkling burst.

Avoid making every explosion identical.

### Fireworks Date Condition

Fireworks must activate only when the visitor's local date is January 1.

Outside January 1:

- Keep the greeting visible.
- Preserve the background atmosphere.
- Keep the envelope and letter experience functional.
- Do not display the active fireworks celebration.

Do not use a continuously running fireworks animation outside the specified date.

### Performance

- Use requestAnimationFrame.
- Limit particle counts.
- Avoid excessive simultaneous explosions.
- Resize the canvas correctly.
- Account for device pixel ratio.
- Stop animation when unnecessary.
- Clean up resources properly.

# 4. SCENE 02 — INTERACTIVE ENVELOPE

The envelope must feel like a floating premium digital gift.

## Entrance Animation

When the envelope scene becomes active:

1. Fade in the surrounding atmosphere.
2. Reveal the envelope with a subtle upward movement.
3. Introduce a soft glow.
4. Start its gentle floating motion.

## Floating Animation

The envelope should have:

- Gentle vertical movement.
- Very subtle rotation.
- Soft shadow changes.
- Controlled glowing highlights.

The motion must be slow and elegant.

Avoid exaggerated floating or spinning.

## Hover Interaction

When the visitor hovers over the envelope:

- Slightly increase its scale.
- Strengthen its glow.
- Introduce subtle visual feedback.
- Make the interaction feel responsive.

On touch devices, provide appropriate tap feedback instead of depending on hover.

## Click Interaction

When clicked:

1. Prevent repeated activation.
2. Begin the opening sequence.
3. Animate the envelope flap.
4. Reveal the letter.
5. Transition into the letter scene.

The animation must feel like opening a real gift.

# 5. ENVELOPE OPENING ANIMATION

Create a convincing layered envelope opening effect.

Required animation stages:

1. Envelope remains centered.
2. The flap begins rotating upward.
3. The wax seal or decorative center responds naturally.
4. A letter becomes visible inside.
5. The letter gently rises from the envelope.
6. The letter transitions into the reading presentation.

Use correct layering and transform origins.

The flap must visually rotate from the correct hinge position.

Avoid flat opacity-only transitions that make the envelope look like a disappearing image.

Use perspective and 3D transforms when appropriate.

# 6. SCENE 03 — PERSONAL LETTER REVEAL

The letter reveal must feel emotional and deliberate.

## Reveal Animation

1. The letter emerges from the envelope.
2. The paper moves gently into its final position.
3. The letter unfolds or reveals its content.
4. The message fades into readability.
5. The final reading layout settles smoothly.

Use a combination of:

- Transform.
- Opacity.
- Controlled scale.
- Height or clip-path transitions when appropriate.

Avoid overly complicated animation sequences that affect readability.

## Letter Atmosphere

Add subtle effects:

- Warm paper lighting.
- Soft paper shadow.
- Delicate ambient highlights.
- Very subtle decorative sparkles outside the reading area.

Keep the letter visually calm.

The personal message must always be more important than the decoration.

# 7. MICRO-INTERACTIONS

Implement refined interaction feedback.

Required:

- Envelope hover feedback.
- Envelope click feedback.
- Button hover and active states when buttons exist.
- Smooth focus transitions.
- Gentle visual feedback for interactive elements.

Micro-interactions should feel responsive without being distracting.

# 8. TRANSITION SYSTEM

All scene transitions must share a consistent motion language.

Use:

- Smooth easing.
- Controlled opacity transitions.
- Subtle directional movement.
- Coordinated animation durations.

Suggested timing ranges:

| Interaction | Duration |
|---|---:|
| Ambient appearance | 1000–1800ms |
| Greeting entrance | 900–1400ms |
| Envelope entrance | 700–1100ms |
| Hover feedback | 180–350ms |
| Envelope opening | 900–1500ms |
| Letter reveal | 1000–1800ms |
| Scene transition | 500–900ms |

These values are design guidance, not rigid requirements.

Adjust timing to ensure that the full experience feels natural.

# 9. ANIMATION PERFORMANCE

All effects must be optimized.

Requirements:

- Avoid unnecessary re-renders.
- Avoid excessive particle counts.
- Use transforms and opacity where practical.
- Use Canvas for particle-heavy effects.
- Clean up animation loops.
- Avoid memory leaks.
- Reduce effect intensity on lower-powered devices.
- Avoid unnecessary continuous animations.

Maintain a smooth experience on modern mobile devices.

# 10. ACCESSIBILITY AND REDUCED MOTION

Respect the user's reduced-motion preference.

When reduced motion is enabled:

- Disable unnecessary floating movement.
- Reduce or simplify particle effects.
- Replace elaborate transitions with simple fades.
- Preserve all interactions.
- Keep the envelope usable.
- Keep the letter fully accessible.

Never make essential information dependent on animation.

# 11. FINAL ANIMATION QUALITY STANDARD

The completed experience must contain:

- Cinematic opening.
- Atmospheric lighting.
- Elegant animated typography.
- Date-controlled fireworks.
- Subtle floating particles.
- Dimensional envelope.
- Convincing envelope opening.
- Beautiful letter reveal.
- Refined micro-interactions.
- Smooth transitions.

The final animation experience must feel intentional, premium, fluid, and emotionally engaging.

Do not use animation merely to make the page busy.

Every effect must improve the atmosphere or the interaction.