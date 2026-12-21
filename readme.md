# Pixelmöwe Design System

Pixelmöwe ("pixel seagull") is a small Hamburg studio that makes 8-bit games, small utility tools, and pixel-art custom work. Its mascot is a white seagull with a grey wing, orange beak and legs, a cap, and an ongoing interest in stealing fries. Every illustration is set at night or dusk around the Hamburg harbour: cranes, Speicherstadt brick, the Elbphilharmonie, water reflections.

This system has two parts:
- **Structure** (layout, type scale, neutral and system colours, component inventory, spacing rhythm) taken from the **Startux X** Webflow template by BRIX Templates, as the user asked.
- **Identity** (accent colours, imagery, mascot, copy) taken from the Pixelmöwe pixel art the user uploaded.

## Sources
- Reference layout: https://startuxtemplate.webflow.io/home-pages/home-v1
- Reference style guide: https://startuxtemplate.webflow.io/template-pages/style-guide (colours, type scale, component inventory copied from here)
- User uploads (now in `assets/`): 8 pixel-art PNGs and 2 ambient MP4 loops.
- No logo, codebase, or Figma file was provided.

## Index
- `styles.css`: global entry, `@import`s only
- `tokens/`: `fonts.css` (Onest via Google Fonts), `colors.css`, `typography.css`, `spacing.css` (spacing, layout, radii, shadows, motion), `base.css` (element defaults)
- `guidelines/`: 20 foundation specimen cards (Colors, Type, Spacing, Brand)
- `components/`: React primitives, one `.jsx` + `.d.ts` + `.prompt.md` each, one card HTML per folder
- `ui_kits/website/`: clickable Pixelmöwe marketing site (Home + Kontakt)
- `assets/images/`, `assets/video/`: brand imagery
- `thumbnail.html`: homepage tile
- `SKILL.md`: Agent Skill entry point

## Components
- **buttons/**: `Button` (primary, secondary, white, secondary-white, accent; small, default, large), `IconButton` (square), `TextLink` (arrow link)
- **badges/**: `Badge` (solid or tinted pill; 6 tones; 3 sizes)
- **forms/**: `Input` (with icon or inline button), `Textarea`, `Checkbox`, `Radio`
- **media/**: `Avatar`, `IconCircle`
- **cards/**: `Card` (white, subtle, warm, peach, dark)

Startux style-guide families covered: buttons, square buttons, links, badges, inputs, textarea, checkboxes, radios, avatars, icons. The app-store download buttons were left out because they don't apply to this brand.

**Intentional additions**
- `Card`: the Startux home page uses one card surface for services, testimonials and blog posts. It is a component here so those sections don't each re-implement it.
- `accent` button variant: gives the Möwe orange one place in the component set.

## Content fundamentals
- **Language:** German. Address the reader as **du**, never "Sie". The studio speaks as **wir**.
- **Tone:** warm, a bit cheeky, grounded in Hamburg. Use maritime and Hamburg words where they fit naturally ("Moin", Hafen, Logbuch, Heimathafen, "Post aus dem Hafen"). The seagull is a character and can do things ("Die Möwe hat den Umschlag im Schnabel").
- **Casing:** sentence case for headings and buttons ("Projekt anfragen", "Was die Möwe baut"). Avoid all caps except small eyebrow labels.
- **Headlines:** short and concrete, 3 to 8 words. Body copy is 1 to 3 sentences per block, with no buzzwords or superlatives.
- **CTAs:** use a verb. Primary is "Projekt anfragen". Secondary is "Unsere Spiele", "Mehr über uns" or "Alle Beiträge".
- **Emoji:** none. The pixel art carries the personality.
- **Numbers:** only real facts. Startux-style stat blocks use facts like "Hamburg / Heimathafen" until real figures exist.
- Examples: "Kleine Spiele und Tools, Pixel für Pixel gebaut." · "Erzähl uns von deiner Idee" · "Etwa einmal im Monat, nie mehr."

## Visual foundations
- **Colour:** light, airy Startux pages on white `#FFF` and warm `#F4F0ED`, with the ink `#0A0F16` as the primary colour for buttons, headings and dark sections. Möwe Orange `#FF8A1F`, Ember `#E2531B` and Brick `#9E2F1E` are sampled from the art. Use them for small accents (badge tints, focus rings, link hover, the `accent` button), never as large flat fills. The large orange areas come from the illustrations.
- **Type:** Onest only. Headings are Bold (700) with −0.01em tracking. Body is Regular at 18/1.667 in Neutral 600. UI labels are Medium or Semibold. The scale is Startux's exact scale (Display 66/54/38/28, H1–H6 54/38/24/22/18/16, body 24/18/14).
- **Spacing and layout:** 1268px container with a 24px gutter. Sections use 160px vertical padding, or 120px compact. Section headings are centred with a 64px gap before content. Use 3-up card grids with a 28px gap, and 2-column image/text splits with a 96px gap. The navbar is sticky, 100px tall, white at 92% opacity with a 12px backdrop blur. That is the only place blur is used.
- **Backgrounds:** solid surfaces alternate white → warm → white → ink. No gradients. Full-bleed pixel art goes inside rounded frames, or behind CTA and contact heroes where the art's empty night sky holds the text.
- **Imagery:** always `image-rendering: pixelated` and `object-fit: cover`. The palette is night navy with warm orange and brick light and white highlights. No photos. The MP4 loop can replace the hero centre image.
- **Corner radii:** 8 (checkbox), 12 (inputs, square icon buttons), 16 (stat chips), 24 (cards, image frames), 32 (CTA band), pill (buttons, badges).
- **Cards:** white background, 1px `--neutral-300` border, `--shadow-02`, 24px radius, 40px padding. Tinted cards (warm, peach, dark) are flat with no border or shadow. Never use a coloured left-border accent.
- **Shadows:** six soft, low-alpha general shadows (`--shadow-01…06`) tinted toward ink, plus three button elevations each for colour and white buttons. Floating stat chips use `--shadow-04`.
- **Hover:** buttons lift 2px and step up one shadow level. Primary goes slightly lighter (`#1A212C`). Secondary's border turns ink. Cards lift 6px and go to `--shadow-04`. Links turn Ember and their arrow slides 4px.
- **Press and focus:** no shrink on press. Inputs get an ink border plus a 3px orange ring (`rgba(255,138,31,.22)`).
- **Motion:** 300ms `cubic-bezier(.25,.46,.45,.94)`. Tab image swaps cross-fade with a 2% scale-in. Nothing bounces.
- **Borders:** 1px `--neutral-300` on light backgrounds, `#252C37` on dark.
- **Transparency:** only for the nav and `secondary-white` buttons on dark (white at 35%).

## Iconography
- Startux ships the BRIX line-rounded icon font. It couldn't be copied, so **Lucide** (CDN, 2px rounded stroke, `lucide@0.460.0`) is used as the closest match. **This is a substitution.**
- Icons sit inside `IconCircle` (circle or 16px-radius square), at 24–30px in 56–72px holders and 16px in 28px checkmark holders.
- No emoji and no unicode glyphs as icons, except `→` in `TextLink`.
- Pixel-style icons (calendar, boxes, checklist, ID card) appear inside `tools-kiosk.png`. Use that illustration directly. Don't redraw those icons.

## Assets
`assets/images/`: `mascot.png`, `harbor-banner.png` (hero), `about-studio.png`, `tools-kiosk.png` (light background), `custom-request.png`, `game-island.png`, `game-arcade.png`, `contact-banner.png` (left-weighted with empty right side for text). `assets/video/`: `harbor-loop.mp4`, `harbor-loop-alt.mp4`.
**No logo was supplied.** The wordmark is "Pixelmöwe" set in Onest Bold with −0.02em tracking, optionally next to the mascot sprite.

## Website ändern
`index.html`, `impressum.html`, `datenschutz.html`, `lib.js`, `index.js`, `impressum.js` und `datenschutz.js` werden erzeugt und nicht von Hand bearbeitet. Quellen sind `home.jsx`, `chrome.jsx`, `impressum.jsx`, `datenschutz.jsx` und `ds_bundle.js`. Nach einer Änderung an einer Quelle: `npm install && npm run build`, danach Quelle und erzeugte Dateien hochladen. CSS-Dateien und `kombuese/index.html` wirken direkt, ohne Build.
