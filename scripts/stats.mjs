import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'data', 'links.json'), 'utf8'));

const counts = {};
for (const item of data) {
  counts[item.channel] = (counts[item.channel] || 0) + 1;
}

const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);

console.log(`\nDesign Archive Statistics — ${data.length} total curated resources\n`);
console.log('| Category | Count |');
console.log('| --- | ---: |');
for (const [ch, count] of sorted) {
  console.log(`| \`${ch}\` | ${count} |`);
}
console.log('');
