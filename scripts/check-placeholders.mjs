// Lists every [PLACEHOLDER ...] still in the content and data files.
// `npm run placeholders` — add `-- --strict` to fail when any remain.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const files = [
  'src/data/site.json',
  ...readdirSync('src/data/programs').map((f) => join('src/data/programs', f)),
  ...readdirSync('src/content/landing-pages').map((f) => join('src/content/landing-pages', f)),
];
let count = 0;
for (const file of files) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (line.includes('[PLACEHOLDER') && !line.trim().startsWith('#') && !line.includes('"$comment"')) {
      count++;
      console.log(`  ${file}:${i + 1}  ${line.trim()}`);
    }
  });
}
console.log(count ? `\n⚠  ${count} placeholder(s) still need real values.` : '✓ No placeholders left.');
if (count && process.argv.includes('--strict')) process.exit(1);
