import type { TemplateName } from './registry';
import Standard from './Standard.astro';

/** Maps a template name (from a page's design.template) to its component. */
export const templates: Record<TemplateName, typeof Standard> = {
  standard: Standard,
};
