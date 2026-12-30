# Happy New Year, Bestie!

A one-page cinematic New Year greeting built with React, Vite, TypeScript,
Tailwind CSS v4, Motion for React, and HTML5 Canvas.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Edit the personal letter

All letter copy lives in `src/content/message.ts`. Update the `greeting`,
`paragraphs`, `closing`, and `signature` fields there — no component changes
are required. Paragraphs render in order and long messages scroll naturally.

## Background

The atmospheric sky is an image asset: drop the uploaded pink midnight sky
photo at `public/backgrounds/midnight-sky.jpg` (a note in that folder explains
sizing). It renders cover-sized with a subtle readability shade; the layered
CSS glows sit above it and the fallback atmosphere shows until the file is
present. See `src/styles/globals.css` (`.bg-photo`, `.bg-shade`) to change the
asset URL or framing.

## Fireworks

Two distinct fireworks moments, both available every day of the year:

- Opening celebration fireworks start the moment the website link is opened —
  frequent rockets from varied positions, large layered bursts, occasional
  hero explosions with bright cores, long luminous trails and champagne-gold
  falling sparks.
- On envelope activation the display switches to a grand heart sequence:
  rockets burst at arranged anchor points and animated particles assemble into
  a large, breathing, shimmering heart that holds for several seconds before
  releasing into falling sparks. Only when that celebration completes does
  the letter reveal begin, and smaller hearts keep forming in the open sky
  above the letter while it is read.

Both sequences pause while the tab is hidden, resize with the viewport and
device pixel ratio, render with additive blending for a bright glow, and
remain visible (calmer and slower) for visitors who prefer reduced motion.

## Deploy

The project is a static Vite app and deploys to Vercel as-is (`vercel.json`
included). Import the `frontend/` folder, or run `vercel` from this directory.
