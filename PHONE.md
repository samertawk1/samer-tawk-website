# samertawk.com — Phone view design standard

Companion to `CLAUDE.md`. Everything in `CLAUDE.md` applies on phone too (colours, font, buttons, no shadows, page flow). This file says what changes on smaller screens. Where the two files disagree on a phone detail, this file wins.

**Main idea: the phone view is redesigned, not shrunk.** Everything stacks into one column, headlines get much smaller, short blocks are centred, and phone-only photos (cropped tall) replace the laptop ones.

Test every page at 390px (main phone), 360px (small Android), 430px (large iPhone) and 768px (tablet).

---

## 1. Breakpoints
| Name | Screen width | What changes |
|---|---|---|
| Desktop | 992px and up | The full design |
| Tablet | 768–991px | Nav links collapse into the hamburger menu. Layouts can stay 2-column |
| Large phone | 480–767px | One-column layout, phone images, phone type sizes |
| Small phone | below 479px | Smallest type sizes, tighter gaps |

Use exactly these breakpoints in every stylesheet (`@media (max-width: 991px)`, `767px`, `479px`). No other breakpoint values.

## 2. Type scaling
Rule: **the bigger the text, the more it shrinks.** Headlines drop to about a third or half of their laptop size. Body text drops a little. Small text, labels and stat numbers barely change. Line height stays about 1.4 for text and 1.1–1.2 for headlines.

Phone heading scale: **20 / 24 / 28 / 32 / 40px** (laptop scale is 24 / 32 / 48 / 64 / 96px).

| Element | Laptop | Phone (390px) | Weight | Line height |
|---|---|---|---|---|
| Hero H1 | 96px | 40px (36px only if the longest word won't fit) | 700 | 1.1 |
| Statement H2 ("The Power of Mindset.", "Bring Samer to Your Stage.") | 96px | 40px | 700 | 1.1 |
| Section H2 | 64px | 32px | 700 | 1.2 |
| Sub-section H2 | 48px | 28px | 700 | 1.2 |
| Card title / H3 | 32px / 24px | 24px / 20px | 700 | 1.3 |
| Pull quote | 32px | 24px | 400–700 | 1.4 |
| Stat number | 48px | 40px | 600 | 1.0 |
| Stat label | 20px | 16px | 400 | 1.4 |
| Body / hero subheading | 20–24px | 18px | 400 | 1.5 |
| Lead / intro | 20–24px | 18–20px | 500 | 1.4 |
| Small body / captions | 18px | 16px | 400 | 1.5 |
| Buttons | 18–20px | 16px | 600 | 1.5 |
| Navbar "Book Samer" pill | 18px | 14–16px | 500 | 1 |
| Menu links (in the open menu) | 16px in the bar | 20px | 400 | 1.5 |
| Tag / eyebrow | 16px | 14px | 700 | 1.5 |
| Footer fine print | 14–16px | 14px | 400 | 1.5 |

Rules:
- On every screen size the hero H1 is the biggest text on the page. No section heading may be larger.
- Nothing below 14px. Form inputs use 16px or more so iPhones don't zoom in when you tap them.
- Headlines must never overflow or break mid-word. Shorten the line, or step down one size, before allowing a break.
- Use fixed values per breakpoint (or `clamp()` that ends exactly on these values). Avoid in-between sizes.

## 3. Layout changes
- **Every 2-column grid becomes 1 column:** split image/text bands, the About story, timelines, "Five reasons", the footer.
- **Text comes first, then the photo.** In each band the headline and copy sit on top and the photo comes after.
- **Rows turn into stacks:** the testimonial slider, card rows and footer link groups go vertical.
- **Fact rows become small grids:** 4–5 stat/milestone cards become a 2×2 grid (5th card centred below). A row of 3 short stats stays side by side.
- **Content width:** about 350px on a 390px screen. Side padding **20px** on every band (24px laptop).
- **Sideways-scroll rows become swipe sliders** with visible arrows or dots, never scroll-driven sideways motion.
- **Sticky and fixed parts:** only the navbar is sticky. No other sticky elements on phone.
- **No sideways scrolling** of the page, ever (check with the content at 360px).

## 4. Alignment changes
| Stays left-aligned | Switches to centred on phone |
|---|---|
| Hero headline and subheading | Statement headlines ("The Power of Mindset.", "The Power of Movement.") |
| About story and long reading text | Short headline + button blocks |
| Timelines and milestone text | Press and podcast section headings |
| Contact form | CTA band ("Bring Samer to Your Stage." + button) |
| — | Footer: logo, bio, social icons, link lists |

Rule: **long reading text stays left. Short headline + button blocks get centred on the phone.**

## 5. Navigation
- Navbar height **64px** (94px on laptop), black, sticky at the top.
- Logo on the left, about **96px** wide.
- Below 992px the nav links are hidden and a white hamburger icon appears on the right (44 × 44px tap area).
- The white **"Book Samer" pill stays visible** in the bar, between the logo and the hamburger, at 14–16px, padding 10px × 20px. It looks and behaves the same on every page, including Home.
- The menu opens as a full-width black panel under the bar. Links are left-aligned, 20px, uppercase, weight 400, white, padding 8px × 16px (at least 44px tall to tap). "Book Samer" is also the last link in the menu.
- Opening/closing the menu: 300ms ease-out. The hamburger turns into an ✕. The page behind doesn't scroll while the menu is open. Escape and tapping a link close it.

## 6. Buttons
- Buttons keep their pill shape (40px radius) and the colour rules from laptop (white on dark/photo, black on light).
- **Press state:** on tap the button fades to brand blue `#2860E8` with white text (0.4s), the same as hover on laptop. No hover effects on phone.
- **Hero:** the two actions stack vertically and centre. The "Watch…" link with the play icon on top, the pill below.
- **Forms go full width:** inputs and the Send button stretch edge to edge within the 20px padding, stacked.
- **Other buttons stay sized to their text.** Padding shrinks one step: 16 × 32px → 14 × 28px; 14 × 24px → 12 × 24px.
- Minimum tap size 44 × 44px for every button, link, arrow and icon. At least 8px between tap targets.

## 7. Images
- **Phone-only images replace the laptop ones** where the laptop photo is wide: hero backgrounds and Samer cut-outs, statement band photos, CTA band photo. Crop them tall (portrait) and serve them with `<picture>` and a phone `<source>`. Don't just re-position the laptop image with `object-position`.
- In the hero, text sits at the top and Samer's photo fills the lower half. Buttons sit at the bottom over a dark fade on the photo.
- **Decorations are hidden on phone:** vertical side labels (e.g. the vertical "PERSONAL COACHING" / "SPEAKING" text), signature graphics, image strips that only decorate, extra photo layers. A vertical label becomes a normal horizontal tag above the heading.
- **Photo-only bands get much shorter:** about 310–400px instead of 800px+.
- Size and compress phone images for phone screens (about 800px wide WebP/AVIF), `loading="lazy"` below the fold.

## 8. Spacing and length
| Item | Laptop | Phone |
|---|---|---|
| Side padding | 24px | 20px |
| Standard section padding (top/bottom) | 96px | 96px (kept) |
| Hero padding | 120–208px | 64–96px |
| Statement band padding | 128px+ | 128px or less (cut by half or more) |
| Gaps inside sections | 32–64px | 16–32px |
| Gap between heading and paragraph | 24–32px | 16–24px |
| Home hero height | ~800px | ~600–760px (fits one screen with the buttons visible) |
| Footer | ~540px | about 1000px is fine (stacked) |

- All spacing stays on the 8px scale (8, 16, 24, 32, 40, 48, 64, 80, 96, 128).
- Some bands get taller on phone because their columns stack. Image-only bands get much shorter.
- Aim to keep every page shorter on phone than on laptop by cutting decorations and big paddings, not content.

## 9. Motion on phone
Most motion is kept on phone. What changes is the motion that needs width.

| Animation | Laptop | Phone |
|---|---|---|
| Section fade-up (20px, 1s, ease-out) | Yes | Yes, identical |
| Stagger in reading order | 200ms steps | 200ms steps, same order |
| Hero load | 750ms per item, delays 100–600ms | 1000ms per item, delays 0–600ms |
| Rotating hero word | 1.2s slide, 2s hold | Same timing, shorter travel (smaller text) |
| Big image reveals | Standard 20px rise | May rise 40px, 1.5s, staggered up to 1.6s |
| Cards sliding sideways on scroll | Yes (300–400px) | Off. Cards are stacked instead |
| Long sideways-scroll rows | Slide on scroll | Swipe slider instead |
| Parallax backgrounds (clouds, mountains) | Yes | Yes, with less travel (about half), its own phone values |
| Logo marquee | One loop per 40s | Faster loop on small phones (about 15–20s; never so fast the logos can't be read) |
| Accordion | 300ms on click | Same, on tap |
| Hover effects | Colour fade to blue only | None (press state instead) |

Rules: keep the fade-up recipe; turn off scroll-driven sideways motion and replace it with stacking or swiping; respect `prefers-reduced-motion` exactly as on laptop.

## 10. Phone rules (summary)
1. Stack to one column, with text before its photo.
2. Cut headlines to the phone scale (20/24/28/32/40px); body 18px; keep stats and small labels almost the same.
3. Centre short headline + button blocks. Keep long reading text left-aligned.
4. Hide nav links behind a hamburger below 992px. Keep the "Book Samer" pill visible in the bar, and make it the last menu link too.
5. Make forms full width. Other buttons keep their text width. Every tap target at least 44px.
6. Use separate portrait-cropped images. Hide decorative extras.
7. Keep the fade-up recipe. Turn off scroll-driven sideways motion and replace it with stacking or swiping.
8. Keep 96px vertical rhythm for normal sections. Cut the giant hero and statement padding by half or more.
9. 20px side padding everywhere. No sideways page scrolling.

## Phone checklist for every page
- [ ] Tested at 360, 390, 430 and 768px
- [ ] Navbar 64px, logo left, "Book Samer" pill + hamburger right, identical on every page
- [ ] Hero H1 is the biggest text; headings on the 20/24/28/32/40 scale; nothing under 14px
- [ ] One column, text before photo, 2×2 grids for stat rows
- [ ] 20px side padding, 96px section padding, spacing on the 8px scale
- [ ] Short blocks and footer centred, long text left
- [ ] Hero actions stacked and centred; forms and Send full width; tap targets ≥ 44px
- [ ] Portrait phone images via `<picture>`; decorations hidden
- [ ] Fade-up motion only; no sideways scroll motion; reduced motion respected
- [ ] No horizontal overflow, no text overlapping photos without a dark fade behind it
