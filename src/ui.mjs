import { site, products, solutions, principles, incidents } from './data.mjs';

export const esc = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

export function brandLink() {
  return `<a class="brand" href="/" aria-label="${esc(site.name)} home"><img src="${site.logo}" alt="${esc(site.name)}" width="960" height="210" fetchpriority="high"></a>`;
}

export function contactLink(label = 'Talk to Madhav Labs', topic = 'A conversation with Madhav Labs') {
  const href = site.email ? `mailto:${site.email}?subject=${encodeURIComponent(topic)}` : `/request-demo/?topic=${encodeURIComponent(topic)}`;
  return `<a class="text-link" href="${esc(href)}">${esc(label)}</a>`;
}

const shapes = {
  activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  server: '<rect x="4" y="3" width="16" height="7" rx="2"/><rect x="4" y="14" width="16" height="7" rx="2"/><path d="M8 6.5h.01M8 17.5h.01M13 6.5h4M13 17.5h4"/>',
  layers: '<path d="m3 7 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 17l9 5 9-5"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/>',
  network: '<circle cx="12" cy="5" r="3"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/><path d="m10.5 7.7-4 8.6m7-8.6 4 8.6M8 19h8"/>',
  workflow: '<rect x="8" y="2" width="8" height="6" rx="2"/><rect x="2" y="16" width="8" height="6" rx="2"/><rect x="14" y="16" width="8" height="6" rx="2"/><path d="M12 8v4M6 16v-4h12v4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
  cloud: '<path d="M7 18H6a4 4 0 0 1-1-8 7 7 0 0 1 13-2 5 5 0 0 1 0 10h-1M9 18h6"/>',
  spark: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
  chart: '<path d="M4 3v17h17M8 14l4-5 4 3 5-7"/>',
  shield: '<path d="m12 2 8 3v6c0 5-4 8-8 11-4-3-8-6-8-11V5l8-3Z"/><path d="m8 12 3 3 5-6"/>',
  play: '<path d="m9 5 11 7-11 7V5Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>',
  message: '<path d="M21 15a3 3 0 0 1-3 3H8l-5 3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9Z"/><path d="M7 8h10M7 12h7"/>',
  book: '<path d="M12 5C8 2 4 3 2 4v16c3-2 7-2 10 0 3-2 7-2 10 0V4c-2-1-6-2-10 1Zm0 0v15"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
};

export function icon(name, className = '') {
  return `<svg class="icon ${className}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name] || shapes.layers}</svg>`;
}

export const linkButton = (label, href = '/request-demo/', variant = 'primary', glyph = '') => `<a class="button button--${variant}" href="${href}">${glyph ? icon(glyph) : ''}<span>${label}</span></a>`;
export const eyebrow = label => `<span class="eyebrow">${label}</span>`;

export function header(current = '') {
  const active = name => current === name ? ' aria-current="page"' : '';
  return `<a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header"><div class="container header-inner">
      ${brandLink()}
      <nav class="desktop-nav" aria-label="Main navigation">
        <details class="nav-menu"><summary${active('platform')}>Platform${icon('chevron')}</summary><div class="nav-dropdown platform-dropdown">
          <div><span class="dropdown-label">Observe</span>${products.filter(product => product.category === 'Observe').slice(0, 3).map(product => `<a href="/platform/${product.slug}/">${icon(product.icon)}<span>${product.name}</span></a>`).join('')}</div>
          <div><span class="dropdown-label">Understand & act</span>${products.filter(product => ['correlation', 'ai-insights', 'automation'].includes(product.slug)).map(product => `<a href="/platform/${product.slug}/">${icon(product.icon)}<span>${product.name}</span></a>`).join('')}</div>
          <a class="dropdown-footer" href="/platform/">Explore the platform<span>A clearer view of your entire system</span></a>
        </div></details>
        <details class="nav-menu"><summary${active('solutions')}>Solutions${icon('chevron')}</summary><div class="nav-dropdown narrow-dropdown">${solutions.map(solution => `<a href="/solutions/${solution.slug}/">${icon(solution.icon)}<span>${solution.name}</span></a>`).join('')}<a href="/solutions/">${icon('layers')}<span>All solutions</span></a></div></details>
        <details class="nav-menu"><summary${active('resources')}>Resources${icon('chevron')}</summary><div class="nav-dropdown narrow-dropdown"><a href="/documentation/">${icon('book')}<span>Documentation</span></a><a href="/blog/">${icon('terminal')}<span>Journal</span></a><a href="/integrations/">${icon('network')}<span>Integration catalog</span></a><a href="/resources/">${icon('layers')}<span>Resource library</span></a></div></details>
        <a href="/pricing/"${active('pricing')}>Pricing</a>
      </nav>
      <div class="header-actions"><a class="login-link" href="${esc(site.login)}"${site.login.startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${site.login.startsWith('https:') ? 'Log in' : 'Explore demo'}</a>${linkButton('Request a demo')}<button class="mobile-toggle" type="button" aria-label="Open navigation" aria-controls="mobile-navigation" aria-expanded="false" data-mobile-toggle>${icon('menu')}</button></div>
    </div><nav id="mobile-navigation" class="mobile-navigation" aria-label="Mobile navigation" hidden><div class="container">${[['Platform', '/platform/'], ['Solutions', '/solutions/'], ['Resources', '/resources/'], ['Documentation', '/documentation/'], ['Integrations', '/integrations/'], ['Pricing', '/pricing/'], ['Company', '/company/'], ['Security & trust', '/security/']].map(([name, href]) => `<a href="${href}">${name}</a>`).join('')}<a href="${esc(site.login)}"${site.login.startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${site.login.startsWith('https:') ? 'Log in' : 'Explore demo'}</a></div></nav></header>`;
}

export function footer() {
  return `<footer class="site-footer"><div class="container"><div class="footer-main"><div class="footer-brand">${brandLink()}<p>Clarity for the systems<br>that keep you moving.</p>${contactLink(site.email || 'Talk to Madhav Labs')}</div>
      ${[
        ['Platform', [['Overview', '/platform/'], ['Solutions', '/solutions/'], ['Integrations', '/integrations/'], ['Pricing', '/pricing/'], ['Interactive demo', '/demo/']]],
        ['Resources', [['Documentation', '/documentation/'], ['Journal', '/blog/'], ['Walkthroughs', '/webinars/'], ['Community', '/community/'], ['Support', '/support/']]],
        ['Company', [['About Madhav Labs', '/company/'], ['Security & trust', '/security/'], ['Contact', '/request-demo/'], site.linkedin ? ['LinkedIn', site.linkedin] : ['Community', '/community/']]],
      ].map(([title, links]) => `<div class="footer-column"><h2>${title}</h2>${links.map(([name, href]) => `<a href="${href}"${href.startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${name}</a>`).join('')}</div>`).join('')}
      </div><div class="footer-bottom"><span>© ${site.date.slice(0, 4)} Madhav Labs. All rights reserved.</span><div><a href="/privacy-policy/">Privacy</a><a href="/terms-of-service/">Terms</a><a href="/sitemap.xml">Sitemap</a></div></div></div></footer>
      <dialog class="incident-dialog" id="incident-dialog" aria-labelledby="incident-dialog-title"><div data-incident-content></div></dialog><div class="toast" role="status" aria-live="polite" data-toast hidden></div>`;
}

export function sectionHeading(label, title, text = '', className = '') {
  return `<div class="section-heading ${className}">${eyebrow(label)}<h2>${title}</h2>${text ? `<p>${text}</p>` : ''}</div>`;
}

export function pageHero(label, title, text, action = '', extra = '') {
  return `<section class="page-hero ${extra}"><div class="container">${eyebrow(label)}<h1>${title}</h1><p class="page-intro">${text}</p>${action ? `<div class="button-row">${action}</div>` : ''}</div></section>`;
}

export function cta(title = 'Make complexity<br>feel simple.', text = 'See what a clearer operational workflow could look like for your team.') {
  return `<section class="cta-section"><div class="container"><div class="cta-panel"><div>${eyebrow('A clearer next step')}<h2>${title}</h2><p>${text}</p></div>${linkButton('Request a demo')}</div></div></section>`;
}

export function signalChart(variant = 'line') {
  if (variant === 'bars') return `<svg class="signal-chart" viewBox="0 0 460 160" role="img" aria-label="Illustrative workload activity"><path d="M0 130h460M0 85h460M0 40h460" stroke="currentColor" opacity=".09"/>${Array.from({ length: 31 }, (_, index) => `<rect x="${index * 15}" y="${130 - (25 + ((index * 17) % 83))}" width="7" height="${25 + ((index * 17) % 83)}" rx="2" fill="currentColor" opacity="${index > 23 ? '.9' : '.28'}"/>`).join('')}</svg>`;
  return `<svg class="signal-chart" viewBox="0 0 460 160" role="img" aria-label="Illustrative request latency over time"><defs><linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8c79f7" stop-opacity=".22"/><stop offset="1" stop-color="#8c79f7" stop-opacity="0"/></linearGradient></defs><path d="M0 130h460M0 85h460M0 40h460" stroke="currentColor" opacity=".09"/><path d="M0 104C18 104 16 76 35 82S57 109 75 94S96 69 114 81S140 106 156 89S171 58 192 68S216 94 235 77S257 94 275 83S287 111 307 90S326 109 342 64S367 9 388 36S412 93 432 71S452 85 460 68V150H0Z" fill="url(#chart-fill)"/><path d="M0 104C18 104 16 76 35 82S57 109 75 94S96 69 114 81S140 106 156 89S171 58 192 68S216 94 235 77S257 94 275 83S287 111 307 90S326 109 342 64S367 9 388 36S412 93 432 71S452 85 460 68" fill="none" stroke="#a594ff" stroke-width="2.5"/><circle cx="388" cy="36" r="4" fill="#c2b7ff"/></svg>`;
}

export function incidentRows(compact = false) {
  return `<div class="preview-incident-list">${incidents.slice(0, compact ? 2 : 3).map(incident => `<button class="preview-incident" type="button" data-incident="${incident.id}"><span class="incident-symbol ${incident.severity.toLowerCase()}">${icon('activity')}</span><span class="incident-label"><strong>${incident.title}</strong><span>${incident.service}</span></span><span class="incident-state ${incident.severity.toLowerCase()}" data-incident-state="${incident.id}">${incident.severity}</span></button>`).join('')}</div>`;
}

export function serviceMap(dark = false) {
  return `<div class="service-map ${dark ? 'service-map--feature' : ''}"><div class="map-tier"><div class="map-node">${icon('globe')}<span>Web app</span><span class="node-note">User experience</span></div></div><div class="map-connector"></div><div class="map-tier map-tier--two"><div class="map-node">${icon('layers')}<span>Checkout API</span><span class="node-note">Request latency</span></div><div class="map-node">${icon('shield')}<span>Auth service</span><span class="node-note">Healthy</span></div></div><div class="map-connector"></div><div class="map-tier"><div class="map-node map-node--focus">${icon('database')}<span>Orders database</span><span class="node-note">Connection pressure</span></div></div><span class="map-caption">Illustrative service relationships</span></div>`;
}

export function productPreview(full = false) {
  return `<div class="product-preview ${full ? 'product-preview--full' : ''}" data-demo><div class="preview-chrome"><span class="preview-wordmark"><img class="preview-logo" src="${site.logoDark}" alt="${esc(site.name)}" width="960" height="210"><span class="preview-slash">/</span>workspace</span><span class="preview-environment">Sample data</span></div><div class="preview-workspace"><aside class="preview-sidebar" aria-label="Preview views"><span class="preview-sidebar-brand"><img src="${site.markDark}" alt="" width="28" height="28"></span><button type="button" class="is-active" data-preview-view="overview" aria-label="Overview" aria-pressed="true">${icon('chart')}</button><button type="button" data-preview-view="incidents" aria-label="Incidents" aria-pressed="false">${icon('activity')}</button><button type="button" data-preview-view="topology" aria-label="Service map" aria-pressed="false">${icon('network')}</button><span class="preview-sidebar-bottom">${icon('shield')}</span></aside><div class="preview-main"><div class="preview-heading"><div><span class="preview-breadcrumb">Production / Overview</span><h2 data-preview-title>System overview</h2></div><span class="preview-time">Last 24 hours</span></div><div class="preview-tabs" role="tablist" aria-label="Product preview"><button type="button" role="tab" id="preview-tab-overview" aria-selected="true" aria-controls="preview-overview" data-preview-view="overview">Overview</button><button type="button" role="tab" id="preview-tab-incidents" aria-selected="false" aria-controls="preview-incidents" tabindex="-1" data-preview-view="incidents">Incidents</button><button type="button" role="tab" id="preview-tab-topology" aria-selected="false" aria-controls="preview-topology" tabindex="-1" data-preview-view="topology">Service map</button></div>
      <div id="preview-overview" role="tabpanel" aria-labelledby="preview-tab-overview" data-preview-panel="overview"><div class="preview-metrics"><div><span>Services</span><strong>12<span class="metric-footnote">monitored</span></strong></div><div><span>Open incidents</span><strong data-open-incidents>3<span class="metric-footnote">to investigate</span></strong></div><div><span>Response p95</span><strong>238<span class="metric-footnote">ms</span></strong></div></div><div class="preview-chart"><div class="preview-chart-title"><strong>Request latency</strong><span><i></i>checkout-api</span></div>${signalChart()}<div class="chart-axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span></div></div><div class="preview-list-title"><strong>Needs your attention</strong><button type="button" data-preview-view="incidents">View incidents</button></div>${incidentRows(true)}</div>
      <div id="preview-incidents" role="tabpanel" aria-labelledby="preview-tab-incidents" data-preview-panel="incidents" hidden><div class="preview-panel-intro"><h3>An incident is a starting point.</h3><p>Select a sample incident to explore its context and response.</p></div>${incidentRows()}<div class="preview-insight">${icon('network')}<span>Keep symptoms, dependencies, and the next action in one investigation.</span></div></div>
      <div id="preview-topology" role="tabpanel" aria-labelledby="preview-tab-topology" data-preview-panel="topology" hidden>${serviceMap()}<button class="preview-map-action" type="button" data-incident="INC-2048">Investigate checkout latency</button></div>
      </div></div><div class="preview-bottom"><span>Interactive preview · illustrative sample data</span><a href="${full ? '/demo/?view=incidents&incident=INC-2048' : '/demo/'}">${full ? 'Explore a sample incident' : 'Open full preview'}</a></div></div>`;
}

export function productCards(selected = products) {
  return `<div class="product-grid">${selected.map(product => `<a class="product-card" href="/platform/${product.slug}/"><span class="card-icon">${icon(product.icon)}</span><span class="card-kicker">${product.category}</span><h3>${product.name}</h3><p>${product.description}</p><span class="card-link">Explore capability</span></a>`).join('')}</div>`;
}

export function solutionCards() {
  return `<div class="solution-grid">${solutions.map(solution => `<a class="solution-card" href="/solutions/${solution.slug}/">${icon(solution.icon)}<span class="card-kicker">${solution.name}</span><h3>${solution.headline}</h3><p>${solution.description}</p><span class="card-link">Explore the workflow</span></a>`).join('')}</div>`;
}

export function principleCards() {
  return `<div class="principle-grid">${principles.map(principle => `<article class="principle-card">${icon(principle.icon)}<h3>${principle.title}</h3><p>${principle.description}</p></article>`).join('')}</div>`;
}

export function articleVisual(kind = 'network', mini = false) {
  return `<div class="article-visual article-visual--${kind} ${mini ? 'article-visual--mini' : ''}" aria-hidden="true">${kind === 'network' ? `<div class="visual-orbit"><span></span><span></span><span></span><span></span><i>${icon('network')}</i></div>` : kind === 'layers' ? `<div class="visual-layers"><i></i><i></i><i></i><span>${icon('layers')}</span></div>` : `<div class="visual-signal">${signalChart('bars')}</div>`}</div>`;
}

export function demoForm() {
  return `<form class="request-form" data-request-form><div class="form-heading"><h2>Let’s see what’s possible.</h2><p>Tell us a little about your team.</p></div><div class="form-grid"><div class="field"><label for="request-name">Full name</label><input id="request-name" name="name" autocomplete="name" maxlength="120" required placeholder="Your name"></div><div class="field"><label for="request-email">Work email</label><input id="request-email" type="email" name="email" autocomplete="email" maxlength="254" required placeholder="you@company.com"></div><div class="field"><label for="request-company">Company</label><input id="request-company" name="company" autocomplete="organization" maxlength="160" required placeholder="Company name"></div><div class="field"><label for="request-title">Job title</label><input id="request-title" name="jobTitle" autocomplete="organization-title" maxlength="120" required placeholder="Your role"></div><div class="field field--full"><label for="request-phone">Phone number</label><input id="request-phone" type="tel" name="phone" autocomplete="tel" maxlength="25" required placeholder="Include your country code"></div><div class="field field--full"><label for="request-challenges">What would you like to explore? <span>Optional</span></label><textarea id="request-challenges" name="challenges" rows="3" maxlength="3000" placeholder="Your stack, a workflow, or a challenge…"></textarea></div></div><div class="form-message" role="status" aria-live="polite" data-form-message hidden></div><button class="button button--primary form-submit" type="submit">Request a demo</button><p class="form-privacy">By submitting, you agree to be contacted about your request. See our <a href="/privacy-policy/">privacy notice</a>.</p>${site.email ? `<p class="form-alternative">Prefer email? ${contactLink(site.email, 'Madhav Labs demo request')}</p>` : ''}</form>`;
}

export function betaForm() {
  return `<details class="beta-details" id="beta-access"><summary>Interested in beta access?${icon('plus')}</summary><div class="beta-content"><h2>Discuss beta access.</h2><p>Share your team’s use case with Madhav Labs.</p><form data-beta-form><div class="form-grid"><div class="field"><label for="beta-email">Work email</label><input id="beta-email" type="email" name="email" autocomplete="email" required></div><div class="field"><label for="beta-company">Company</label><input id="beta-company" name="company" autocomplete="organization" required></div><div class="field"><label for="beta-size">Team size</label><input id="beta-size" type="number" name="teamSize" min="1" max="1000000" step="1" required></div><div class="field"><label for="beta-case">Primary use case <span>Optional</span></label><input id="beta-case" name="useCase" maxlength="300"></div></div><div class="form-message" role="status" aria-live="polite" data-form-message hidden></div><button class="button button--primary" type="submit">Request beta access</button><p class="form-privacy">Your details are sent to the Madhav Labs team. <a href="/privacy-policy/">Privacy notice</a>.</p></form></div></details>`;
}

export function faq(items) {
  return `<div class="faq-list">${items.map(([question, answer]) => `<details><summary>${question}${icon('plus')}</summary><div>${answer}</div></details>`).join('')}</div>`;
}
