# 02 — TECH STACK
## Frontend Technology and Development Standards

**Architecture:** Frontend-Only  
**Framework:** React  
**Build Tool:** Vite  
**Language:** TypeScript  
**Styling:** Tailwind CSS + Custom CSS  
**Animation:** Motion for React  
**Visual Effects:** HTML5 Canvas + CSS  
**Icons:** Lucide React  
**Deployment:** Vercel

---

# 1. TECHNOLOGY OBJECTIVE

Build a lightweight, modern, responsive, and highly interactive one-page website.

The selected technologies must support:

- Premium visual presentation.
- Smooth cinematic animations.
- Interactive envelope behavior.
- Animated letter reveal.
- Custom fireworks effects.
- Responsive layouts.
- Maintainable frontend architecture.
- Fast loading and reliable performance.

Use the technologies listed in this document unless a compatibility issue requires a justified alternative.

# 2. CORE TECHNOLOGY STACK

## React + Vite

Purpose:
- Build the single-page application.
- Manage the three visual scenes.
- Organize reusable interface components.
- Handle component rendering and interactions.

Requirements:
- Use functional React components.
- Use modern React practices.
- Keep the application simple.
- Avoid unnecessary routing systems.

## TypeScript

Purpose:
- Improve code reliability.
- Define component properties and data structures.
- Reduce implementation errors.
- Maintain clean and understandable code.

Requirements:
- Use TypeScript throughout the application.
- Avoid unnecessary use of the any type.
- Define clear types for component properties and state.

## Tailwind CSS

Purpose:
- Implement responsive styling.
- Maintain consistent spacing.
- Apply design-system colors.
- Build layouts efficiently.

Requirements:
- Use centralized theme values.
- Follow the design tokens in 01_DESIGN_SYSTEM.md.
- Use custom CSS when advanced visual effects require it.
- Avoid inconsistent utility combinations.

## Motion for React

Purpose:
- Animate scene transitions.
- Animate the envelope.
- Create the envelope opening sequence.
- Reveal the personal letter.
- Add refined hover and interaction feedback.

Requirements:
- Use the current Motion for React package and its supported APIs.
- Keep animations intentional.
- Coordinate animation timing.
- Avoid excessive animation complexity.
- Respect reduced-motion preferences.

## HTML5 Canvas

Purpose:
- Render fireworks.
- Render animated spark particles.
- Create controlled celebration effects.

Requirements:
- Use requestAnimationFrame for animation rendering.
- Handle canvas resizing.
- Scale correctly for high-density displays.
- Clean up animation frames and event listeners.
- Avoid unnecessary rendering when effects are inactive.
- Keep particle counts controlled for mobile performance.

## CSS

Purpose:
- Implement atmospheric backgrounds.
- Create layered gradients.
- Create soft ambient lighting.
- Add shadows and glow effects.
- Style decorative details.
- Support envelope depth and paper textures.

Requirements:
- Use organized and reusable styles.
- Avoid unnecessary external dependencies.
- Keep effects optimized.

## Lucide React

Purpose:
- Provide optional lightweight interface icons.

Requirements:
- Use icons only when they improve usability.
- Avoid unnecessary decorative icon usage.
- Keep icon styling consistent.

# 3. TYPOGRAPHY DEPENDENCIES

Use carefully selected web fonts.

Preferred display fonts:
- Playfair Display.
- Cormorant Garamond.

Preferred body fonts:
- Inter.
- DM Sans.

Preferred handwritten accent:
- Caveat.

Requirements:
- Use only the fonts needed by the final design.
- Prefer efficient font loading.
- Provide appropriate fallback fonts.
- Avoid excessive font weights.

# 4. DEPENDENCY MANAGEMENT

Kiro must:

1. Inspect the existing project before installing packages.
2. Check existing dependencies and versions.
3. Avoid duplicate libraries.
4. Use compatible package versions.
5. Install only dependencies needed for the implementation.
6. Keep package.json organized.
7. Verify that the application builds successfully.

Suggested core dependencies:

- react
- react-dom
- motion
- lucide-react

Development dependencies must include the appropriate Vite, TypeScript, Tail