# Ediciones Espinosa — Design System

Design system for **Plataforma Educativa Ediciones Espinosa (PEEE)**, an Ecuadorian
educational publisher of technical-baccalaureate (bachillerato técnico) digital
textbooks — TIC, electronics, robotics, office/computing. The product is a
WordPress + Divi site plus an external Moodle learning platform. Audience:
bachillerato-age students **and** the institutions that license the catalog.

This system supports the **redesign goal**: modern, tech-forward, credible to
institutional buyers yet approachable for teenage students. It replaces the dense,
DIY WordPress-theme feel with a card-based catalog, rounded corners, generous
whitespace, and clear hierarchy.

## Sources used
- `uploads/brief-contenido-sitio-actual.md` — full content audit of the live site.
- Live site: **https://edicionesespinosa.com** (WordPress 6.9, Shuttle theme).
- `uploads/espinosa-logo-300x300.png` — the real brand logo (copied to `assets/logo.png`).
- ~18 real book covers (copied to `assets/covers/`), sample of the ~45-title catalog.
- Book-detail sample PDFs (`ver-contenido`, `metodologia-steam`, etc.) — pedagogy
  tabs that appear on every book page. Kept in `uploads/` for reference.

## Catalog structure (the heart of the product)
Books are organized two ways, and both must be preserved:
- **By nivel** — Primer Nivel (1), Segundo Nivel (2), Tercer Nivel (3).
- **By materia** — TIC, Pensamiento Computacional, Ética y Ciudadanía Digital,
  Electricidad y Electrónica, Sistemas Operativos, Soporte Técnico, Redes y
  Conectividad, Mantenimiento, Robótica, Herramientas Digitales, Ofimática,
  Programación y Base de Datos, Desarrollo Web, Computación Elemental,
  Emprendimiento y Gestión, Educación Cultural y Artística.
Each of the ~45 books has a detail page with six pedagogy tabs: *Ver contenido,
Aprendizaje Basado en Proyectos, Aprendizaje en Contextos Reales, Role Playing,
Metodología STEAM, Referencias Bibliográficas*.

## What the redesign keeps / cuts
- **Keep:** "Accede a la Plataforma" login CTA (external Moodle link), full
  catalog by nivel + materia, WhatsApp + email contact.
- **Cut:** broken hero carousel (blank `transparent.png` slides), stale off-topic
  "Informáte" blog, visit-counter widget, theme-stock illustrations
  (`ditsolution.net`), flaticon CDN benefit icons.

---

## CONTENT FUNDAMENTALS

**Language:** Ecuadorian Spanish. Warm, encouraging, aspirational — sells a
*future-facing* vision of learning without being childish.

**Voice — "tú", second person, direct:** the site speaks to the student.
> "La PEEE te espera para abrirte las puertas al futuro de la educación."
> "¿Estás listo para dar el primer paso?"
Institutions are addressed through credibility signals (indexaciones, ISBN,
author "Ph.D. Jaime Espinosa"), not a separate voice.

**Tone:** optimistic, motivational, tech-forward. Recurring themes: *aprendizaje
sin límites, plataforma dinámica e intuitiva, futuro de la educación, aprendizaje
personalizado*. Pedagogy vocabulary is precise and repeated across every book:
*Aprendizaje Basado en Proyectos, Aprendizaje en Contextos Reales, Role Playing,
Metodología STEAM, Aula Invertida, Actividades Autónomas*.

**Casing:**
- Book titles on covers are **ALL CAPS** ("FUNDAMENTOS DE LAS TECNOLOGÍAS…").
- Section eyebrows on site are ALL CAPS ("APRENDE DE MANERA FÁCIL").
- UI section headings: sentence-case or Title Case ("Plataforma dinámica e
  intuitiva", "Beneficios de nuestra plataforma educativa").
- Feature bullets on covers use ALL CAPS with a small triangle/dot marker.

**Numbers:** the nivel/edition number is a hero element — big, bold, in a colored
disc or corner block on every cover (the "1", "2", "3"). Mirror this in UI with the
`LevelBadge` component.

**Emoji:** none. Do not introduce them. Iconography is line/glyph based.

**Do / Don't**
- Do: "Explora la plataforma", "Explore nuestra biblioteca virtual", "Ver contenido".
- Don't: corporate stiffness, walls of gray text (the current site's failing),
  Lorem ipsum (found unfinished on the live catalog — never ship placeholder copy).

---

## VISUAL FOUNDATIONS

**Colors.** Two brand accents carried over from the current site, deepened with the
logo's violet for institutional weight:
- **Orange `#FF5E00`** — primary. Hero headings, primary CTAs ("Accede a la
  Plataforma"), the "1"/"2" level accents. Energetic, the brand's signature.
- **Blue `#13AFF0`** — secondary. Links, secondary buttons, informational accents,
  Nivel 1 badge. Bright, techy.
- **Purple `#4A2C7A`** — from the logo mark. Headings, inverted/institutional
  panels, footer, Nivel 3. Adds gravity and trust for buyers.
- **Ecuador chips** (`#EDE33F` yellow, `#D42C3A` red) live inside the logo only —
  use as tiny decorative accents, never as UI fills.
- **Neutrals** — cool-tinted grays; body text `#767676` on white (carried from the
  site). White page, `#F5F5F7` subtle surface.
Max 1–2 background colors per layout. Level accents map to brand: **N1 = blue,
N2 = orange, N3 = purple.**

**Type.** `Montserrat` (500–800) for headings, badges, UI labels — geometric,
confident, matches the cover typography. `Source Sans 3` (400/600/700) for body —
clean, highly legible for long educational copy. Display H1 48px / tight
line-height; body 16px / 1.55. Eyebrows are uppercase with `0.14em` tracking.

**Backgrounds.** Predominantly white with generous whitespace. Accent panels use
the **signature brand gradient** (`--gradient-brand`, orange→blue) or the cool
gradient (blue→purple) for hero and CTA bands — never a full-page gradient. No
hand-drawn illustrations, no repeating textures. Real photography (students with
technology) lives on book covers and can headline the hero. A subtle circuit/tech
line motif is acceptable as low-opacity decoration on dark panels (echoes the cover
art) — keep it faint.

**Corner radii.** Friendly but not bubbly: chips/buttons/inputs `12px`, cards
`18px`, hero/feature panels `28px`, pills `999px`.

**Cards.** White surface, `18px` radius, `1px` `--border-subtle` hairline + soft
`--shadow-sm`; on hover they lift to `--shadow-md` and translate up `2px`. Book
(product) cards show: cover image (portrait), a `LevelBadge`, subject/title,
one-line blurb, and a CTA row ("Ver contenido"). No colored-left-border cards.

**Shadows.** Soft, cool-neutral, never harsh black. Scale xs→lg. Primary CTAs get a
warm orange glow (`--shadow-primary`). Elevation communicates interactivity.

**Buttons.** Filled primary = orange, white text, `12px` radius, `--shadow-primary`.
Secondary = blue filled or blue outline. Ghost = transparent with blue text.
- **Hover:** darken one step (`--brand-orange-600`), shadow grows.
- **Press:** darken two steps + `scale(0.98)`.
- **Focus:** `--focus-ring` (blue 3px halo).

**Motion.** Subtle and quick. `--dur-fast` 120ms for hovers, `--dur-med` 220ms for
lifts/reveals, `--ease-standard` (gentle ease-out). Fades and small translate-ups;
**no bounce, no spin.** Respect `prefers-reduced-motion`.

**Transparency & blur.** Sparse. A translucent sticky header (white at ~85% with
`backdrop-filter: blur`) is acceptable. Avoid glassmorphism elsewhere.

**Imagery vibe.** Warm, bright, real classroom/tech photography — students of
bachillerato age using devices, robotics kits, screens. Covers are saturated and
subject-color-themed (TIC = yellow, Robótica = green, etc.); in UI, let the covers
provide the color and keep chrome neutral.

**Layout.** `1200px` max container, `24px` gutters, `24px` grid gap. Catalog is a
responsive card grid (2–4 columns). Sticky translucent header with logo left, nav
center, "Accede a la Plataforma" CTA right. Generous `96px` section rhythm.

---

## ICONOGRAPHY

The current site uses **flaticon CDN PNGs** and **theme-stock illustrations** — both
flagged for removal. This system does **not** ship an owned icon font (none exists
in the source).

- **Substitution (flagged):** we standardize on **Lucide** (https://lucide.dev),
  loaded from CDN — a clean, modern, consistent 2px-stroke open-source line set that
  matches the tech-forward, approachable direction. The `Icon` component wraps it.
- **Stroke:** 2px, `currentColor`, round caps/joins. Size 20–24px in UI, up to 40px
  in feature blocks.
- **Usage:** nav, buttons, benefit blocks, contact (WhatsApp/mail/clock), pedagogy
  tabs, level/subject markers. Recolor with `currentColor` — orange for primary,
  blue for informational, purple on dark.
- **No emoji, no unicode glyph icons.** The nivel numbers ("1/2/3") are typographic,
  set in the `LevelBadge` disc, not icon assets.
- **Brand mark:** `assets/logo.png` is the real Ediciones Espinosa logo (violet "E"
  book mark + Ecuador flag chip + wordmark). Never redraw or recolor it; use as-is.
  If a monochrome/knockout version is needed, request it from the client.

> **If the client has an owned icon set or the licensed Source Sans Pro / a bespoke
> icon font, provide the files and this system will swap Lucide out.**

---

## INDEX / MANIFEST

Root files
- `styles.css` — global entry (imports only). Consumers link this.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`.
- `readme.md` — this guide.
- `SKILL.md` — Agent-Skill wrapper.
- `thumbnail.html` — homepage tile.
- `assets/` — `logo.png`, `covers/` (real book covers).
- `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json` — generated, do not edit.

Components (`components/`) — namespace `window.EdicionesEspinosaDesignSystem_7bc701`
- `core/` — `Button`, `IconButton`, `Icon`, `Badge`, `LevelBadge`, `Chip`, `Input`,
  `SectionHeading`, `ProductCard`.

UI kit (`ui_kits/website/`)
- Homepage, Catálogo (card grid + filters), Book detail (pedagogy tabs).

Foundation cards live beside their tokens under `guidelines/`; component cards in each
`components/*` directory (group "Components"); all indexed on the Design System tab.

### Intentional additions
- **`Icon`** — a thin wrapper over the substituted Lucide set, so consumers have a
  single branded API for glyphs (source ships no icon system).
- **`LevelBadge`** — encodes the nivel-number motif (the big "1/2/3" disc on every
  cover) as reusable UI; central to the catalog, so promoted to a primitive.
