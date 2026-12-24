/**
 * The list of templates and sections a landing page may use.
 * Content files are validated against these names, so a typo fails the build
 * with a clear message.
 *
 * To add a template: add its name here, create src/templates/<Name>.astro,
 * and register it in src/templates/index.ts.
 */
export const TEMPLATE_NAMES = ['standard'] as const;
export type TemplateName = (typeof TEMPLATE_NAMES)[number];

/** Section names usable in a page's `design.sections` list (in display order). */
export const SECTION_NAMES = [
  'hero',
  'donate',
  'impact',
  'story',
  'benefits', // animated "what the well does" infographic + burden band
  'stats', // count-up numbers that fill with water
  'why', // Why it matters: photo split, the ask as a headline, what the donor receives
  'inscription', // Build it in their name: plaque photo + live plaque preview
  'how', // How it works: steps joined by a pipe that fills as you scroll
  'trust',
  'faq',
  'final-cta',
] as const;
export type SectionName = (typeof SECTION_NAMES)[number];

export const HERO_STYLES = ['arch', 'arch-bleed', 'fullbleed'] as const;
export const BUTTON_STYLES = ['pill', 'pill-outline', 'square'] as const;
export const AD_PLATFORMS = ['meta', 'google', 'tiktok', 'youtube', 'other'] as const;

/** Line icons available to infographic sections (drawn in src/components/Icon.astro). */
export const ICON_NAMES = [
  'drink', 'cook', 'wash', 'crops', 'education', 'work', 'family',
  'person', 'waves', 'heart', 'donate', 'mail', 'report', 'bucket',
  'plaque', 'pin', 'camera',
] as const;
