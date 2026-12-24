/**
 * Builds everything a template needs from one landing-page entry:
 * shared site details, the program file, donation links and token filling.
 * Components get data from here — they never hard-code site-wide details.
 */
import type { CollectionEntry } from 'astro:content';
import site from '../data/site.json';

type Program = {
  id: string;
  name: string;
  /** Optional program logo: a file in src/assets/brand/ (single colour, drawn in currentColor). */
  logo?: string;
  description: string;
  products: { id: string; name: string; price: number; countries: string[]; description: string; checkoutUrl: string }[];
  approvedFigures: unknown[];
};

const programFiles = import.meta.glob<Program>('../data/programs/*.json', { eager: true, import: 'default' });

export function getProgram(id: string): Program {
  const found = Object.entries(programFiles).find(([path]) => path.endsWith(`/${id}.json`));
  if (!found) throw new Error(`Program file src/data/programs/${id}.json not found`);
  return found[1];
}

export function formatAmount(n: number): string {
  const whole = Number.isInteger(n);
  return (
    site.donation.currencySymbol +
    n.toLocaleString('en-CA', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 })
  );
}

export type DonationOption = { amount: number; amountText: string; label: string; url: string; selected: boolean };

export function buildPageContext(entry: CollectionEntry<'landing-pages'>) {
  const data = entry.data;
  const program = getProgram(data.program);

  const options: DonationOption[] = data.donation.options.map((o) => {
    let url = o.url;
    if (!url && o.productId) {
      const product = program.products.find((p) => p.id === o.productId);
      if (!product) {
        throw new Error(
          `[${entry.id}] donation option "${o.label}": productId "${o.productId}" is not in src/data/programs/${data.program}.json`,
        );
      }
      url = product.checkoutUrl;
    }
    return {
      amount: o.amount,
      amountText: formatAmount(o.amount),
      label: o.label,
      url: url!,
      selected: o.amount === data.donation.preselected,
    };
  });
  const selected = options.find((o) => o.selected)!;

  const tokens: Record<string, string> = {
    amount: selected.amountText,
    charityNumber: `${site.organization.charityNumberLabel} ${site.organization.charityNumber}`,
    taxReceipt: site.taxReceipt.short,
    zakatPolicy: site.zakatPolicy,
    programName: program.name,
  };
  const fill = (s: string | undefined) =>
    (s ?? '').replace(/\{(\w+)\}/g, (m, key) => (key in tokens ? tokens[key] : m));

  return {
    slug: entry.id,
    data,
    site,
    program,
    options,
    selected,
    fill,
    accent: data.design.accentColor ?? site.defaults.accentColor,
    background: data.design.backgroundColor ?? site.defaults.backgroundColor,
  };
}

export type PageContext = ReturnType<typeof buildPageContext>;

/** True when a value still holds a [PLACEHOLDER ...] marker. */
export const isPlaceholder = (s: string | undefined) => !!s && s.includes('[PLACEHOLDER');
