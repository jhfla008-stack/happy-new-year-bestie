# 01 — DESIGN SYSTEM
## Pink Midnight Luxury

**Design Philosophy:** Cinematic Luxury + Emotional Scrapbook  
**Visual Direction:** Premium, Romantic, Elegant, Atmospheric  
**Primary Theme:** Pink Midnight  
**Secondary Inspiration:** Luxury Digital Greeting Card

---

# 1. DESIGN PHILOSOPHY

The website must combine the atmosphere of a luxurious midnight celebration with the emotional warmth of a personal handwritten letter.

The visual experience must feel:

- Elegant rather than overly decorative.
- Romantic rather than childish.
- Cinematic rather than static.
- Premium rather than generic.
- Emotional rather than corporate.
- Modern while retaining a scrapbook-inspired character.

Every visual element must contribute to a cohesive experience.

# 2. COLOR PALETTE

Use the following colors as the primary design tokens.

## Primary Colors

| Token | Hex | Purpose |
|---|---|---|
| Midnight | #100817 | Main background |
| Deep Plum | #211027 | Background depth |
| Royal Purple | #49234F | Gradient layers |
| Midnight Pink | #8D376C | Primary pink accent |
| Rose Pink | #D979A8 | Highlight color |
| Soft Blush | #F3BBD1 | Light accent |
| Champagne Gold | #E8C68B | Premium decorative highlights |
| Ivory | #FFF4F0 | Letter surface |

## Supporting Colors

| Token | Hex | Purpose |
|---|---|---|
| Muted Rose | #A96B85 | Secondary text |
| Pale Lavender | #D7B9E8 | Soft highlights |
| Deep Shadow | #08040D | Depth and shadows |
| White Glow | #FFF7FC | Bright lighting accents |

## Color Usage Rules

- Midnight must dominate the background.
- Deep Plum and Royal Purple provide atmospheric depth.
- Rose Pink and Soft Blush highlight important elements.
- Champagne Gold must be used sparingly.
- Ivory must be reserved primarily for the letter.
- Maintain strong text contrast.

Avoid excessive use of bright neon pink.

# 3. BACKGROUND SYSTEM

The background must feel like a premium midnight environment.

Required visual layers:

1. Deep midnight base color.
2. Large, subtle radial gradients.
3. Soft pink ambient light.
4. Purple atmospheric lighting.
5. Subtle stars and particles.
6. Optional blurred decorative light elements.

Use layered CSS gradients and carefully controlled opacity.

The background must have visual depth without overwhelming the content.

Do not use a plain solid background as the final presentation.

# 4. TYPOGRAPHY SYSTEM

Typography must create a balance between luxury, readability, and emotional expression.

## Display Typography

Use an elegant editorial serif typeface.

Suggested fonts:
- Playfair Display
- Cormorant Garamond
- DM Serif Display

Usage:
- Main New Year greeting.
- Important emotional phrases.
- Letter title.

## Body Typography

Use a clean and readable sans-serif typeface.

Suggested fonts:
- Inter
- Manrope
- DM Sans

Usage:
- Supporting text.
- Instructions.
- Interface labels.
- Small descriptions.

## Handwritten Accent Typography

Use a tasteful handwritten font.

Suggested fonts:
- Caveat
- Allura
- Parisienne

Usage:
- Small personal accents.
- Letter signature.
- Selected decorative phrases.

Do not use handwritten fonts for long paragraphs.

## Typography Rules

- Establish clear visual hierarchy.
- Avoid unnecessarily small text.
- Maintain comfortable line heights.
- Use responsive font sizing.
- Keep the greeting visually dominant.
- Ensure the personal message remains easy to read.

Use fluid typography with CSS clamp() where appropriate.

# 5. VISUAL HIERARCHY

The three scenes must maintain a consistent hierarchy.

## Scene 01 — Celebration

Primary:
- Happy New Year, Bestie!

Secondary:
- Small supporting celebratory text if appropriate.

Visual focus:
- Greeting typography and fireworks.

## Scene 02 — Envelope

Primary:
- Interactive envelope.

Secondary:
- A little something from my heart...

Supporting:
- A message awaits you. Click to read.

Visual focus:
- Envelope illustration and interaction.

## Scene 03 — Letter

Primary:
- Personal message.

Secondary:
- Optional elegant letter heading.

Visual focus:
- Readability and emotional connection.

Do not introduce unnecessary navigation or interface elements.

# 6. ENVELOPE DESIGN

The envelope must look like a premium digital gift.

Visual requirements:

- Rich rose-pink envelope surface.
- Layered envelope construction.
- Clearly defined triangular flap.
- Subtle dimensional shading.
- Soft ambient glow.
- Refined edges.
- Optional champagne-gold wax seal.
- Realistic depth and shadows.

The envelope must be visually recognizable as an envelope.

Use CSS shapes, layered elements, or SVG where appropriate.

Avoid using a flat emoji as the main envelope design.

The envelope must remain visually attractive before and during its opening interaction.

# 7. LETTER DESIGN

The letter must feel like a meaningful personal keepsake.

Visual requirements:

- Warm ivory paper surface.
- Subtle paper texture.
- Soft natural shadows.
- Elegant typography.
- Comfortable inner spacing.
- Delicate decorative details.
- Optional handwritten signature styling.

The letter must contrast beautifully against the midnight background.

## Letter Layout

- Center the letter on the available screen.
- Set a comfortable maximum reading width.
- Use appropriate responsive padding.
- Preserve message paragraphs and line breaks.
- Support long-form content through vertical scrolling.
- Avoid clipping or truncating the letter.

The paper must remain readable on small mobile screens.

# 8. LIGHTING AND VISUAL EFFECTS

Use refined lighting to create visual depth.

Required effects:

- Pink ambient glow.
- Purple atmospheric glow.
- Soft envelope glow.
- Subtle particle highlights.
- Controlled text glow.
- Soft layered shadows.
- Delicate champagne-gold highlights.

Lighting must enhance the design rather than obscure important content.

Avoid excessive bloom, harsh neon effects,