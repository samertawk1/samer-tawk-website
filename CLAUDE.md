# samertawk.com — Project guide and design standard

This file is the design standard for Samer Tawk's website. Read it at the start of every session and follow it for every change and every new page. If a request conflicts with this file, point out the conflict before building.

## About the site
- Personal site of Samer Tawk: two-time Olympian in cross-country skiing (incl. Milano Cortina 2026), strength & conditioning coach, keynote speaker. Based in the mountains of Lebanon.
- Pages: Home (`index.html`), About, Speaking, Press & Media, Contact / Book Samer. Planned: a personal coaching page, linked from the home page's "Train with Samer" button.
- Code: GitHub repo `samertawk1/samer-tawk-website`, static HTML/CSS/JS.
- Hosting: BanaHosting. Goal: changes pushed to GitHub deploy automatically to the domain.
- Source assets (logos, photos, backgrounds) are on the laptop in `Documents\My website\Assets`.
- Phone view standard: `PHONE.md` (read it for any change that affects screens under 992px).
- Open fix list: `DESIGN-AUDIT.md` (work through it one item at a time).

## Direction
- The site must look and feel like Samer's own brand: the mountains, snow, ice and the comeback story. Keep the discipline of this standard (structure, spacing, consistency, motion), but do not imitate any other athlete's or speaker's site.
- Work like a senior web designer and front-end engineer: strong graphic design and UI/UX judgment, clean code, and check every change at laptop (1440px) and phone (390px) widths.

---

# Where Samer's own rules win
This standard is built on a reference system. In these points Samer's own rules replace it, and they win whenever anything else in this file or in `PHONE.md` seems to say otherwise:
1. **Heading scale.** Headings use the fixed scale 24 / 32 / 48 / 64 / 96px on laptop (20 / 24 / 28 / 32 / 40px on phone). No 100–144px giant headlines.
2. **Button hover/press fade.** Every button is black or white at rest and fades to brand blue `#2860E8` on hover (laptop) or press (phone), 0.4s. Buttons are not static.
3. **Blue is part of the identity.** The site is bluer than a strict black-and-white system: blue mountain photos, ice and the topographic-map texture are welcome as full bands. Flat blue colour bands are not.
4. **"Book Samer" stays visible on phone.** The white pill stays in the phone navbar next to the hamburger (and is also the last menu link), because booking is the site's main goal.
5. **Phone body text is 18px**, not 16px, for easier reading.

---

# Design standard

The site runs on a strict system: one font, black and white plus one blue, full-width sections that alternate dark and light, and a booking button that comes back every few screens.

## Core principles
1. **Black, white, then one blue.** Nearly all text and flat backgrounds are pure black or pure white. Brand blue `#2860E8` is the only UI accent and appears in small doses.
2. **Every section is a full-width band.** No boxed or floating sections. Each band is 550–1000px tall on desktop and holds one idea.
3. **Rhythm by contrast.** Dark and light bands alternate, or a photo band breaks two flat ones. Two identical flat bands never touch.
4. **Texture instead of flat color.** Light bands can use a white snow or grunge texture. Blue moments use the topographic-map texture, a mountain photo or a blue gradient. Dark bands use full-bleed photos of Samer.
5. **Big headline, short copy.** Headlines are bold and large. Copy under them is 1–3 short lines. Most sections can be understood without reading the paragraph.
6. **The booking CTA repeats.** "Book Samer" is in the navbar on every page and returns as a full CTA band near the end of every page.
7. **Flat and rounded, no shadows.** Buttons are pills (40px radius). Cards have 16px corners. No box-shadows and no text-shadows anywhere (use a dark gradient behind text on photos instead).

## Color system
| Role | Color | Use |
|---|---|---|
| Base dark | Black `#000000` | Navbar, footer, dark bands, text on light bands |
| Base light | White `#FFFFFF` | Light bands, text on dark bands, buttons on dark/photo bands |
| Brand accent | Blue `#2860E8` | Small tags/eyebrows, button hover/press state, at most one highlighted word or heading per page |
| Blue bands | Topographic texture, mountain/ice photo, or gradient `#275DE1 → #265AAE → #2380BF` | Hero and statement bands only. Never a flat-colour blue band |
| Highlight | Red brush stroke (image/SVG, `#ED1B2D`) | Hand-drawn underline under one key word per headline. Also allowed: the hand-drawn strike-through on crossed-out words |
| Fade | `linear-gradient(#000 25%, transparent)` | Edge of a photo band that meets a black band |
| Glass | `rgba(255,255,255,0.25)` | Translucent panels over photos |

Color rules:
1. Text color always inverts its background: white on black and photos, black on white and light textures. No grey, navy or tinted body text. Secondary text may use white/black at reduced opacity only if contrast stays at WCAG AA.
2. Flat UI blue `#2860E8` appears in at most 3 places per page (not counting hover states). No other blues in the UI (no `#459CFF`, `#0644BD`, etc.).
3. Red appears only as the brush underline or strike-through line. Never on text, icons, buttons or backgrounds.
4. Photos carry the colour (red race suits, blue ice, white snow), so the UI itself stays neutral.

## Page flow
Every page follows the same order: hero → proof → alternating content → statement band → booking CTA band → footer.
1. Proof (logos, stats or press) appears within the first 3 bands.
2. A call to action returns every 4–6 bands.
3. A photo band breaks every run of flat bands.
4. The second-to-last band is the CTA band on a photo ("Bring Samer to Your Stage." + Book Samer). Then the black footer.

## Section anatomy and layout grid
Every section: full-width band → centred container (max-width 1280px) → 24px side padding (40px on a few large sections) → content.

| Element | Value |
|---|---|
| Content container | max-width 1280px, centred |
| Side padding | 24px (40px on large sections) |
| Narrow text column | 600–740px for centred headline + paragraph blocks |
| Section height (desktop) | 550–1000px. Hero 720–860px, logo strips ~224px |
| Vertical padding | 96px standard, 48px for strips, 128px for statement bands |
| Gaps | 32px default, 16px tight, 48px card rows, 64–96px between big blocks |

All spacing values are multiples of 8: 8, 16, 24, 32, 40, 48, 64, 80, 96, 128. Define them once as CSS variables and use only those.

Alignment:
- Centred: statement bands, booking bands, quotes, stat rows.
- Left-aligned: hero, story bands, timelines, press lists, the contact form.
- Split 50/50: image + text bands (photo or texture on one side, headline + copy on the other).

## The five section types
| Type | Background | Content | Height |
|---|---|---|---|
| Hero | Full-bleed photo or texture | Big H1, 1-line subheading, 1–2 actions | 720–860px |
| Statement | Photo or texture | One huge line, maybe a button | 800–1000px |
| Proof strip | Flat white or black | Small blue tag + logos or stats | ~224px |
| Content | Flat black or white | Headline + copy + cards, stats or slider | 600–1000px |
| CTA band | Photo with dark fade | "Bring Samer to Your Stage." + one pill button | 700–900px |

## Typography
Montserrat only, weights 400 / 500 / 600 / 700 only. Hierarchy comes from size, weight and case.

| Role | Weight | Desktop | Phone | Line height | Case |
|---|---|---|---|---|---|
| Hero H1 | 700 | 96px | 40px (36 if needed to fit) | 1.1 | Uppercase allowed (hero only) |
| Statement H2 | 700 | 96px | 40px | 1.1 | Title or sentence case |
| Section H2 | 700 | 64px | 32px | 1.2 | Title or sentence case |
| Sub-section H2 | 700 | 48px | 28px | 1.2 | Title or sentence case |
| Card title / H3 | 700 | 32 or 24px | 24 or 20px | 1.3 | Title case |
| Pull quote | 400–700 | 32px | 24px | 1.4 | Sentence |
| Stat number | 600 | 48px | 40px | 1.0 | — |
| Body | 400 | 20–24px | 18px | 1.4–1.5 | Sentence |
| Lead / intro | 500 | 20–24px | 18–20px | 1.4 | Sentence |
| Small body / captions | 400 | 18px (16px minimum) | 16px | 1.5 | Sentence |
| Bold in text | 700 | same as its paragraph | same | same | Sentence |
| Button | 600 | 18–20px | 16px | 1.5 | UPPERCASE |
| Navbar "Book Samer" button | 500 | 18px | 14–16px | 1 | UPPERCASE |
| Nav link | 400 | 16px | 20px in the open menu | 1.5 | UPPERCASE |
| Eyebrow / tag | 700 | 16px | 14px | 1.5 | UPPERCASE |

The phone column is the 390px value. Full phone rules are in `PHONE.md`.

Rules:
- Headings use only the fixed scale 24 / 32 / 48 / 64 / 96px (phone sizes from the table). No in-between sizes.
- Uppercase only for buttons, nav, tags/eyebrows and small labels (plus the hero H1 if chosen). Section headings are never all-caps.
- On every screen size the H1 is the largest text on the page.
- Nothing smaller than 16px except legal/footer fine print (14px).

Headline rules:
1. One highlighted word per big headline, with the red brush underline (e.g. "The Power of **Mindset**.").
2. Headlines read as slogans: 2–5 words, often ending in a period ("Build What's Next.", "Bring Samer to Your Stage.").
3. Headline-to-body ratio of about 3–4× (e.g. 96px headline over 24px body).

## Components

### Buttons
| Variant | Fill / text | Padding | Radius | Use |
|---|---|---|---|---|
| Primary on dark/photo | White / black | 16px × 32px | 40px | Book Samer in navbar, on photo and black bands |
| Primary on light | Black / white | 16px × 32px | 40px | Book Samer, Media Inquiry, Send on light bands |
| Text + icon | No fill / white or black | 0 | — | "Watch …" links with a round play icon |

Button rules:
- Every button, including the navbar, is black or white at rest and fades to brand blue `#2860E8` (white text) on hover (laptop) or press (phone), 0.4s ease. Text links fade to blue the same way.
- Colour flips with the band: white pill on dark/photo bands, black pill on light bands.
- No borders, no shadows, no gradients, no lifting, scaling or moving on hover.
- All pills use the same 40px radius and the same padding.
- A hero carries two actions at most (a play/watch link + one pill).

### Cards and blocks
- **Method / feature cards** (e.g. coaching pillars): blue gradient fill, white text, title 24–32px bold + 2-line description, in a horizontal row.
- **Stat blocks:** number at 48px weight 600, 20px label under it, 3–4 across with 32px gaps.
- **Content cards:** 16px radius, 2px solid border (black on white, white on black) or white glass over a photo. No shadows.
- **Testimonial slider:** centred quote (32px, curly quotes), name 20px bold, role 16px. One quote per slide.
- **Tag / eyebrow:** small blue pill or label, uppercase 16px bold, above a logo strip or section title.
- **Logo strip:** white or greyscale logos, ~224px band, optional slow endless scroll.
- **Form fields:** 8px radius, 1px black border, 18–20px text, labels 16px.

## Imagery
- Photos are full-bleed and `object-fit: cover`. Samer is always the subject: skiing, mountains, stage, coaching.
- Hero = texture or mountain background + cut-out photo of Samer on one side, text on the other.
- Photo bands get a black-to-transparent fade on the edge that meets a black band.
- Every image has a meaningful `alt` (or `alt=""` if decorative). Use WebP/AVIF, sized for its slot, `loading="lazy"` below the fold.

## Motion and scroll animation
One recipe everywhere: elements start invisible and 20px low, then fade up into place one after another when the section enters the screen.

| Setting | Value |
|---|---|
| Start state | opacity 0, translateY(20px) (40px for big image blocks) |
| End state | opacity 1, translateY(0) |
| Duration | 1s standard, 0.7s small items, 1.3s slow statement bands |
| Easing | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` (ease-out) |
| Trigger | when the section is 30% into the screen (IntersectionObserver, threshold 0.3) |
| Plays | once; no replay when scrolling back up |

Stagger in reading order, 200ms apart: tag 0ms → headline 200ms → paragraph 400ms → button/stats 600ms → images and cards 800–1200ms. Logo and stat rows step 100ms per item.

Hero on page load: same fade-up, headline at 100ms, subheading 400ms, buttons 500–600ms. A rotating word slides up out of a masked line, holds 2s, moves in 1.2s ease-in-out, loops.

Motion rules:
1. Fade and move always together on text; never one alone.
2. Text only rises upward. Only images get bigger or sideways moves.
3. Continuous motion (parallax, marquee, horizontal scroll) only on images and logo rows, never on text you need to read.
4. Every animation ends at rest within about 2 seconds.
5. Interactive panels (accordions) open in 300ms ease-out.
6. Respect `prefers-reduced-motion: reduce`: show everything at rest, no parallax or marquee.

Build it with one shared script and one shared class (e.g. `.reveal` → `.is-in`) used by every page, not a different recipe per section.

## Phone view (summary; details in `PHONE.md`)
- Breakpoints: 992px (hamburger menu), 768px (one column, phone images), 480px (smallest sizes).
- One column, text before its photo; 2×2 grids for stat rows; sideways-scroll rows become swipe sliders.
- Phone heading scale 20 / 24 / 28 / 32 / 40px, body 18px, nothing under 14px; the hero H1 is always the biggest text.
- 20px side padding, 96px section padding kept, hero and statement padding cut by half or more.
- Short headline + button blocks and the footer are centred; long reading text stays left.
- 64px black sticky navbar: logo left, "Book Samer" pill + hamburger right; menu is a full-width black panel with 20px uppercase links.
- Hero actions stack and centre; forms and the Send button go full width; tap targets at least 44px.
- Portrait phone images via `<picture>`; decorations (vertical side labels, extra layers) hidden.
- Same fade-up motion; no scroll-driven sideways motion; tap fades buttons to blue.

## Code structure
- One shared stylesheet for tokens and components (colours, spacing scale, type scale, buttons, cards, reveal), plus small page stylesheets. Don't add new override files or `html body` specificity hacks; fix the source rule instead.
- Self-hosted Montserrat in WOFF2 with `font-display: swap`.
- Every page: one `<h1>`, a unique `<title>` and meta description, Open Graph tags, a visible focus style, keyboard-usable menu and sliders.

## Checklist for a new page or section
- [ ] Montserrat only, weights 400/500/600/700, sizes from the scale
- [ ] Black and white, one blue `#2860E8` in 3 places or fewer, red only as underline
- [ ] Black navbar with the white "Book Samer" pill on the right, identical on every page
- [ ] Hero: photo or texture, 96px H1 (40–48px on phone), one-line subheading, max 2 actions
- [ ] Proof within the first 3 bands
- [ ] Dark and light bands alternate; no two identical flat bands touch
- [ ] Every band: full width, 1280px container, 24px side padding, 96px vertical padding
- [ ] All spacing on the 8px scale
- [ ] Body 20–24px / 1.4, lead 500 weight, bold 700 at the same size
- [ ] One underlined word per big headline
- [ ] Pills 40px radius, black/white, fade to blue on hover/press
- [ ] No shadows; cards 16px corners
- [ ] Standard reveal motion only, reduced-motion respected
- [ ] Second-to-last band is the "Bring Samer to Your Stage." CTA on a photo, then the black footer
- [ ] Checked at 1440px, and against the `PHONE.md` checklist at 360/390/430/768px, no sideways scrolling

## How to work
- One focused change at a time. For bigger changes, give a short plan first.
- Preview locally and check laptop and phone before calling a change done.
- Commit each finished change with a clear message.
- Never put passwords or FTP/hosting details in code or chat. They go in GitHub Secrets.
