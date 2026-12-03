# Design audit: samertawk.com vs the design standard in CLAUDE.md

Measured 3 Dec 2026 on the live site and the latest GitHub code (they match), all five pages at 1440px (laptop) and 390px (phone).
Work through the fixes one at a time, top to bottom. After each fix, preview at both widths and commit.

## Already in line with the standard
- Montserrat everywhere, black navbar with the white 40px "BOOK SAMER" pill on every page, black footer.
- Body text 24px / 1.4 at weight 400, lead text weight 500. Bold phrases at the same size as their paragraph.
- Buttons are black or white at rest and fade to `#2860E8` on hover/press (`site-buttons.css`). No hover lift on the main buttons.
- Red brush underline on one word per big headline (Next, Movement, Mindset, Stage, Samer, Press).
- Home page flow: hero, proof strip in band 2, content, statement, "Bring Samer to Your Stage." CTA band, footer. Speaking ends the same way.
- No sideways scrolling on phone, one H1 per page, every image has alt text.

## Priority 1: visible inconsistencies (quick fixes)
1. **Phone hero is smaller than the section headings.** Home H1 is 34px on phone while "The Power of Movement." is 40px and "Bring Samer to Your Stage." is 43px. Make the hero H1 40–48px on phone and cap section H2s at 40px (`home-mobile-hero.css`, `site-type.css`).
2. **Remove all shadows.** Box-shadows on the home coaching photo and "Train with Samer" button (`home-coaching.css`), the speaking portrait (`speaking-intro.css`) and the press featured frames (`press.css`). Text-shadows on Speaking (hero copy, TEDx cover), About, Contact and the phone hero. Replace text-shadows with a dark gradient behind the text.
3. **One pill shape.** "Train with Samer" and "Watch Samer on Mish Masrahiye" use a 60px radius and bigger padding; every other pill is 40px. Set all pills to 40px radius, 16px × 32px padding.
4. **Contact "Send" button** is weight 400 and not uppercase. Make it 600, uppercase, same as other buttons.
5. **Card corners.** Milestone/stat cards (About, Speaking) use 32–38px corners; press video frames 22px, others 12/8/7/3px. Cards should be 16px; form fields 8px.
6. **Red only as underline.** The red ✕ on the About closing section (`.route-cross` in `about-closing.css`) uses red as an icon. Make it white/black, or redraw it as the brush stroke.
7. **Stray blues.** About "9 surgeries." uses `#459CFF`, the Speaking hero tag uses `#0644BD`, press hover uses `#84D6FF`. Use `#2860E8` or plain white/black.
8. **Remove leftover hover movement.** Press cards still lift 5px on hover (`.press-card:hover` in `press.css`); TEDx play button scales. No movement on hover.

## Priority 2: typography to the scale
9. **Section headings in all caps.** "WHERE OLYMPIC EXPERIENCE MEETS PERSONAL COACHING.", "AN OLYMPIAN'S EXPERIENCE. A SPEAKER'S PERSPECTIVE.", "HOW CAN SAMER HELP YOUR ORGANIZATION?" and "GO BEYOND" are typed in capitals. Rewrite in title or sentence case (hero H1s may stay uppercase).
10. **Off-scale sizes.** Hero rotating line 56px (use 48 or 64). Stat numbers 39/40/49/50px at weight 600 (use 48). "FEATURED IN & TRUSTED BY" and "WHAT CLIENTS SAY" are 32px weight 500; as tags they should be 16px weight 700 uppercase. Testimonial quote 64px (use 32–48). The Speaking "Samer" signature is 65px weight 400, and a 900-weight "×" sits on About. Keep to the scale and weights 400–700.
11. **Text too small.** Milestone card descriptions 13px, client job titles 14px, small tags 10–12px (Speaking language tag, Press labels), the "TAWK" signature 11px. Minimum 16px (14px only for footer fine print).
12. **Tinted text colours.** Text uses several near-blacks and blue-greys (`#081923`, `#05080B`, `#050707`, `#101725`, `#080B10`, `#DBE9F3`, `#CFE0EC`, `#48515B`). Use pure `#000` / `#FFF` (white or black at reduced opacity only where contrast stays AA).

## Priority 3: layout, rhythm and page flow
13. **No shared container or spacing scale.** Side padding varies (24, 28.8, 57.6, 64.8, 72, 86, 129, 288px) because it's set in %; vertical padding varies (25–340px). Create spacing variables on the 8px scale, one `.container` (max-width 1280px, 24px padding) and 96px band padding, then apply page by page.
14. **About: flat black bands touch.** Opening, milestones, life story and "Go Beyond" are four black bands in a row. Make the milestones band white (black cards with white text, or bordered cards), so the page alternates.
15. **Press: a ~7,000px light-grey stretch.** Media story, articles and TV bands are all `#F4F4F4`, then pale blue podcasts. Put one band on black or a full photo (e.g. TV & Podcasts on black) to break the run, and consider shortening the page (9,480px tall).
16. **Home: coaching and speaking intro look the same.** Both are photo-left, vertical label, uppercase heading on light blue. Give them different layouts (e.g. coaching as text-left/photo-right on white, or method cards).
17. **Speaking: proof comes too late.** The stats cards are band 6 of 7. Move them (or a logo strip of event clients) into the first 3 bands.
18. **Flat blue bands.** The home coaching band (`#BED6E1`) and the pale movement band are flat tints. Blue bands should be the topo texture, a mountain photo or the brand gradient; content bands flat black or white.
19. **Logo strip.** Home and Press each have their own scrolling logo strip with different code and speeds (30s vs 21s). Use one shared component on both (white/greyscale logos, same speed, paused for reduced motion).

## Priority 4: motion
20. **Many different reveal recipes.** Sections use 12, 15, 18, 22, 24, 25, 35, 42 and 45px rises with 0.85–2.6s durations and different easings and thresholds (0.12, 0.3, 0.5). Only the CTA band follows the standard. Replace with one shared reveal script and class: 20px, 1s, ease-out, 200ms stagger, triggered at 30%, plays once.
21. **Reduced motion.** Only some sections respect `prefers-reduced-motion`. Make the shared reveal, parallax and marquee all turn off for it.
22. **Bouncing "↓" arrow** in the hero loops forever. Let it play once or remove it (motion should end at rest).

## Priority 5: code and performance
23. **14 stylesheets on the home page,** with later files overriding earlier ones (`html body …` rules in `site-buttons.css`, `site-type.css`, `site-compact.css`). Merge into one `site.css` (tokens + components) plus one small file per page, and delete dead rules. Do this before big redesigns so changes stop fighting each other.
24. **Fonts.** Montserrat loads as five `.ttf` files (`assets/contact-montserrat-*.ttf`). Convert to WOFF2 (4 weights) with `font-display: swap` and preload the 400 and 700 weights.
25. **Images.** Several large PNG/JPEG photos (about-background.png, press-podcast-hero.png, recovery-*.jpeg, olympic-return.png). Convert to WebP/AVIF at the size they're shown.
26. **SEO and sharing.** Home, About and Contact have no meta description; no page has Open Graph tags, so links shared on WhatsApp/LinkedIn show no image. Add both to every page.

## Phone view (checked against PHONE.md at 390, 800 and 1024px)
Already fine on phone: one column on all pages, home hero text sits above the photo, navbar is sticky, contact form fields are full width, no sideways page scrolling.

27. **"Book Samer" pill hidden on the Home phone view** but shown on every other page. Show it on Home too, same size everywhere (14–16px, 10 × 20px padding).
28. **Navbar is 82px tall on phone.** Make it 64px with the logo about 96px wide.
29. **Hamburger appears too late.** At 800–991px the full nav and pill are squeezed into the bar. Collapse to the hamburger below 992px.
30. **Breakpoints don't match the standard.** Stylesheets use 1000, 900 and 700px. Switch everything to 991 / 767 / 479px.
31. **About hero shows the photo first** and pushes the text 400px down. Put "Hi, I'm Samer." and the intro on top, photo below (text before photo).
32. **Stat cards are one per row** (About milestones 1,600px tall, Speaking 1,120px). Use a 2×2 grid with the 5th card centred.
33. **Side margins vary** between 16 and 70px across pages (e.g. About closing 70px, milestones 53–58px, proof logos 46px). Use 20px on every band.
34. **Section padding varies** from 12 to 90px at the top and up to 340px at the bottom (Press media story 340px, About media story 220px, About closing 210px). Use 96px for normal sections and at most 128px for statement bands.
35. **Contact "Send" button** is 130px wide. Make it full width like the inputs.
36. **Vertical side labels** ("PERSONAL COACHING", "SPEAKING") still show on phone. Turn them into a normal horizontal 14px tag above the heading.
37. **Footer is left-aligned on phone.** Centre the logo, bio, social icons and link lists.
38. **Short statement blocks are left-aligned on phone** ("The Power of Movement.", "The Power of Mindset."). Centre them with their button.
39. **Phone photos.** Hero and statement photos are the laptop images re-positioned. Add portrait phone crops with `<picture>`, and shorten photo-only bands to about 310–400px.
40. **Tiny text.** The "TAWK" signature text on Speaking is 11px on phone (minimum 14px).

## Parts of the standard that don't apply yet
- **Newsletter band, books section, expedition pages and glass panels:** there's no matching content on the site. Use them only if those sections are added.
- **Method cards (blue gradient):** not used yet. A good fit for the planned coaching page (e.g. strength, endurance, recovery, mindset).
- **Rotating hero word:** the hero already rotates "Your strength. / Your confidence. / Your comeback." Align its timing with the standard (2s hold, 1.2s move).
