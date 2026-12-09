import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dataPath = path.join(root, 'data', 'links.json');
const schemaPath = path.join(root, 'data', 'schema.json');

const BANNED_DOMAINS = ['example.com', 'localhost', '127.0.0.1', 'cdn.discordapp.com'];
const TRACKING_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'fbclid', 'igsh', 'srsltid'];

const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
const allowedChannels = new Set(schema.items.properties.channel.enum);

let data;
try {
  data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
} catch (err) {
  console.error('❌ Failed to parse data/links.json:', err.message);
  process.exit(1);
}

if (!Array.isArray(data)) {
  console.error('❌ data/links.json must be a JSON array.');
  process.exit(1);
}

const errors = [];
const seenIds = new Set();
const seenUrls = new Set();

function normalizeUrl(raw) {
  const parsed = new URL(raw);
  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
  const pathname = parsed.pathname.replace(/\/+$/, '');
  return `${host}${pathname}`;
}

data.forEach((item, index) => {
  const prefix = `Entry #${index} (${item?.id ?? 'no-id'})`;

  if (!item || typeof item !== 'object') {
    errors.push(`${prefix}: must be an object.`);
    return;
  }

  for (const field of ['id', 'title', 'url', 'channel', 'addedAt']) {
    if (typeof item[field] !== 'string' || item[field].trim().length === 0) {
      errors.push(`${prefix}: missing or invalid "${field}".`);
    }
  }

  if (item.id) {
    if (seenIds.has(item.id)) {
      errors.push(`${prefix}: duplicate id "${item.id}".`);
    }
    seenIds.add(item.id);
  }

  if (item.channel && !allowedChannels.has(item.channel)) {
    errors.push(`${prefix}: unknown channel "${item.channel}". Allowed: ${[...allowedChannels].join(', ')}`);
  }

  if (item.addedAt && Number.isNaN(Date.parse(item.addedAt))) {
    errors.push(`${prefix}: invalid ISO date "${item.addedAt}".`);
  }

  if (item.url) {
    try {
      const parsed = new URL(item.url);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        errors.push(`${prefix}: URL must use http or https.`);
      }
      const host = parsed.hostname.toLowerCase();
      if (BANNED_DOMAINS.some((b) => host === b || host.endsWith('.' + b))) {
        errors.push(`${prefix}: disallowed domain "${host}".`);
      }
      for (const p of TRACKING_PARAMS) {
        if (parsed.searchParams.has(p)) {
          errors.push(`${prefix}: URL contains tracking parameter "${p}". Please strip it.`);
        }
      }
      const norm = normalizeUrl(item.url);
      if (seenUrls.has(norm)) {
        errors.push(`${prefix}: duplicate URL "${item.url}".`);
      }
      seenUrls.add(norm);
    } catch {
      errors.push(`${prefix}: malformed URL "${item.url}".`);
    }
  }
});

if (errors.length > 0) {
  console.error(`❌ Validation failed with ${errors.length} error(s):\n`);
  errors.slice(0, 30).forEach((e) => console.error('  -', e));
  if (errors.length > 30) {
    console.error(`  ...and ${errors.length - 30} more.`);
  }
  process.exit(1);
}

console.log(`✅ Validation passed: ${data.length} curated resources across ${allowedChannels.size} channels.`);
