import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const jsonPath = path.join(root, 'data', 'links.json');
const outPath = path.join(root, 'data', 'links-data.js');

const raw = fs.readFileSync(jsonPath, 'utf8').trim();
JSON.parse(raw); // Ensure valid JSON

const banner = '// Auto-generated from data/links.json via `npm run build`\n';
fs.writeFileSync(outPath, `${banner}window.__ARCHIVE_LINKS__ = ${raw};\n`, 'utf8');

console.log('✅ Built data/links-data.js for offline viewing.');
