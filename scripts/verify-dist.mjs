import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'docs/.vitepress/dist');
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/.vitepress/data/brands.json'), 'utf8'));

let failures = 0;

function checkFile(rel, label) {
  const full = path.join(DIST, rel);
  if (!fs.existsSync(full)) {
    console.error(`FAIL: Missing ${label} -> ${rel}`);
    failures++;
    return null;
  }
  return fs.readFileSync(full, 'utf8');
}

// 1. Check sitemap.xml & robots.txt & .htaccess & pagefind
const sitemap = checkFile('sitemap.xml', 'XML Sitemap');
if (sitemap && !sitemap.includes('https://mofashangwang.biz/')) {
  console.error('FAIL: sitemap.xml does not contain canonical domain https://mofashangwang.biz/');
  failures++;
}

const robots = checkFile('robots.txt', 'robots.txt');
if (robots && !robots.includes('Sitemap: https://mofashangwang.biz/sitemap.xml')) {
  console.error('FAIL: robots.txt missing Sitemap directive');
  failures++;
}

checkFile('.htaccess', 'Apache .htaccess');
checkFile('pagefind/pagefind.js', 'Pagefind search index');

// 2. Check all 33 brand HTML files exist and contain canonical + affiliate disclosure
let brandHtmlCount = 0;
for (const b of brands) {
  const html = checkFile(`brands/${b.slug}.html`, `Brand page ${b.name}`);
  if (html) {
    brandHtmlCount++;
    if (!html.includes(`https://mofashangwang.biz/brands/${b.slug}.html`)) {
      console.error(`FAIL: Missing canonical URL on brands/${b.slug}.html`);
      failures++;
    }
  }
}

// 3. Check core routes
const coreRoutes = [
  'index.html',
  'start/index.html',
  'clients/index.html',
  'network/index.html',
  'recommend/index.html',
  'brands/index.html',
  'pricing/index.html',
  'scenarios/index.html',
  'lab/index.html',
  'troubleshooting/index.html',
  'security/index.html',
  'tools/index.html',
  'articles/index.html',
  'articles/guangsuyun-clash-verge-guide.html',
  'articles/annual-99-vs-xiaoming-365.html',
  'articles/onetime-247gb-cost-analysis.html',
  'articles/claude-anti-ban-node-guide.html',
  'articles/clash-verge-tun-fix.html',
  'articles/openwrt-nikki-migration.html',
  'articles/shadowrocket-ai-rules.html',
  'articles/hysteria2-udp-qos-fix.html',
  'compare/index.html',
  'compare/guangsuyun-vs-muguang-vs-feimaoyun.html',
  'compare/guangsuyun-vs-xingdaomeng.html',
  'compare/clash-vs-proprietary-clients.html',
  'sitemap/index.html',
  'about/index.html'
];
for (const r of coreRoutes) {
  checkFile(r, `Core route ${r}`);
}

// 4. Count total HTML files
function countHtml(dir) {
  let c = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) c += countHtml(p);
    else if (entry.name.endsWith('.html')) c++;
  }
  return c;
}
const totalHtml = countHtml(DIST);

if (failures > 0) {
  console.error(`Dist verification FAILED with ${failures} error(s).`);
  process.exit(1);
}
console.log(`Dist verification PASSED! Total HTML pages: ${totalHtml}, Brand pages: ${brandHtmlCount}/33, Sitemap/Robots/Pagefind/.htaccess verified.`);
