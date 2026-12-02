import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/.vitepress/data/brands.json'), 'utf8'));
const affiliates = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/.vitepress/data/affiliates.json'), 'utf8'));

let errors = 0;

if (brands.length !== 33) {
  console.error(`ERROR: Expected 33 brands, found ${brands.length}`);
  errors++;
}

const slugs = new Set();
for (const b of brands) {
  if (slugs.has(b.slug)) {
    console.error(`ERROR: Duplicate brand slug: ${b.slug}`);
    errors++;
  }
  slugs.add(b.slug);
  if (!b.affiliateUrl || !/^https?:\/\//.test(b.affiliateUrl)) {
    console.error(`ERROR: Invalid affiliate URL for ${b.name}: ${b.affiliateUrl}`);
    errors++;
  }
  if (/^https?:\/\/https?:\/\//.test(b.affiliateUrl)) {
    console.error(`ERROR: Duplicate https prefix for ${b.name}: ${b.affiliateUrl}`);
    errors++;
  }
}

const gsy = brands.find(b => b.slug === 'guangsuyun');
if (!gsy || !gsy.isPrimary || gsy.affiliateUrl !== 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y' || gsy.promoCode !== 'AMM') {
  console.error('ERROR: Guangsuyun primary config mismatch!');
  errors++;
}

if (affiliates.length !== 33) {
  console.error(`ERROR: Expected 33 affiliates, found ${affiliates.length}`);
  errors++;
}

if (errors > 0) {
  process.exit(1);
}
console.log(`Data validation PASSED: ${brands.length} brands, ${affiliates.length} affiliates, Guangsuyun primary verified.`);
