# l.pennyappeal.ca — ad landing pages

Static Astro site. One page per paid ad. Full rules for contributors (and Claude) are in `CLAUDE.md`.

## Edit a page's words
Open `src/content/landing-pages/<slug>.md`. Everything between the `---` lines is
editable text and settings; the paragraphs below the second `---` are the story text.
Keep the indentation and quotes as they are. Save, then preview with `npm run dev`.

## Swap a page's image
Put the new photo in `src/assets/landing-pages/<slug>/`, then change the file name
on the `image:` line (and update `imageAlt:` to describe the new photo).
Images are resized and converted automatically.

## Shared details (charity number, contact, footer, analytics IDs)
`src/data/site.json` — changes apply to every page.

## Commands
- `npm install` once, then `npm run dev` → http://localhost:4321/<slug>
- `npm run build` checks everything and builds `dist/`
- `npm run placeholders` lists text still marked `[PLACEHOLDER ...]`
