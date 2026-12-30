# 04 — TECHNICAL ARCHITECTURE

## 1. Purpose

This document defines the technical structure of the Happy New Year Bestie website.

The application must be organized, maintainable, responsive, and easy to customize.

Kiro is responsible for creating the actual source files and implementing the complete application. The folder structure below is a recommended architecture, not a requirement for the user to create files manually.

---

## 2. Application Architecture

Build the website as a **single-page React application**.

The experience consists of three connected visual scenes:

1. Intro Scene
2. Envelope Scene
3. Letter Scene

All scenes must exist within the same application. Do not create separate routes or pages.

### Scene Flow

```text
                  WEBSITE OPENS
                       |
                       v
                  INTRO SCENE
                       |
                       v
                 ENVELOPE SCENE
                       |
                Visitor clicks envelope
                       |
                       v
                  LETTER SCENE
                       |
                       v
                MESSAGE EXPERIENCE
```

### Scene 1 — Intro

Responsibilities:

- Display the midnight pink atmospheric background.
- Show the main greeting: "Happy New Year, Bestie!"
- Display cinematic entrance animations.
- Activate fireworks only when the visitor's local date is January 1.
- Transition naturally into the envelope presentation.

### Scene 2 — Envelope

Responsibilities:

- Present the elegant interactive envelope.
- Display the supporting text:
  "A little something from my heart..."
- Display the instruction:
  "A message awaits you. Click to read."
- Support hover, focus, and click interactions.
- Trigger the envelope-opening animation when clicked.
- Transition into the letter scene after the opening animation.

### Scene 3 — Letter

Responsibilities:

- Display the opened envelope and revealed letter.
- Present the heartfelt personal message.
- Use readable typography and comfortable spacing.
- Support scrolling when the message exceeds the available screen height.
- Maintain the premium pink midnight visual identity.

---

## 3. Recommended Project Structure

Kiro should create and organize the source code approximately as follows:

```text
Happy-New-Year-Bestie/
│
├── kiro/
│   ├── 00_PROJECT_BRIEF.md
│   ├── 01_DESIGN_SYSTEM.md
│   ├── 02_TECH_STACK.md
│   ├── 03_ANIMATION_AND_EFFECTS.md
│   ├── 04_TECHNICAL_ARCHITECTURE.md
│   ├── 05_IMPLEMENTATION_RULES.md
│   │
│   └── skills/
│       └── FRONTEND_SKILL.md
│
├── public/
│   ├── fonts/
│   └── images/
│
├── src/
│   ├── app/
│   │   └── App.tsx
│   │
│   ├── components/
│   │   ├── scenes/
│   │   │   ├── IntroScene.tsx
│   │   │   ├── EnvelopeScene.tsx
│   │   │   └── LetterScene.tsx
│   │   │
│   │   ├── envelope/
│   │   │   └── InteractiveEnvelope.tsx
│   │   │
│   │   └── effects/
│   │       ├── AmbientBackground.tsx
│   │       ├── AmbientParticles.tsx
│   │       └── FireworksCanvas.tsx
│   │
│   ├── content/
│   │   └── message.ts
│   │
│   ├── hooks/
│   │   └── useNewYearDate.ts
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   └── tokens.css
│   │
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

Kiro may adjust this structure when necessary. Avoid creating unnecessary files or components just to follow the diagram exactly.

---

## 4. Scene State Management

Use React state to control the visitor's current experience.

Recommended scene identifiers:

```typescript
type Scene = "intro" | "envelope" | "letter";
```

The main application should manage the active scene.

### Required Behavior

- The website starts with the intro scene.
- The envelope scene becomes available after the introductory presentation.
- Clicking the envelope starts its opening animation.
- The letter scene appears after the envelope animation completes.
- Repeated clicks must not trigger overlapping opening animations.
- Scene transitions must feel smooth and intentional.

Use animation completion callbacks where appropriate rather than relying on arbitrary delays for important transitions.

Do not reload the entire website when moving between scenes.

---

## 5. Personal Message Management

The personal letter must be stored separately from the visual components.

Create:

`src/content/message.ts`

Recommended structure:

```typescript
export const newYearMessage = {
  greeting: "To my dearest bestie,",

  paragraphs: [
    "Your heartfelt opening message goes here.",

    "Your next paragraph goes here.",

    "Your final paragraph goes here."
  ],

  closing: "With love,",

  signature: "Your Best Friend"
};
```

### Requirements

- Use placeholder content until the actual personal message is provided.
- Make the message easy to edit without changing the animation components.
- Preserve paragraph breaks.
- Maintain comfortable line height and readable text width.
- Do not hardcode the entire letter inside `LetterScene.tsx`.
- Do not use a database or external content service.

The final message must be easy to replace later.

---

## 6. New Year Date Detection

Create:

`src/hooks/useNewYearDate.ts`

The website must determine whether January 1 has arrived according to the visitor's local device date.

Recommended logic:

```typescript
export function isJanuaryFirst(): boolean {
  const today = new Date();

  return (
    today.getMonth() === 0 &&
    today.getDate() === 1
  );
}
```

### Fireworks Rules

- January 1: Fireworks are enabled.
- Every other date: Fireworks are disabled.
- The greeting and envelope remain available throughout the year.
- The letter must remain accessible throughout the year.
- Do not use a fixed timezone.
- Do not use the developer's timezone as the visitor's date.
- Do not make the entire website dependent on fireworks.

Fireworks should be controlled independently from the main scene state.

---

## 7. Fireworks Component Architecture

Create:

`src/components/effects/FireworksCanvas.tsx`

Responsibilities:

- Render fireworks using HTML5 Canvas.
- Support multiple firework colors within the pink, purple, champagne, and soft white palette.
- Produce varied particle patterns.
- Handle animation continuously while active.
- Resize correctly with the viewport.
- Clean up animation frames and event listeners.
- Avoid blocking visitor interactions.

### Performance Requirements

- Use `requestAnimationFrame`.
- Limit particle counts appropriately.
- Account for device pixel ratio.
- Pause or reduce animation when the page is hidden.
- Disable fireworks when the local date is not January 1.
- Respect the visitor's reduced-motion preference.

The canvas must use:

```css
pointer-events: none;
```

It must never block the envelope or other interactive elements.

---

## 8. Envelope Component Architecture

Create:

`src/components/envelope/InteractiveEnvelope.tsx`

This component owns the envelope's visual and interactive behavior.

### Responsibilities

- Render the envelope.
- Render the flap and letter.
- Handle hover and focus effects.
- Handle click activation.
- Trigger the opening animation.
- Notify the parent when the opening animation finishes.

### Interaction Requirements

The envelope must:

- Be accessible using a keyboard.
- Have a clear interactive state.
- Prevent multiple opening triggers.
- Provide visible hover and focus feedback.
- Work on touchscreens without depending on hover.

The envelope should look like a designed physical object, not a basic flat rectangle.

---

## 9. Background and Visual Effects

Create reusable background and effect components where appropriate.

### AmbientBackground

Responsible for:

- Midnight pink and purple gradients.
- Soft atmospheric lighting.
- Subtle glow effects.
- Consistent background appearance across scenes.

### AmbientParticles

Responsible for:

- Floating light particles.
- Subtle atmospheric movement.
- Gentle visual depth.

### Layering

Maintain a clear visual hierarchy:

```text
Highest Layer
    Letter / Envelope Interaction
    Greeting and Supporting Text
    Fireworks and Decorative Particles
    Ambient Lighting
    Main Background
Lowest Layer
```

Decorative effects must never interfere with text readability or interaction.

---

## 10. Responsive Architecture

The application must adapt to:

- Mobile phones.
- Tablets.
- Laptops.
- Desktop monitors.

### Mobile Requirements

- Keep the envelope centered and fully visible.
- Prevent horizontal scrolling.
- Keep important text readable.
- Allow the letter to scroll naturally.
- Scale animations and particles appropriately.
- Keep interactive elements easy to tap.

### Desktop Requirements

- Use balanced negative space.
- Maintain elegant proportions.
- Avoid excessively stretched content.
- Use cinematic composition without sacrificing readability.

The experience must remain visually intentional at every supported screen size.

---

## 11. Accessibility Architecture

Implement:

- Semantic HTML.
- Accessible button interactions.
- Keyboard navigation.
- Visible focus states.
- Appropriate text contrast.
- Descriptive document title.
- Reduced-motion support.

When reduced motion is enabled:

- Avoid excessive movement.
- Reduce particle activity.
- Simplify envelope transitions.
- Disable or significantly simplify fireworks.
- Preserve the complete visitor experience.

---

## 12. Error Prevention and Cleanup

Kiro must ensure:

- Canvas animation loops are cleaned up.
- Event listeners are removed when components unmount.
- Animation callbacks cannot trigger duplicate scene changes.
- Components do not produce React key warnings.
- No unnecessary re-render loops occur.
- No missing asset references remain.
- No broken interactions exist.

Do not leave unused components, abandoned code, or unnecessary dependencies.

---

## 13. Final Architecture Principle

The website must be simple internally but premium externally.

Use reusable components where they provide real value.

Do not introduce:

- Unnecessary routing.
- Backend services.
- Database systems.
- Authentication.
- Complex state management libraries.
- Unnecessary API integrations.

The final result must remain a complete, functional, single-page greeting experience with three connected scenes, beautiful animation, and a personal letter.

**Architecture priority: simplicity, maintainability, performance, accessibility, and visual quality.**