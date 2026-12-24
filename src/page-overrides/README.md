# Page-only overrides

When a page needs a design change that its frontmatter design options can't do,
put it here — never in a shared component.

- `src/page-overrides/<slug>/style.css` is inlined on that page only.
  Scope rules to the page's existing classes (e.g. `.hero__title { ... }`).
- A page-only component goes in `src/page-overrides/<slug>/` too; ask before
  wiring one into a template.
