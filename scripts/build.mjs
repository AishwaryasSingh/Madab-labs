import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, aliases, notFound } from '../src/pages.mjs';
import { site, modules, billing, incidents, technologies } from '../src/data.mjs';
import { header, footer, esc, productPreview, brandLink } from '../src/ui.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');
const pagePaths = pages.map(page => page.path);
const allPaths = [...pagePaths, ...Object.keys(aliases)];
if (new Set(allPaths).size !== allPaths.length) throw new Error('Duplicate page routes.');

function documentFor(page, requestedPath = page.path, missing = false) {
  const title = page.title;
  const canonical = `${site.url}${page.path}`;
  const structured = [{ '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url, logo: `${site.url}/assets/brand/madhav-labs-logo.png`, ...(site.email ? { email: site.email } : {}), ...(site.linkedin ? { sameAs: [site.linkedin] } : {}) }];
  if (page.article) structured.push({ '@context': 'https://schema.org', '@type': 'Article', headline: page.article.title, description: page.description, datePublished: site.date, dateModified: site.date, author: { '@type': 'Organization', name: site.name }, publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: `${site.url}/assets/brand/madhav-labs-logo.png` } }, mainEntityOfPage: canonical, image: `${site.url}/assets/social-card.png` });
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#ffffff">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(page.description)}">
  ${missing ? '<meta name="robots" content="noindex,follow">' : `<link rel="canonical" href="${canonical}">`}
  <meta property="og:type" content="${page.article ? 'article' : 'website'}">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${site.url}/assets/social-card.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Madhav Labs — Less noise. More clarity.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(page.description)}">
  <meta name="twitter:image" content="${site.url}/assets/social-card.png">
  <meta name="twitter:image:alt" content="Madhav Labs — Less noise. More clarity.">
  <link rel="icon" type="image/png" href="${site.mark}">
  <link rel="shortcut icon" href="/favicon.ico">
  <link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png">
  <link rel="preload" href="/assets/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css?v=madhav-labs-3">
  <script type="application/ld+json">${json(structured)}</script>
  <script type="module" src="/assets/site.js?v=madhav-labs-3"></script>
</head>
<body data-page="${page.path}" data-path="${requestedPath}">
${header(page.nav)}
<main id="main">${page.render()}</main>
${footer()}
</body>
</html>
`;
}

async function writePage(page, requestedPath = page.path) {
  if (!/^\/[a-z0-9/-]*$/.test(requestedPath)) throw new Error(`Invalid page route: ${requestedPath}`);
  const directory = path.resolve(root, `.${requestedPath}`);
  if (directory !== root && !directory.startsWith(root + path.sep)) throw new Error('Page outside workspace.');
  await fs.mkdir(directory, { recursive: true });
  await fs.writeFile(path.join(directory, 'index.html'), documentFor(page, requestedPath));
}

for (const page of pages) await writePage(page);
for (const [alias, destination] of Object.entries(aliases)) {
  const page = pages.find(item => item.path === destination);
  if (!page) throw new Error(`Unknown alias target: ${destination}`);
  await writePage(page, alias);
}
await fs.writeFile(path.join(root, '404.html'), documentFor({ path: '/', title: 'Page not found — Madhav Labs', description: 'Return to Madhav Labs or explore the platform.', render: notFound }, '/404.html', true));

const runtime = { site: Object.fromEntries(Object.entries(site).filter(([key]) => ['name', 'email', 'demoEndpoint', 'betaEndpoint'].includes(key))), modules, billing, incidents, technologies, routes: allPaths };
await fs.writeFile(path.join(root, 'assets', 'runtime-data.js'), Object.entries(runtime).map(([key, value]) => `export const ${key} = ${json(value)};`).join('\n') + '\n');
await fs.writeFile(path.join(root, 'assets', 'social-preview.html'), `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="robots" content="noindex"><title>Madhav Labs social card</title><link rel="stylesheet" href="/assets/site.css"><style>html,body{width:1200px;height:630px;overflow:hidden}.social-card{position:relative;width:1200px;height:630px;padding:55px 60px;background:#fff}.social-top{display:flex;justify-content:space-between;align-items:center}.social-top .brand img{width:295px;height:auto}.social-top>span{font-size:12px;text-transform:uppercase;letter-spacing:.15em;color:var(--violet)}.social-copy{position:absolute;top:188px;left:60px}.social-copy h1{font-size:82px;line-height:1.1;letter-spacing:-.07em}.social-copy h1 span{color:var(--violet)}.social-copy p{font-size:20px;line-height:1.7;margin-top:25px}.social-product{position:absolute;top:139px;left:580px;width:650px}.social-product .product-preview{box-shadow:0 20px 50px #171a2312}.social-product .preview-workspace{min-height:477px}</style></head><body><main class="social-card"><div class="social-top">${brandLink()}<span>Intelligent observability</span></div><div class="social-copy"><h1>Less noise.<br><span>More clarity.</span></h1><p>A clearer view of your systems.<br>An informed next step.</p></div><div class="social-product">${productPreview()}</div></main></body></html>`);

await fs.mkdir(path.join(root, 'downloads'), { recursive: true });
await fs.writeFile(path.join(root, 'downloads', 'incident-checklist.txt'), `MADHAV LABS — INCIDENT INVESTIGATION CHECKLIST

Impact
[ ] Affected service and environment
[ ] User-facing symptom and scope
[ ] Incident start time
[ ] Investigation owner

Evidence
[ ] Relevant metrics, logs, and traces
[ ] Service and dependency relationships
[ ] Recent changes and a concise timeline
[ ] Evidence supporting the current explanation
[ ] Evidence that could disprove the explanation

Response
[ ] Proposed action and expected effect
[ ] Approval and permission requirements
[ ] Response owner and action time
[ ] Rollback condition

Recovery
[ ] Original symptom checked
[ ] Relevant service signals checked
[ ] Remaining uncertainty recorded
[ ] Runbook, alert, and follow-up updates assigned

Explore practical guides at ${site.url}/documentation/
`);
await fs.writeFile(path.join(root, 'downloads', 'integration-checklist.txt'), `MADHAV LABS — INTEGRATION PLANNING CHECKLIST

Scope
[ ] Representative service or workload
[ ] Relevant hosts and dependencies
[ ] Operational questions to answer
[ ] Required metrics, logs, events, or traces

Connection
[ ] Confirm supported technology and deployment
[ ] Confirm collection method and data types
[ ] Review agent or collector requirements
[ ] Review credentials, permissions, and network access
[ ] Assign connection and credential owners

Data boundaries
[ ] Review retention and processing location
[ ] Keep secrets out of telemetry
[ ] Review filtering, sampling, and attribute cardinality
[ ] Agree on handling of personal or sensitive information

Validation
[ ] Verify expected signals from a bounded workload
[ ] Check service and environment context
[ ] Review operational usefulness and cost
[ ] Document expansion and disablement plans

Confirm requirements with the Madhav Labs team at ${site.url}/request-demo/
`);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(page => `  <url><loc>${site.url}${page.path}</loc><lastmod>${site.date}</lastmod></url>`).join('\n')}\n</urlset>\n`;
await fs.writeFile(path.join(root, 'sitemap.xml'), sitemap);
await fs.writeFile(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /src/\nDisallow: /scripts/\nSitemap: ${site.url}/sitemap.xml\n`);

const unresolved = [];
for (const page of pages) {
  const markup = page.render();
  if ((markup.match(/<h1[ >]/g) || []).length !== 1) throw new Error(`Expected one H1 on ${page.path}`);
  for (const match of markup.matchAll(/href="(\/[^"?#]*)/g)) {
    const href = match[1];
    if (/\.[a-z0-9]+$/i.test(href)) continue;
    const normalized = href.endsWith('/') ? href : href + '/';
    if (!allPaths.includes(normalized)) unresolved.push(`${page.path} → ${href}`);
  }
  if (/coming soon|5x faster|70%|100% reliability|700\+/i.test(markup)) throw new Error(`Unfinished or unsupported copy on ${page.path}`);
}
if (unresolved.length) throw new Error(`Unresolved links:\n${unresolved.join('\n')}`);
console.log(`Built ${pages.length} pages, ${Object.keys(aliases).length} legacy routes, downloads, and sitemap.`);
