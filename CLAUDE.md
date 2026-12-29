# Penny Appeal Canada — ad landing pages (l.pennyappeal.ca)

One landing page per paid ad, built to turn ad clicks into donations. About 30
pages are planned, several per program. Astro, fully static, hosted on
Cloudflare Pages from GitHub, with `l.pennyappeal.ca` pointed at it by CNAME.

These are standing rules. Follow them in every session.

## Hard rules

1. **Keep it static.** No server-side functions, Workers, SSR adapters or
   anything that needs a server, unless the user says yes first.
2. **Never deploy or push** (git push, Cloudflare, anything) without asking.
3. **Every page is noindex.** That comes from the `<meta name="robots">` tag in `BaseLayout.astro`
   plus `X-Robots-Tag` in `public/_headers`. `robots.txt` stays allow-all, so ad
   platforms can fetch pages and search engines can see the noindex.
4. **Never change shared components for one page's needs without asking.**
   Shared means anything in `src/components/`, `src/layouts/`,
   `src/templates/` and `src/styles/global.css`, because editing them changes
   every page. Use the page's design options first. If they don't cover it, add
   a page-only style or component in `src/page-overrides/<slug>/` (see below).
5. **Accuracy.** Never invent statistics, impact figures, quotes, testimonials,
   stories or claims. Use only facts the user gave. If something is missing,
   ask, or leave a clearly marked `[PLACEHOLDER: ...]`. Placeholders show up
   highlighted in yellow on the page, and `npm run placeholders` lists them.
6. **Site-wide details are never hard-coded.** Charity number, contact, footer,
   socials, logo, tax receipt and Zakat wording, donation defaults and analytics
   IDs all live in `src/data/site.json`.
7. **Mobile first.** Most visitors come from ads on phones. Check every page at
   360×640, 390×664 and desktop (1366×720, 1440×900).
8. **Minimal third-party scripts.** Each one slows the page and can fail during
   peak campaigns (Ramadan). Today the only ones are GA4 and the Meta Pixel. Both
   load only when their ID is set in `site.json`, and only after page load. Ask
   before adding anything else.
9. **Meta Pixel ID is pending.** The user will provide it later and asked to be
   reminded. While `analytics.metaPixelId` in `site.json` is empty, ask for it
   at the end of any session that works on this site.

## Structure

```
src/content/landing-pages/<slug>.md    one file per page: all copy + design options
src/assets/landing-pages/<slug>/       that page's images (optimised at build)
src/data/site.json                     shared details for every page
src/data/programs/<program>.json       program-level approved facts + checkout links
src/content.config.ts                  schema: a missing or mistyped field fails the build clearly
src/pages/[slug].astro                 the one route that renders every page at /<slug>
src/templates/registry.ts              allowed template / section / style names
src/templates/index.ts                 template name → component
src/templates/Standard.astro           the "standard" template
src/components/                        shared sections: Hero, DonationForm, ImpactPoints, Story,
                                       Benefits, Stats, HowItWorks, Trust, FAQ, FinalCTA, Footer,
                                       StickyDonateBar, DonateButton, Icon, Logo, T
src/layouts/BaseLayout.astro           <head>, noindex, fonts, analytics, UTM pass-through
src/lib/page.ts                        builds page data: program, donation links, {token} filling
src/page-overrides/<slug>/style.css    optional page-only CSS (inlined on that page only)
src/styles/global.css                  design tokens + buttons (shared)
ads/<slug>.jpg                         the ad creative each page matches (reference only)
public/_headers, _redirects, robots.txt  Cloudflare Pages config
scripts/check-placeholders.mjs         lists unfilled placeholders
```

Content tokens usable in page text: `{amount}` (preselected amount, e.g.
$1,400), `{charityNumber}`, `{taxReceipt}`, `{zakatPolicy}`, `{programName}`.

## Per-page design options (frontmatter `design:`)

| option | values |
|---|---|
| `template` | `standard` (more later: emergency appeal, story-led, seasonal/Zakat, monthly giving) |
| `sections` | ordered list from `hero, donate, impact, story, benefits, stats, why, inscription, how, trust, faq, final-cta` |
| `accentColor` | hex. Used for donate buttons (default orange `#EF7C00`) |
| `backgroundColor` | hex. The page colour: hero, story and final CTA bands, and the water (default Zakat green `#025749`; Thirst Relief uses `#00A6CE`) |
| `heroStyle` | `arch` (photo in a pink arch on brand colour), `arch-bleed` (as the Zakat ads: the photo runs full width behind the arch, softly blurred, with twinkling stars; set `hero.backgroundImage`, `backgroundPosition`, and `backgroundBlur` in px, where 0 = sharp), or `fullbleed` (photo behind text, as the reference site) |
| `buttonStyle` | `pill`, `pill-outline`, `square` |

**Infographic sections** (all animate on scroll, CSS plus small inline scripts, reduced-motion safe):
- `benefits`: "what the well does". A water drop (the well) fills, then pipes draw out
  to 2–4 everyday uses (`uses[].icon/label`) with droplets running along them.
  An optional `burden` band follows: a full-bleed photo, a "before / with a well"
  journey drawn as two tracks (a long walk vs a short one), and chips for what the
  time saved goes to.
- `stats`: 1–4 numbers in water tanks: the water rises with a moving surface while the
  number counts up, and the number turns white where the water covers it. **Figures must come from
  the user.** Add `source` for any third-party figure.
- `why`: "why it matters". A tall photo with water rising over its foot, the ask as the
  headline (`{amount}` in the heading is set in the number face), body text, and up to
  4 `points` that tick in.
- `inscription`: "build it in their name". A plaque photo (a cut-out PNG/WebP works
  best) on a water disc with a pulsing `hotspot`, and a live plaque preview that updates
  as the donor picks a dedication and types a name. The name is **not sent anywhere**;
  say in `note` how donors give it.
- `donation.custom`: an optional "Custom amount" option in the donation box that
  links to a page where the donor enters their own amount.
- `how`: 2–4 steps joined by a pipe that fills with water as you scroll (vertical on
  phones, across on desktop). Each step lights up when the water reaches it, and
  a step's `list` ticks in.
- Icons for these come from `src/components/Icon.astro`. Their names are in
  `ICON_NAMES` in `registry.ts`.

**Adding a template:** add its name to `TEMPLATE_NAMES` in
`src/templates/registry.ts`, create `src/templates/<Name>.astro` (copy
`Standard.astro`), and register it in `src/templates/index.ts`. Add new
sections the same way (`SECTION_NAMES` + a component + a `case` in the
template). Ask before changing an existing template.

## Design summary (from test-caribbean.netlify.app/thirst-relief)

- **Colours:** ink `#231F20`, ink-2 `#55504F`, paper `#FFFAF3`, soft `#FDF1E4`,
  line `#ECE6E0` (paper and soft are now white `#FFFFFF`, at the user's request), orange `#EF7C00` (deep `#C96500`) for every donate button,
  thirst blue `#00A5CE` / `#006F8A`, navy `#062A33`, Zakat green `#025749`,
  pink `#E8578A` (the Zakat ads' arch and rule). Thirst Relief ads use water blue
  `#00A6CE` as the page colour (`design.backgroundColor`). Zakat green stays the
  site default for pages that don't set one. From the page colour, `global.css`
  derives `--bg-deep` (the bands behind white text, e.g. `#00779C` for the blue)
  and `--bg-ink` (the page colour as text on paper). Small white text always sits
  on `--bg-deep`, never on the bright colour itself.
- **Fonts (self-hosted, no Google Fonts calls):** Outfit Variable for
  everything (headings 700–800, body 400 at 16–17px, labels 500–600 uppercase
  with 0.12–0.3em tracking). Fraunces Variable for display serif moments: the
  ad-matching headline, the amount, and italic accent words.
- **Numbers:** every number (amounts, counters, step numbers) uses `--num`
  (Outfit 800, tabular figures), not the serif.
- **Spacing:** side padding `clamp(18px, 4.4vw, 72px)`, section padding
  `clamp(56px, 9vw, 120px)`, max content width `clamp(1180px, 84vw, 1640px)` (grows on
  big screens; components also scale up at 1400px+), corner radius 18px.
- **Buttons:** uppercase pill, 700 weight, 0.12em tracking, min height 56px,
  with a small dot on the right. Full-width on mobile.
- **Components:** hero (arch or full-bleed), donation panel (white card with
  the amount preselected), big-number impact strip with hairline dividers,
  photo + story band on brand colour, trust cards, `<details>` FAQ, wave into
  the final CTA band, dark ink footer, mobile sticky donate bar.
- **No site navigation** on landing pages: logo only. Every link that isn't
  "donate" is a leak.

## Quality bar: Ascension level

Every page must reach the user's `/ascension` standard (Awwwards-level art
direction) **inside** the Penny Appeal design system above and the speed rules
below. Before building, write the 6-line brief from the ascension skill's
`references/art-direction.md`. Before delivering, run its quality gate at
1440×900 and 390×844, and report the scores.

The shared design layer that does this today:
- **Concept:** "Your Zakat fills the well." The **water line** is the through-line,
  through `Water.astro` and the `--wave-mask` in `global.css`. It appears in the
  hero arch (water rises on load and the ask sits on its surface), the gift-card
  well gauge, the width-filling impact number (it fills with water on scroll),
  and the closing arch.
- **Compositions:** arch hero (or full-bleed); a gift card overlapping the hero
  edge; a width-filling number with hairline rows; a full-bleed photo with type
  crossing its edge; a 4-column trust band on soft paper; a FAQ with
  display-serif questions; an arch close; a plain dark footer (no wordmark banner).
  Adjacent sections never share a composition.
- **Motion:** CSS only, plus one IntersectionObserver (`data-reveal` /
  `data-inview` → `.is-in`). Hero: line rise + blur, the arch stroke draws,
  sparkles twinkle, water rises. Buttons have rolling labels. Everything honours
  `prefers-reduced-motion`. No GSAP, Lenis, WebGL or CDN scripts: they would
  break the speed and third-party rules.
- Avoid the "AI tells": no eyebrow on every section, and at most one italic
  accent per heading.
- **Hero copy hierarchy is active, not descriptive:** an optional small italic
  lead-in (`hero.headlineLead`, e.g. "Before Eid,"), then a huge uppercase
  command (`hero.headline`, e.g. "Build a well") with one word boxed in white
  (`hero.highlight`), then an optional serif line after it (`hero.headlineTail`,
  e.g. "and give hope to an entire community"). The amount follows as a white tag, with `hero.subhead`
  beside it saying what the gift does, and then the CTA in the first person
  ("Build my well · {amount}"). `finalCta.lead` + `heading` repeat the pattern.

## Message match (the main goal is conversions)

- The page headline echoes the ad's headline and wording.
- Match the ad's offer, ask amount, tone, colours and imagery. The hero image is
  the same as or close to the ad's photo. Crop a portrait version if the ad is
  cropped tight.
- The CTA continues the ad's CTA.
- **First screen (no scrolling), on mobile and desktop:** headline, hero image,
  the ask (amount) and a visible donate button.
- Pick the section order that best supports the ad.

## Donation form and tracking

- Checkout is external: `donate.pennyappeal.ca/checkout?...`. Each product's
  checkout link (fund and amount built in) lives in the program file
  (`products[].checkoutUrl`). A page picks it with `donation.options[].productId`,
  or gives a `url` directly. `donation.preselected` must match an option.
- Keep checkout links exactly as provided. They are double-encoded on purpose.
  Tracking params are appended, never re-encoded.
- `BaseLayout` copies `utm_*`, `fbclid`, `gclid`, `wbraid` and `gbraid` from the
  landing URL onto every `a[data-donate]` link. It defaults `utm_campaign` to the
  slug and adds `lp=<slug>`. The list is in `site.json` → `donation.passThroughParams`.
- Donate clicks send GA4 `begin_checkout` and Meta `InitiateCheckout`, but only
  when those IDs are set.
- Tagged ad URL format:
  `https://l.pennyappeal.ca/<slug>?utm_source=<platform>&utm_medium=paid&utm_campaign=<slug>`

## Images and speed

- Put originals in `src/assets/landing-pages/<slug>/`. Never put them in
  `public/`. Astro outputs AVIF and WebP at several widths, with a JPEG
  fallback. The hero uses `loading="eager"` and `fetchpriority="high"`;
  everything else is lazy.
- Every image needs descriptive alt text in the frontmatter. Describe what is
  in the photo, not the campaign.
- Target: Lighthouse mobile performance 95+ and CLS 0. The SEO score is low on
  purpose (noindex).
- No animation libraries, no smooth-scroll, no WebGL on landing pages. Motion is
  CSS-only (see "Quality bar"). The hero must stay LCP < 2.5s on mobile.

## How to add a new page (don't write new layouts)

1. Get the per-page details below from the user.
2. Save the ad to `ads/<slug>.jpg` and the page images to
   `src/assets/landing-pages/<slug>/` (with descriptive file names).
3. Copy an existing `src/content/landing-pages/*.md` to `<slug>.md` and edit
   the copy, images, donation and design options. If the program is new,
   create `src/data/programs/<program>.json` first, with approved facts only.
4. `npm run build`. Fix any schema errors it reports, and check
   `npm run placeholders`.
5. Preview at mobile and desktop sizes. Confirm the first screen shows the
   headline, image, ask and donate button.
6. Report the checklist (message match, fund and preselected amount, that every
   figure came from the user's list, image sizes, noindex), the placeholders
   left, the tagged ad URL, and how to edit the page.

### Per-page details checklist (what the user provides)

- Ad creative (image), and the ad's headline and CTA
- Slug (e.g. `zakat-well-pakistan`)
- Program (e.g. `thirst-relief`)
- Page images (used instead of the ad unless told otherwise)
- Campaign / fund
- Donation form link or embed code (checkout URL with fund and amount)
- Key facts and figures. Use **only** these.
- Ask amounts
- Deadline or urgency (or "none")
- Ad platform (Meta, Google, …)
- Any new site-wide details for `site.json`

## Commands

```bash
npm install
npm run dev            # http://localhost:4321/<slug>
npm run build          # type-check + build to dist/ + list placeholders
npm run placeholders   # list unfilled placeholders (add -- --strict to fail on any)
```

Cloudflare: the project `pac-landing-pages` is a **Worker with static assets only**
(set up through Workers Builds from GitHub). Build command `npm run build`, deploy
command `npx wrangler deploy`, Node 22 or newer (from `.node-version`).
`wrangler.jsonc` tells Wrangler to upload `dist/` as plain files. Never remove it:
without it, `wrangler deploy` tries to convert the site to server mode by adding
the Astro Cloudflare adapter, which breaks the build and the static-only rule. The bare domain redirects to
pennyappeal.ca (`public/_redirects`).
