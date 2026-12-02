import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'docs/.vitepress/dist');
const REPORTS = path.join(ROOT, 'reports');
fs.mkdirSync(REPORTS, { recursive: true });

const pages = new Map();

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'images' || entry.name === 'pagefind') continue;
      walk(full);
    } else if (entry.name.endsWith('.html') && entry.name !== '404.html') {
      let rel = '/' + path.relative(DIST, full).replace(/\\/g, '/');
      rel = rel.replace(/\/index\.html$/, '/');
      const raw = fs.readFileSync(full, 'utf8');
      const titleMatch = raw.match(/<title>([^<]+)<\/title>/i);
      const h1Match = raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
      const canonMatch = raw.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i);
      const title = titleMatch ? titleMatch[1].replace(/\s*\|\s*魔法上网.*$/, '').trim() : '';
      const h1 = h1Match ? h1Match[1].replace(/<[^>]+>/g, '').trim() : '';
      const canonical = canonMatch ? canonMatch[1] : '';

      let pageType = 'secondary';
      if (rel === '/') pageType = 'home';
      else if (rel.startsWith('/brands/') && rel !== '/brands/') pageType = 'brand';
      else if (rel.startsWith('/articles/') && rel !== '/articles/') pageType = 'article';
      else if (rel.startsWith('/compare/') && rel !== '/compare/') pageType = 'compare';
      else if (rel.startsWith('/about/') || rel === '/sitemap/') pageType = 'governance';
      else if (rel.endsWith('/')) pageType = 'pillar';

      pages.set(rel, {
        url: rel,
        file: full,
        pageType,
        title,
        h1,
        canonical,
        raw,
        inboundAll: new Set(),
        outboundAll: new Set(),
        inboundMain: new Set(),
        outboundMain: new Set()
      });
    }
  }
}

walk(DIST);

const edges = [];
const broken = [];

function normalizeHref(href, fromUrl) {
  if (!href || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:') || href.startsWith('javascript:') || href.startsWith('#')) {
    return null;
  }
  const [clean] = href.split('#');
  const [noQuery] = clean.split('?');
  if (!noQuery) return null;
  if (noQuery.startsWith('/images/') || noQuery === '/sitemap.xml' || noQuery === '/robots.txt' || noQuery === '/avatar.webp' || noQuery === '/logo.svg') {
    return null;
  }
  let resolved = noQuery.startsWith('/') ? noQuery : path.posix.resolve(path.posix.dirname(fromUrl), noQuery);
  if (resolved.endsWith('/index.html')) resolved = resolved.replace(/\/index\.html$/, '/');
  return resolved;
}

for (const [fromUrl, info] of pages) {
  const mainMatch = info.raw.match(/<main[\s\S]*?<\/main>/i);
  const mainHtml = mainMatch ? mainMatch[0] : info.raw;

  // Extract all links from full HTML
  for (const m of info.raw.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const target = normalizeHref(m[1], fromUrl);
    if (!target) continue;
    const anchor = m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 60);
    if (!pages.has(target)) {
      broken.push({ from: fromUrl, rawHref: m[1], resolved: target, anchor });
    } else if (target !== fromUrl) {
      info.outboundAll.add(target);
      pages.get(target).inboundAll.add(fromUrl);
    }
  }

  // Extract editorial links from <main> only
  for (const m of mainHtml.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const target = normalizeHref(m[1], fromUrl);
    if (!target || target === fromUrl || !pages.has(target)) continue;
    const anchor = m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 60);
    info.outboundMain.add(target);
    pages.get(target).inboundMain.add(fromUrl);
    edges.push({ from: fromUrl, to: target, anchor, placement: 'main', status: 'ok' });
  }
}

// BFS click depth from '/' using full graph & main-only graph
function computeDepth(useMainOnly) {
  const depth = new Map([['/', 0]]);
  const queue = ['/'];
  while (queue.length > 0) {
    const cur = queue.shift();
    const d = depth.get(cur);
    const nexts = useMainOnly ? pages.get(cur).outboundMain : pages.get(cur).outboundAll;
    for (const nxt of nexts) {
      if (!depth.has(nxt)) {
        depth.set(nxt, d + 1);
        queue.push(nxt);
      }
    }
  }
  return depth;
}

const depthAll = computeDepth(false);
const depthMain = computeDepth(true);

const allUrls = [...pages.keys()].sort();
const orphansAll = allUrls.filter(u => u !== '/' && pages.get(u).inboundAll.size === 0);
const orphansMain = allUrls.filter(u => u !== '/' && pages.get(u).inboundMain.size === 0);
const unreachableAll = allUrls.filter(u => !depthAll.has(u));
const unreachableMain = allUrls.filter(u => !depthMain.has(u));
const lowMainInbound = allUrls.filter(u => u !== '/' && pages.get(u).inboundMain.size <= 1);
const depthsMainVals = allUrls.map(u => depthMain.get(u)).filter(d => d !== undefined).sort((a, b) => a - b);
const medianDepth = depthsMainVals[Math.floor(depthsMainVals.length / 2)] ?? null;
const p90Depth = depthsMainVals[Math.floor(depthsMainVals.length * 0.9)] ?? null;
const maxDepth = depthsMainVals[depthsMainVals.length - 1] ?? null;

// Write site-url-inventory.csv
const invLines = [
  'url,page_type,title,canonical_ok,depth_all,depth_main,inbound_all,inbound_main,outbound_main',
  ...allUrls.map(u => {
    const p = pages.get(u);
    const canonOk = p.canonical === `https://mofashangwang.biz${u}` ? 'yes' : 'no';
    return `${u},${p.pageType},"${p.title.replace(/"/g, '""')}",${canonOk},${depthAll.get(u) ?? 'unreachable'},${depthMain.get(u) ?? 'unreachable'},${p.inboundAll.size},${p.inboundMain.size},${p.outboundMain.size}`;
  })
];
fs.writeFileSync(path.join(REPORTS, 'site-url-inventory.csv'), invLines.join('\n') + '\n', 'utf8');

// Write internal-link-edges.csv
const edgeLines = [
  'source_url,target_url,anchor_text,placement,status',
  ...edges.map(e => `${e.from},${e.to},"${e.anchor.replace(/"/g, '""')}",${e.placement},${e.status}`)
];
fs.writeFileSync(path.join(REPORTS, 'internal-link-edges.csv'), edgeLines.join('\n') + '\n', 'utf8');

const summary = {
  auditedAt: new Date().toISOString(),
  totalPages: pages.size,
  brokenLinks: broken.length,
  uniqueMainEdges: edges.length,
  orphansAll: orphansAll.length,
  orphansMain: orphansMain.length,
  unreachableAll: unreachableAll.length,
  unreachableMain: unreachableMain.length,
  lowMainInboundCount: lowMainInbound.length,
  mainDepth: { median: medianDepth, p90: p90Depth, max: maxDepth },
  orphansMainList: orphansMain,
  lowMainInboundSample: lowMainInbound.slice(0, 20),
  brokenList: broken.slice(0, 10)
};

console.log(JSON.stringify(summary, null, 2));
