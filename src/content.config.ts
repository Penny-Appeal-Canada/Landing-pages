import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
  AD_PLATFORMS,
  BUTTON_STYLES,
  HERO_STYLES,
  ICON_NAMES,
  SECTION_NAMES,
  TEMPLATE_NAMES,
} from './templates/registry';

// Program ids come from the files in src/data/programs/*.json
const programFiles = import.meta.glob('./data/programs/*.json', { eager: true });
const PROGRAM_IDS = Object.keys(programFiles).map((p) => p.split('/').pop()!.replace('.json', ''));

const hex = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, 'Use a 6-digit hex colour like "#025749"');
const httpsUrl = z.string().regex(/^https:\/\//, 'Must be a full https:// link');
const text = z.string().trim().min(1, 'Cannot be empty');

const landingPages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/landing-pages' }),
  schema: ({ image }) =>
    z
      .object({
        // ---- Page basics ----
        title: text.describe('Browser tab title'),
        description: text.describe('Short summary used in link previews'),
        program: z.string().refine((v) => PROGRAM_IDS.includes(v), {
          message: `Unknown program. Must be one of: ${PROGRAM_IDS.join(', ')} (one file per program in src/data/programs/)`,
        }),
        campaign: text.describe('Fund / campaign name, e.g. "Thirst Relief"'),
        adPlatform: z.enum(AD_PLATFORMS),
        adImage: z.string().optional().describe('Path to the ad creative this page matches (for reference only)'),

        // ---- Design options ----
        design: z.object({
          template: z.enum(TEMPLATE_NAMES),
          sections: z.array(z.enum(SECTION_NAMES)).min(1),
          accentColor: hex.optional(),
          backgroundColor: hex.optional(),
          heroStyle: z.enum(HERO_STYLES).default('fullbleed'),
          buttonStyle: z.enum(BUTTON_STYLES).default('pill'),
        }),

        // ---- Donation ----
        donation: z.object({
          options: z
            .array(
              z
                .object({
                  amount: z.number().positive(),
                  label: text,
                  productId: z.string().optional().describe('Product id from the program file; its checkoutUrl is used'),
                  url: httpsUrl.optional().describe('Checkout link; overrides productId'),
                })
                .refine((o) => o.productId || o.url, {
                  message: 'Each donation option needs either a productId or a url',
                }),
            )
            .min(1),
          preselected: z.number().positive(),
          ctaText: text,
          heading: z.string().optional(),
          custom: z
            .object({
              label: text.describe('e.g. "Custom amount"'),
              note: z.string().optional().describe('Where a custom gift goes'),
              url: httpsUrl.describe('Donate page where the donor enters their own amount'),
              ctaText: text,
            })
            .optional()
            .describe('Extra "any amount" option in the donation box'),
        }),

        // ---- Sections ----
        hero: z.object({
          eyebrow: z.string().optional(),
          headlineLead: z.string().optional().describe('Small lead-in above the headline, e.g. "Before Eid,"'),
          headline: text.describe('The big, active headline, e.g. "Build a well"'),
          highlight: z.string().optional().describe('One word of the headline to set in a white box'),
          headlineTail: z.string().optional().describe('Serif line under the headline, e.g. "and give hope to an entire community"'),
          subhead: z.string().optional().describe('Shown next to the amount: what the gift does'),
          image: image(),
          imageAlt: text,
          imagePosition: z.string().default('50% 50%').describe('CSS object-position, e.g. "50% 70%"'),
          backgroundImage: image().optional().describe('Wide photo behind the arch (heroStyle "arch-bleed"); defaults to image'),
          backgroundPosition: z.string().default('50% 50%'),
          backgroundBlur: z.number().min(0).max(30).default(8).describe('Blur in px for the full-width photo (0 = sharp)'),
          ctaText: text,
        }),
        impact: z
          .object({
            heading: z.string().optional(),
            points: z.array(z.object({ value: text, label: text })).min(1),
          })
          .optional(),
        story: z
          .object({
            eyebrow: z.string().optional(),
            heading: text,
            image: image(),
            imageAlt: text,
            imagePosition: z.string().default('50% 50%'),
            // The story text is the Markdown body of the file.
          })
          .optional(),
        benefits: z
          .object({
            lead: z.string().optional().describe('Small italic lead-in above the heading'),
            heading: text,
            intro: z.string().optional(),
            uses: z.array(z.object({ icon: z.enum(ICON_NAMES), label: text })).min(2).max(4),
            usesNote: z.string().optional().describe('One line under the diagram'),
            burden: z
              .object({
                lead: z.string().optional(),
                heading: text,
                text: z.string().optional(),
                before: text.describe('The long journey, e.g. "Travelling miles with heavy buckets"'),
                after: text.describe('The short journey once the well is built'),
                freedLabel: text,
                freed: z.array(z.object({ icon: z.enum(ICON_NAMES), label: text })).min(1).max(4),
                closing: z.string().optional(),
                image: image(),
                imageAlt: text,
                imagePosition: z.string().default('50% 50%'),
              })
              .optional(),
          })
          .optional(),
        stats: z
          .object({
            heading: z.string().optional(),
            items: z
              .array(
                z.object({
                  value: z.number().nonnegative().describe('The number, e.g. 703'),
                  unit: z.string().optional().describe('Word after the number, e.g. "million"'),
                  label: text,
                  icon: z.enum(ICON_NAMES),
                }),
              )
              .min(1)
              .max(4),
            source: z.string().optional().describe('Source line shown under the numbers'),
          })
          .optional(),
        why: z
          .object({
            label: z.string().optional().describe('Small label, e.g. "Why it matters"'),
            heading: text.describe('The amount in the heading ({amount}) is set in the number face'),
            text: text,
            points: z
              .array(z.object({ icon: z.enum(ICON_NAMES), title: text, text: z.string().optional() }))
              .max(4)
              .optional(),
            image: image(),
            imageAlt: text,
            imagePosition: z.string().default('50% 50%'),
            ctaText: z.string().optional(),
          })
          .optional(),
        inscription: z
          .object({
            heading: text,
            accent: z.string().optional().describe('One word of the heading set in italic serif'),
            lead: z.string().optional(),
            dedications: z.array(text).min(1).describe('Choices for the plaque\'s first line'),
            region: text.describe('Country shown on the plaque preview'),
            namePlaceholder: z.string().default('Your loved one'),
            footer: z.string().optional().describe('Small line at the foot of the plaque'),
            image: image().optional().describe('Leave out for a centred section with no photo'),
            imageAlt: z.string().optional(),
            imagePosition: z.string().default('50% 50%'),
            hotspot: z.object({ x: z.number(), y: z.number() }).optional().describe('Pulse over the plaque, in % of the image'),
            caption: z.string().optional(),
            ctaText: text,
            note: z.string().optional().describe('Small line under the button'),
          })
          .optional(),
        how: z
          .object({
            heading: text,
            steps: z
              .array(
                z.object({
                  icon: z.enum(ICON_NAMES),
                  title: text,
                  text: text,
                  list: z.array(text).optional(),
                }),
              )
              .min(2)
              .max(4),
            ctaText: z.string().optional(),
          })
          .optional(),
        trust: z
          .object({
            heading: z.string().optional(),
            points: z.array(text).optional(),
          })
          .optional(),
        faq: z
          .object({
            heading: z.string().default('Questions'),
            items: z.array(z.object({ q: text, a: text })).min(1),
          })
          .optional(),
        finalCta: z
          .object({
            lead: z.string().optional().describe('Small lead-in above the heading'),
            heading: text,
            text: z.string().optional(),
            ctaText: text,
          })
          .optional(),
      })
      .superRefine((page, ctx) => {
        // A section listed in design.sections must have its content.
        const need: Record<string, unknown> = {
          impact: page.impact,
          story: page.story,
          benefits: page.benefits,
          stats: page.stats,
          how: page.how,
          why: page.why,
          inscription: page.inscription,
          faq: page.faq,
          'final-cta': page.finalCta,
        };
        for (const s of page.design.sections) {
          if (s in need && !need[s]) {
            ctx.addIssue({
              code: 'custom',
              path: ['design', 'sections'],
              message: `Section "${s}" is listed in design.sections but its content block is missing`,
            });
          }
        }
        if (!page.donation.options.some((o) => o.amount === page.donation.preselected)) {
          ctx.addIssue({
            code: 'custom',
            path: ['donation', 'preselected'],
            message: `preselected (${page.donation.preselected}) must match one of the donation option amounts`,
          });
        }
      }),
});

export const collections = { 'landing-pages': landingPages };
