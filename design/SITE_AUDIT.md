# gospelar.com: audit before the redesign

Step 1 of the redesign. Written 31 December 2026 from the repository
(`gospelar-landing`, branch `main`, commit 87cdca8) and from renders of the
current site in headless Chrome at 390 px and 1440 px.

What the redesign keeps: **every page, the order of sections on each page,
and the wording.** What changes: the look (type, colour, layout, shapes,
pictures and how they're framed), the states and the motion.

## 1. What the site is

- **Product:** Gospelar, the Sunday School app for GOFAMINT churches. It has
  weekly lessons for every age group, two hymn books, the Holy Bible offline,
  quizzes, attendance, church admin and event registration, in English,
  Yorùbá, Igbo and Hausa.
- **Job of the site:** get members to install the app. Second jobs: send
  leaders to the church dashboard and admins to the main dashboard, send
  people to event registration, and take contact messages.
- **Audience:** church members on phones (most visits), plus teachers and
  church leaders who also use a desk.

## 2. Pages and their flow (kept as they are)

| Page | Sections, in order |
|---|---|
| `/` home | announcement bar → header and nav → **hero** "Sunday School, in your pocket." with six task shortcuts and two buttons → three facts (free, offline, four languages) → library ticker → "Everything your Sunday School needs, in one app." (6 features) → "A week of Sunday School, start to finish." (tabs: Student, Teacher, Church admin; 3 steps each) → "Every lesson in the language you pray in." → "Sunday School the way your church already runs it." → "Made for every member of every congregation." → "Built for every role at the church." (4 doors) → "Download Gospelar." → "We'd love to hear from you." → footer |
| `/app` | hero "Get Gospelar." → "One app for the whole of Sunday School." (6) → "Up and running in three steps." → "Your class and your church, in the same app." → FAQ → "Sunday School, in your pocket." → footer |
| `/about` | "Sunday School, made for every congregation." → "Every member, every language, every device." / "One church, one Word, many tongues." → "It works where your church meets." → "Bring Gospelar to your church." → footer |
| `/privacy`, `/terms` | long legal text: restyle only |

**Outside links that must keep working:** App Store (id6830133954), Google
Play (`com.gospelar.app`), church.gospelar.com, admin.gospelar.com,
register.gospelar.com, WhatsApp, email, Facebook, Instagram and X.
`.well-known/` (app links) and `app-ads.txt` must not move.

## 3. What exists to build on

- **Brand:** the logo (`logo.svg`, a blue "G" mark plus the word Gospelar)
  and Gospelar blue (`#1A56DB` on the site, `#1644E1` for the app icon).
  These are the product's identity and stay.
- **Photographs** (`images/web/`): church members studying, children's
  class, families, leaders, a convention, and book covers. They are real
  scenes of the audience. ❓ The hero photo (a man holding a Bible and a
  phone showing the app) looks AI-generated, and the `istockphoto-*` /
  `premium_photo-*` files in `images/` have no licence record.
- **Copy:** clear, specific and warm. It stays word for word. The only
  changes would be typographic: the checker flags middots and trailing
  arrows (→) as template chrome, and I'd drop the decorative arrows only if
  you agree.

## 4. What the checks measured

| Check | Result |
|---|---|
| Fingerprint | **100% match with the "framework default" look** (shadcn/Tailwind starter): Inter, white page, no tinted neutrals, blue accent, 16 px+ corners, soft shadows |
| Tells | 3 strong: default look; no pressed state on any control; content starts invisible (`[data-reveal] { opacity: 0 }`). Plus 7 weak ones: three equal cards ×5, uppercase eyebrows, a 21-size type ramp, middot/arrow chrome, "Learn more" ×4, em-dash sentence shapes, the same fade-up on every block |
| Render, 1440 px | whole sections blank in screenshots: they wait for a scroll animation, so crawlers and slow phones can miss them |
| Render, scroll | at 6752 px, "Built for the way you teach" stayed invisible after scrolling stopped |
| Type | 15 font sizes in use (11–80 px); 22–26 spacing values, ~40% off the 4 px grid; 6 corner radii |
| Targets | 10+ links under 24×24 px (fails WCAG 2.2 target size); 8+ under 44 px on phones |
| First screen | 17 controls on desktop: no single clear action |
| Speed | LCP fine (local); the hero photo is the big image |

**What already works and stays:** the copy; the page order; the real photos
of members; the Student / Teacher / Church admin tabs; the "doors" for each
role; the app badges and QR code.

## 5. Stack and hosting: differences from the RieRa spec

The attached method was written for a new React marketplace on Namecheap.
gospelar.com is different, so I'd adapt it like this:

- **Stack: stay plain HTML + one CSS file + a small JS file** (no React or
  Framer Motion). The pages are content, not an app. Static HTML gives the
  best speed and search ranking, keeps the flow exactly as it is, and needs
  no build step. Calm motion is done with **CSS scroll timelines and View
  Transitions**, which run off the main thread, plus a few lines of JS where
  needed. That matches the spec's motion table (reveal, hero sequence, hover
  lift, carousel, page fade) without its cost.
- **Hosting: Vercel, not Namecheap.** The site deploys from
  `JohnBusayo14/gospelar-landing` `main`. **A push is a live deploy**, so
  nothing is pushed until you say so. Step 5 becomes: a Vercel preview, then
  your OK, then production.
- `design/` (these notes, the style guide, the state sheet) is listed in
  `.vercelignore`, so it never appears on gospelar.com.

## 6. Plan (stop after each step)

| Step | Deliverable |
|---|---|
| **1. Audit** | this file |
| **2. Design system** | world study; palette board ranked for the category; **three directions** of the real home hero to choose from; then `DESIGN.md`, `design.json`, tokens, a state sheet and a `/design/styleguide.html` with every component in every state |
| **3. Pages** | home, app, about, privacy, terms rebuilt on the tokens, same flow and words, with scroll motion; renders at 390/820/1440, two rounds of look-and-fix |
| **4. QA** | tell check and fingerprint clean; WCAG 2.2 AA (contrast, 24 px targets, focus, keyboard, reduced motion); no-JS and crawler view complete; Lighthouse ≥ 90; SEO meta, sitemap, JSON-LD kept |
| **5. Deploy** | Vercel preview link → your approval → push to `main` (production) → live checks |

## 7. Questions for the owner

1. **Gospelar blue:** keep it as the lead colour (my assumption, since it's
   the app icon), or may the site use a different lead with blue kept for
   the logo and buttons?
2. **Three words** for how the site should feel, and **one it must never
   feel like.**
3. **Sites or things you admire** (any medium), and one you dislike.
4. **Photos:** do you have real photos of GOFAMINT Sunday School classes or
   conventions I can use? Is the AI-looking hero photo OK to replace? What
   is the licence for the iStock / Unsplash Premium files?
5. **Arrows and middots** in buttons and lists: OK to drop them as
   decoration? The words themselves stay.
6. **Stack and hosting** as in section 5: OK?
