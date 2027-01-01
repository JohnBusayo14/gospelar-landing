# Design: gospelar.com

Read this before designing or changing any page. It records decisions already
made; follow them. To change one, change it here first, with a reason.

Numbers live in `design.json`; tokens are generated with
`python3 <human-design skill>/scripts/tokens.py design/design.json --css assets/tokens.css`.
Components live in `assets/gospelar.css`; every state is drawn in
`design/styleguide.html`.

## Subject

- **What it is, for whom:** the website of Gospelar, the Sunday School app for
  GOFAMINT churches: weekly lessons for every age group, two hymn books, the
  Holy Bible offline, quizzes, attendance, church admin and events, in
  English, Yorùbá, Igbo and Hausa. Its readers are church members (mostly on
  phones), teachers and church leaders.
- **The one job:** get members to install the app. Second jobs: send leaders
  to church.gospelar.com and admins to admin.gospelar.com, send people to
  event registration, take contact.
- **Where and how it is used:** phones on mobile data, often after a church
  announcement; desks for leaders.
- **Surfaces:** marketing site (5 pages, static HTML on Vercel).

## The subject's world

- **Materials and objects:** the Holy Bible (black leather, gilt-edged pages,
  two-column print), the Gospel Hymn Book and Church Hymnal (numbered
  hymns), the Sunday School manual (lesson number, memory verse, Bible
  passage), exercise books and blue ballpoint pens, red velvet banquet chairs
  with gold frames, aso-ebi and ankara fabric, the attendance register.
- **Its documents:** the manual's lesson page; hymn numbers in the margin; Bible
  references written "John 3:16"; the church bulletin; the attendance roll.
- **Colours, each with its source:** Gospelar blue (the app icon, #1644E1);
  gilt (the fore-edge of a Bible's pages, #E2B654); the deep blue of a hymn
  book's cloth (#102F8F); page white.
- **Terms that appear as content:** age groups (Adult, Youth, Intermediate,
  Children), the four languages, the two hymn books (G.H.B., C.H.), the
  Holy Bible, Victory Month.
- **Category conventions kept:** app-store badges and a QR code; visible
  navigation on desktop; Sign in at top right; plain legal pages.
- **Category habits refused:** the stock smiling-person hero, icon-in-a-box
  feature cards, the floating tilted phone with a glow, the indigo SaaS look.

## Voice

| Word | Means on screen | Does not mean |
| --- | --- | --- |
| reverent | a Bible-and-hymnal serif for headings, unhurried space, one ornament | dark, gothic, ornate |
| warm | real people from real churches, gold on blue, first-person copy ("we'd love to hear from you") | beige, cute, rounded everything |
| clear | Noto Sans text at 17px, every letter of Yorùbá, Igbo and Hausa drawn by the font, big targets | cold, grey, small |

## Decisions

| Decision | Choice | Reason (names the subject) |
| --- | --- | --- |
| Text face | **Noto Sans** 400 and 600 (variable) | Draws every Yorùbá, Igbo and Hausa letter, tone marks included (tested: 0 missing of ẹ ọ ṣ ị ụ ṅ ɓ ɗ ƙ ƴ ǹ ₦). It is Google's "no tofu" family, made so no language falls back to another font. Lost: Andika (warmer, but its single-storey letters read childish in leader copy) and Inter (the default look this redesign is leaving). |
| Display face | **EB Garamond** 500 and 500 italic | The old-style face of printed Bibles and hymnals, and it also draws all three languages. Lost: Charis SIL (direction A; bookish but heavy in large sizes) and Gentium Book Plus (lovely, but too calligraphic at 96px). |
| Mono or data face | none | The site shows no code. Figures use Noto Sans tabular numerals. |
| Type scale | 13 · 15 · 17 · 21 · 28 · 40 · 60 · 96 px; base 17 | About ×1.4 per step: 8 sizes, down from 15. The top three are fluid (`--text-5` to `--text-7`). 96 is the hero only. |
| Ground | page white tinted a trace toward the blue (#F5F8FD) | Long reading sections sit on paper; chapters of field blue sit on top of it. |
| Neutrals | near-grey with a slight blue tint (generated) | They carry the reading text and must stay quiet beside a strong blue. |
| Palette | started from figma-53 "Cobalt sky"; moved to the app icon's blue and a Bible's gilt | See design.json `color.palette.source`. |
| Harmony | complementary: blue (264°) against gilt (85°) | The two colours of a Bible on a church table. |
| Primary | `--accent` #1A4EDA: links, primary buttons on light ground, focus | The app's own blue, so the site and the icon agree. |
| Secondary | `--second` #1745C2 "field": the ground of the hero and of chapter blocks | One hue, two jobs: actions and the big brand fields. |
| Highlight | `--highlight` #E2B654 gilt: the main button on blue, the gilt edge, the announcement tag on deep blue | Gold marks the one action and the ornament. Never text on light ground. On field blue it is 4.1:1, so only for buttons, icons and text ≥24px; text in gold sits on `--field-deep` (6.1:1). |
| Deep blue | `--field-deep` #102F8F: announcement bar, footer | A hymn book's cloth binding; frames the page top and bottom. |
| Density | airy | Reading and deciding, mostly on phones. |
| Layout concept | **a hymnal page**: a wide text column hung from the left edge, a narrow margin column for numbers and labels (like hymn numbers in the margin), hairline rules between entries | Lists and rules instead of card grids; the margin carries the small labels. |
| Shape | controls 4px, media 2px, panels 8px | Printed matter has near-square corners; 4px keeps buttons friendly to the thumb without pills. |
| Depth | hairline rules; one soft shadow only under photographs | Flat like print; the photo is the one object lifted off the page. |
| Imagery | real photographs of Nigerian church life (CC0 now, GOFAMINT's own later), the real book covers, real app screens | Real people, not stock models or generated images. |
| Motion | **"settles, like a page turned"**: short (150 to 360ms), one ease-out, no bounce | Calm and reverent; things arrive and rest. |
| Copy voice | the owner's existing wording, word for word | Kept by request. Only decorative arrows (→) on buttons are dropped. |

## Signature

**The gilt edge.** A thin, finely striped gold edge (about 10px, stripes 2px
gold, 1px shade) runs down the right side of photographs and blue chapter
blocks, offset like the fore-edge of a closed Bible. It draws itself down
once, the first time it scrolls into view. It is the only ornament on the
site; nothing else is gold except the main action.

## Refusals

1. No gradients, glows or glass. The blue is solid, like the app icon.
2. No icon-in-a-box feature cards or rows of three equal cards; features are
   ruled lists, real covers and real screens, in unequal space.
3. Gold never carries text on a light ground and never marks anything but the
   main action or the gilt edge.

## States (every interactive component)

Rest, hover, focus-visible, pressed, busy, disabled. All drawn in
`design/styleguide.html`.

- **Focus:** 2px ring, 2px offset, in `--accent` on light ground and in white
  on blue ground (both ≥3:1).
- **Pressed:** scale .97 in 80ms, before anything else happens.
- **Busy:** links that leave for an app store or a dashboard show "Opening…"
  with a spinner until the page leaves; they keep their width and full
  opacity.
- **Disabled:** not used on this site except in the style guide.
- **Data views:** none. The site has no live data (no forms, no lists from a
  server), so loading, empty, error and partial states don't apply. If a form
  is ever added, draw them first.

## Fonts and licences

| Face | Source | Licence | Files |
| --- | --- | --- | --- |
| EB Garamond 500, 500 italic | Google Fonts (github.com/google/fonts, ofl/ebgaramond) | SIL OFL 1.1 | `assets/fonts/eb-garamond-500*-{latin,latin-ext,vietnamese}.woff2` |
| Noto Sans variable 400–600 | Google Fonts (ofl/notosans) | SIL OFL 1.1 | `assets/fonts/noto-sans-{latin,latin-ext,vietnamese}.woff2` |

The three subsets together draw English, Yorùbá, Igbo and Hausa: ẹ ọ and the
combining tone marks are in the vietnamese subset, ṣ ɓ ɗ ƙ ƴ ₦ in latin-ext.

## Pictures and licences

| File | Shows | Source page | Photographer | Licence | Downloaded | Changes |
| --- | --- | --- | --- | --- | --- | --- |
| class-in-session | church members in a class session, red banquet chairs | commons.wikimedia.org/w/index.php?curid=187972221 | Galadima002 | CC0 1.0 | 31 Dec 2026 | resized, re-encoded |
| elders-taking-notes | elders writing notes during a study session | commons.wikimedia.org/w/index.php?curid=187972212 | Galadima002 | CC0 1.0 | 31 Dec 2026 | resized, re-encoded |

CC0 covers copyright only; the people are identifiable. Confirm with the
owner before launch, or replace with GOFAMINT's own class photos.

## Scroll motion (marketing pages)

- **On load (hero):** the words and photo are there at first paint. Only the
  photo settles from scale 1.04 to 1 (1200ms), and the gilt edge draws down
  (scaleY 0 to 1, 900ms, 200ms delay). Both are decorative layers, never the
  text.
- **The one scene:** "A week of Sunday School, start to finish." As the
  section scrolls through, a gilt line runs down the margin through Monday
  to Saturday, Sunday and After class, scrubbed by scroll position: the week
  fills in.
- **Quiet entrances** below the fold: 24px rise and fade, entry 0% to cover
  28%, siblings staggered by range (no script).
- **Page change:** cross-document View Transitions, a 200ms fade between pages.
- Everything is inside `prefers-reduced-motion: no-preference` and
  `@supports (animation-timeline: view())`; without them the page is static
  and complete. To be checked with `render_check.py --motion` in step 4.

## Directions considered

| Direction | Bet | Why rejected or chosen |
| --- | --- | --- |
| A. The exercise book | type-led: ruled exercise-book page, blue ballpoint ink, Charis SIL | Rejected by the owner (31 Dec 2026). Quietest; small photo; blue only as ink. |
| B. The church hall | photo-led: full-bleed class photo, banquet-chair red, Andika | Rejected by the owner (31 Dec 2026). Shortcuts pushed below the photo; needs strong photos on every page. |
| **C. Blue and gilt** | colour-led: field of Gospelar blue, Bible gilt edge, EB Garamond + Noto Sans | **Chosen by the owner, 31 Dec 2026.** |

## Taste (corrections from the owner)

- 31 Dec 2026: "keep the blue" → Gospelar blue stays the lead colour.
- 31 Dec 2026: "replace the hero photo" → the AI-looking hero is replaced by a
  real class photo.
- 31 Dec 2026: keep the previous flow and the text → page order and wording
  unchanged.

## Decision log

- 31 Dec 2026: fonts must draw Yorùbá, Igbo and Hausa, because the product
  ships in those languages; the old heading face (Instrument Sans) missed 24
  of the letters.
- 31 Dec 2026: one colour mode (light), because the blue chapters already
  give the page its dark moments and members read in daylight on phones.
- 31 Dec 2026: static HTML and CSS, no framework, because the site is
  content and its search ranking and speed come first.
- 31 Dec 2026 (step 3): on phones the headline comes before the hero photo,
  because the photo first pushed "Sunday School, in your pocket." to the
  bottom of the first screen.
- 31 Dec 2026 (step 3): drawn phone chrome (status bar "9:41", tab bar) is
  dropped from the app page; the Library is shown with the real book covers
  on a paper card instead, because the covers are the real thing and the
  chrome was decoration.
- 31 Dec 2026 (step 3): stock photos (classroom, coffee-table study, joined
  hands, group with Bibles) are replaced by the two CC0 Nigerian church photos
  and the site's own convention and leaders photos, cropped to remove their
  broadcast caption bars. Closing blocks become the blue download band.
- 31 Dec 2026 (step 3): the library marquee is a static list; "Learn more"
  labels and count-up numbers are gone; the three app steps share the week
  rail with numbers in the margin.
- 31 Dec 2026 (step 4): the share image /og.png is drawn from design/og.html
  (1200x630, captured with headless Chrome) so it stays in the identity.
- 31 Dec 2026 (step 4): paper surfaces inside blue (menus, cards) use the
  blue focus ring; the deep-blue announcement link uses white. Escape returns
  focus to the menu button.
- 31 Dec 2026 (step 4): the hero photo is preloaded only at desktop widths,
  where it is in the first screen; on phones it sits below the shortcuts.
- 31 Dec 2026: the owner approved all four photos (two CC0 church photos,
  the convention and leaders photos) for use on the site; keep them.
- 1 Jan 2027 (round 2): the owner found the site too wordy. Main-column
  text is about half (home 950 to 547 words, app 632 to 432, about 253 to
  143); menu descriptions are gone; each feature keeps one line. The hero
  task shortcuts are dropped because the header and the doors already list
  those tasks.
- 1 Jan 2027 (round 2): six more CC0 photos from the same Northern Nigeria
  conference set (four by Galadima002, one by MOIBARDE), served up to 2000px
  wide. The convention and leaders photos leave the site: they were
  low-resolution broadcast frames.
- 1 Jan 2027 (round 2): motion, all CSS scroll timelines inside
  reduced-motion and @supports guards, except one script: the hero lesson
  title changes language every 2.6s, because switching language is the
  app's own job. It runs only in view, has a pause button (WCAG 2.2.2),
  and only the visible translation is rendered. The rest: covers fan out
  of a stack, photos open from the gilt edge and drift, week dots light up
  in turn, the header deepens and the logo settles as the page scrolls.
- 1 Jan 2027 (round 2): on phones the four library covers are a 2x2 grid,
  not a side-scroller, so none are hidden off screen.
