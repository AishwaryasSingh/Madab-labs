import { site, modules, billing, incidents, technologies, routes } from './runtime-data.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const esc = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const closeIcon = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
const checkIcon = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';
const pause = time => new Promise(resolve => setTimeout(resolve, reducedMotion ? 0 : time));
let toastTimer;

function toast(message) {
  const element = $('[data-toast]');
  if (!element) return;
  element.textContent = message;
  element.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { element.hidden = true; }, 3200);
}

function initNavigation() {
  const toggle = $('[data-mobile-toggle]');
  const mobile = $('#mobile-navigation');
  const closeMobile = () => {
    mobile.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('menu-open');
  };
  toggle?.addEventListener('click', () => {
    const open = mobile.hidden;
    mobile.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    document.body.classList.toggle('menu-open', open);
  });
  $$('.nav-menu').forEach(menu => menu.addEventListener('toggle', () => {
    if (menu.open) $$('.nav-menu').forEach(other => { if (other !== menu) other.open = false; });
  }));
  document.addEventListener('click', event => {
    $$('.nav-menu[open]').forEach(menu => { if (!menu.contains(event.target)) menu.open = false; });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (mobile && !mobile.hidden) { closeMobile(); toggle.focus(); }
    $$('.nav-menu[open]').forEach(menu => { menu.open = false; $('summary', menu).focus(); });
  });
  matchMedia('(min-width: 1001px)').addEventListener('change', event => { if (event.matches) closeMobile(); });
}

function initFilters() {
  $$('[data-filter-scope]').forEach(scope => {
    let category = 'all';
    const items = $$('.filter-item', scope);
    const search = $('[data-filter-search]', scope);
    const count = $('[data-filter-count]', scope);
    const empty = $('[data-filter-empty]', scope);
    const update = () => {
      const query = (search?.value || '').toLowerCase().trim();
      let visible = 0;
      items.forEach(item => {
        const matches = (category === 'all' || item.dataset.category === category) && (item.dataset.search || '').includes(query);
        item.hidden = !matches;
        if (matches) visible++;
      });
      if (count) count.textContent = `${visible} ${scope.querySelector('.integration-grid') ? 'technologies' : 'resources'}`;
      if (empty) empty.hidden = visible > 0;
    };
    search?.addEventListener('input', update);
    $$('[data-filter]', scope).forEach(button => button.addEventListener('click', () => {
      category = button.dataset.filter;
      $$('[data-filter]', scope).forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      update();
    }));
    update();
  });
}

const dialog = $('#incident-dialog');
function openDialog(markup) {
  $('[data-incident-content]', dialog).innerHTML = markup;
  if (!dialog.open) dialog.showModal();
  $('[data-dialog-close]', dialog)?.addEventListener('click', () => dialog.close());
}
dialog?.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

const resolved = new Set();
function refreshIncidents() {
  $$('[data-incident-state]').forEach(state => {
    const complete = resolved.has(state.dataset.incidentState);
    const incident = incidents.find(item => item.id === state.dataset.incidentState);
    state.className = `incident-state ${complete ? 'resolved' : incident.severity.toLowerCase()}`;
    state.textContent = complete ? 'Resolved' : incident.severity;
  });
  const count = $('[data-open-incidents]');
  if (count) {
    count.replaceChildren(document.createTextNode(String(incidents.length - resolved.size)));
    const note = document.createElement('span');
    note.className = 'metric-footnote';
    note.textContent = resolved.size === incidents.length ? 'all clear' : 'to investigate';
    count.append(note);
  }
}

function showIncident(id) {
  const incident = incidents.find(item => item.id === id);
  if (!incident) return;
  const complete = resolved.has(id);
  openDialog(`<div class="dialog-content"><div class="dialog-header"><div><span class="eyebrow">Sample incident · ${esc(incident.id)}</span><h2 id="incident-dialog-title">${esc(incident.title)}</h2></div><button type="button" class="dialog-close" aria-label="Close incident" data-dialog-close autofocus>${closeIcon}</button></div><p class="dialog-intro">${esc(incident.detail)}</p><div class="incident-detail-grid"><div><span>Affected service</span><strong>${esc(incident.service)}</strong></div><div><span>Sample impact</span><strong>${esc(incident.impact)}</strong></div></div><div class="incident-cause"><span class="eyebrow">Investigation context</span><h3>${esc(incident.cause)}</h3><p>${esc(incident.signal)}</p></div><div data-recovery-content>${complete ? '<div class="form-message is-success">This sample incident has recovered.</div>' : `<button class="button button--primary" type="button" data-recovery>${esc(incident.action)}</button>`}</div><p class="dialog-sample-note">Illustrative sample data. This simulation changes only the local preview.</p></div>`);
  $('[data-recovery]', dialog)?.addEventListener('click', async event => {
    const button = event.currentTarget;
    button.disabled = true;
    button.textContent = 'Reviewing sample signals…';
    const log = document.createElement('ul');
    log.className = 'recovery-log';
    log.setAttribute('aria-live', 'polite');
    $('[data-recovery-content]', dialog).append(log);
    for (const step of ['Review sample context', 'Apply sample recovery', 'Confirm the recovery check']) {
      await pause(420);
      const item = document.createElement('li');
      item.innerHTML = `${checkIcon}<span>${step}</span>`;
      log.append(item);
    }
    resolved.add(id);
    refreshIncidents();
    button.hidden = true;
    const message = document.createElement('div');
    message.className = 'form-message is-success';
    message.textContent = 'Sample recovery complete. The incident count has been updated.';
    log.after(message);
    toast('Sample recovery complete.');
  });
}

function initPreview() {
  const root = $('[data-demo]');
  if (!root) return;
  const views = ['overview', 'incidents', 'topology'];
  const setView = (view, updateUrl = true) => {
    if (!views.includes(view)) view = 'overview';
    $$('[data-preview-view]', root).forEach(button => {
      const selected = button.dataset.previewView === view;
      if (button.getAttribute('role') === 'tab') {
        button.setAttribute('aria-selected', String(selected));
        button.tabIndex = selected ? 0 : -1;
      }
      if (button.hasAttribute('aria-pressed')) {
        button.setAttribute('aria-pressed', String(selected));
        button.classList.toggle('is-active', selected);
      }
    });
    $$('[data-preview-panel]', root).forEach(panel => { panel.hidden = panel.dataset.previewPanel !== view; });
    $('[data-preview-title]', root).textContent = { overview: 'System overview', incidents: 'Incident investigation', topology: 'Service relationships' }[view];
    $('.preview-breadcrumb', root).textContent = `Production / ${{ overview: 'Overview', incidents: 'Incidents', topology: 'Service map' }[view]}`;
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set('view', view);
      history.replaceState(null, '', url);
    }
  };
  $$('[data-preview-view]', root).forEach(button => button.addEventListener('click', () => setView(button.dataset.previewView)));
  const tabs = $$('[role="tab"]', root);
  tabs.forEach((tab, index) => tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); tabs[next].focus(); setView(tabs[next].dataset.previewView); }
  }));
  $$('[data-incident]', root).forEach(button => button.addEventListener('click', () => showIncident(button.dataset.incident)));
  const parameters = new URLSearchParams(location.search);
  setView(parameters.get('view'), false);
  if (parameters.has('incident')) showIncident(parameters.get('incident'));
}

function initIntegrations() {
  $$('[data-integration]').forEach(button => button.addEventListener('click', () => {
    const technology = technologies.find(item => item.slug === button.dataset.integration);
    if (!technology) return;
    openDialog(`<div class="dialog-content integration-notes"><div class="dialog-header"><div><span class="eyebrow">${esc(technology.category)}</span><h2 id="incident-dialog-title">${esc(technology.name)}</h2></div><button type="button" class="dialog-close" aria-label="Close connection notes" data-dialog-close autofocus>${closeIcon}</button></div><p class="dialog-intro">Plan the signals and context you need from ${esc(technology.name)} before connecting your environment.</p><ul><li>Choose the service, workload, and operational question.</li><li>Confirm supported data types and the collection method.</li><li>Review credentials, permissions, and network access.</li><li>Agree on data filtering, retention, and deployment compatibility.</li></ul><a class="button button--primary" href="/request-demo/?topic=${encodeURIComponent(`${technology.name} integration`)}">Discuss this connection</a><p class="dialog-sample-note">Confirm availability and requirements for your specific deployment with Madhav Labs.</p></div>`);
  }));
}

function initPricing() {
  const calculator = $('[data-calculator]');
  if (!calculator) return;
  let planId = 'monthly';
  const currency = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
  const quantity = field => Math.max(1, Math.min(1000000, Math.trunc(Number(field.value) || 1)));
  const calculate = () => {
    const quantities = Object.fromEntries($$('[data-quantity]').map(field => [field.dataset.quantity, quantity(field)]));
    const selected = $$('[data-module]:checked').map(field => modules.find(module => module.id === field.value));
    const plan = billing.find(item => item.id === planId);
    const entries = selected.map(module => ({ module, quantity: quantities[module.basis], base: module.rate * quantities[module.basis] }));
    const base = entries.reduce((total, entry) => total + entry.base, 0);
    return { quantities, entries, plan, base, total: Math.round(base * (1 - plan.discount) * 100) / 100 };
  };
  const update = () => {
    const value = calculate();
    $('[data-estimate-total]').textContent = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value.total);
    $('[data-estimate-total]').setAttribute('aria-live', 'polite');
    $('[data-estimate-commitment]').textContent = value.plan.commitment;
    $('[data-estimate-lines]').innerHTML = value.entries.length ? value.entries.map(entry => `<div><span>${esc(entry.module.name)} × ${entry.quantity} ${entry.module.unit}${entry.quantity > 1 && entry.module.unit !== 'GiB' ? 's' : ''}</span><strong>${currency(entry.base * (1 - value.plan.discount))}</strong></div>`).join('') : '<div><span>Select a module to build your estimate.</span></div>';
    const savings = $('[data-estimate-savings]');
    savings.hidden = value.plan.discount === 0 || value.base === 0;
    savings.textContent = `Save ${currency(value.base - value.total)} per month with this commitment.`;
    $$('[data-module]').forEach(field => field.closest('.module-row').classList.toggle('is-selected', field.checked));
  };
  $$('[data-quantity]').forEach(field => {
    field.addEventListener('input', () => { if (field.value !== '') field.value = quantity(field); update(); });
    field.addEventListener('blur', () => { field.value = quantity(field); update(); });
  });
  $$('[data-step]').forEach(button => button.addEventListener('click', () => {
    const field = document.getElementById(button.dataset.target);
    const increment = field.dataset.quantity === 'gib' ? 10 : 1;
    field.value = Math.max(1, Math.min(1000000, quantity(field) + Number(button.dataset.step) * increment));
    update();
  }));
  $$('[data-module]').forEach(field => field.addEventListener('change', update));
  const planButtons = $$('[data-billing]');
  const selectPlan = button => {
    planId = button.dataset.billing;
    planButtons.forEach(item => { const active = item === button; item.setAttribute('aria-selected', String(active)); item.tabIndex = active ? 0 : -1; });
    update();
  };
  planButtons.forEach((button, index) => {
    button.addEventListener('click', () => selectPlan(button));
    button.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % planButtons.length;
      if (event.key === 'ArrowLeft') next = (index + planButtons.length - 1) % planButtons.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = planButtons.length - 1;
      if (next !== undefined) { event.preventDefault(); planButtons[next].focus(); selectPlan(planButtons[next]); }
    });
  });
  $$('[data-bundle]').forEach(button => button.addEventListener('click', () => {
    const choices = button.dataset.bundle.split(',');
    $$('[data-module]').forEach(field => { field.checked = choices.includes('all') || choices.includes(field.value); });
    update();
    calculator.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
    toast('Your selected modules have been updated.');
  }));
  $('[data-price-request]').addEventListener('click', () => {
    const value = calculate();
    const summary = `Pricing configuration\n${value.entries.map(entry => `${entry.module.name}: ${entry.quantity} ${entry.module.unit}${entry.quantity > 1 && entry.module.unit !== 'GiB' ? 's' : ''}`).join('\n')}\nCommitment: ${value.plan.name} (${value.plan.commitment})\nMonthly estimate: ${currency(value.total)}\n\nI would like to discuss this configuration and its deployment requirements.`;
    try { sessionStorage.setItem('madhav-labs-pricing', summary); } catch {}
    location.href = '/request-demo/?topic=Pricing%20configuration';
  });
  update();
}

function initForms() {
  const demo = $('[data-request-form]');
  const params = new URLSearchParams(location.search);
  if (demo) {
    let summary = '';
    try { summary = sessionStorage.getItem('madhav-labs-pricing') || sessionStorage.getItem('pricingChallenges') || ''; } catch {}
    const topic = params.get('topic');
    if (summary) $('[name="challenges"]', demo).value = summary.slice(0, 3000);
    else if (topic) $('[name="challenges"]', demo).value = `I would like to discuss ${topic.slice(0, 250)}.`;
  }
  if (params.get('tab') === 'beta' || /\/beta\/?$|\/contact-beta\/?$/.test(location.pathname)) {
    const beta = $('#beta-access');
    if (beta) { beta.open = true; setTimeout(() => beta.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' }), 100); }
  }
  if (location.pathname.includes('/company') && params.get('tab') === 'team') $('#team')?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' });
  $$('[data-request-form], [data-beta-form]').forEach(form => {
    const validateFields = () => {
      $$('input[required]', form).forEach(field => {
        field.setCustomValidity(field.value && !field.value.trim() ? 'Please complete this field.' : '');
        if (field.name === 'phone' && field.value.trim()) {
          const digits = field.value.replace(/\D/g, '');
          if (!/^\+?[\d () .-]+$/.test(field.value.trim()) || digits.length < 7 || digits.length > 18) {
            field.setCustomValidity('Use a valid phone number, including your country code.');
          }
        }
      });
    };
    $$('input[required]', form).forEach(field => field.addEventListener('input', validateFields));
    form.addEventListener('submit', async event => {
      event.preventDefault();
      validateFields();
      if (!form.reportValidity()) return;
      const beta = form.hasAttribute('data-beta-form');
      const fields = new FormData(form);
      const now = new Date();
      const value = name => String(fields.get(name) || '').trim();
      const payload = beta ? { workEmail: value('email'), companyName: value('company'), teamSize: Number(value('teamSize')), primaryUseCase: value('useCase') } : { name: value('name'), email: value('email'), company: value('company'), jobTitle: value('jobTitle'), phone: value('phone').replace(/[^+0-9]/g, ''), challenges: value('challenges'), selectedDate: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`, selectedTime: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}` };
      const button = $('[type="submit"]', form);
      const originalLabel = button.textContent;
      const message = $('[data-form-message]', form);
      message.hidden = true;
      button.disabled = true;
      button.textContent = 'Sending your request…';
      form.setAttribute('aria-busy', 'true');
      const endpoint = beta ? site.betaEndpoint : site.demoEndpoint;
      try {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(18000) });
        const result = await response.json().catch(() => null);
        if (!response.ok || result?.success === false || result?.status === 'error') throw new Error('Request failed');
        message.className = 'form-message is-success';
        message.textContent = result?.delivery === 'saved' ? 'Your request has been saved for the Madhav Labs team. Thank you for sharing your details.' : 'Your request has been received. The Madhav Labs team can follow up using the details you provided.';
        message.hidden = false;
        form.reset();
        if (!beta) { try { sessionStorage.removeItem('madhav-labs-pricing'); sessionStorage.removeItem('pricingChallenges'); } catch {} }
      } catch {
        message.className = 'form-message is-error';
        message.innerHTML = `We couldn’t send your request. Your details are still here—please try again${site.email ? `, or <a href="mailto:${esc(site.email)}?subject=${encodeURIComponent(beta ? 'Madhav Labs beta request' : 'Madhav Labs demo request')}">email the team</a>` : ''}.`;
        message.hidden = false;
      } finally {
        button.disabled = false;
        button.textContent = originalLabel;
        form.removeAttribute('aria-busy');
      }
    });
  });
}

function initCodeCopy() {
  $$('[data-copy-code]').forEach(button => button.addEventListener('click', async () => {
    const code = $('code', button.closest('.code-block')).textContent;
    try { await navigator.clipboard.writeText(code); toast('Example copied.'); }
    catch { toast('Select the example to copy it.'); }
  }));
}

async function handleUnknownRoute() {
  let pathname = location.pathname.replace(/\/index\.html$/, '/');
  if (pathname === '/index.html') pathname = '/';
  if (!pathname.endsWith('/')) pathname += '/';
  if (routes.includes(pathname) || location.pathname === '/404.html') return;
  try {
    const response = await fetch('/404.html');
    const markup = new DOMParser().parseFromString(await response.text(), 'text/html');
    $('#main').innerHTML = $('#main', markup).innerHTML;
    document.title = 'Page not found — Madhav Labs';
    $('link[rel="canonical"]')?.remove();
    const robots = document.createElement('meta');
    robots.name = 'robots'; robots.content = 'noindex'; document.head.append(robots);
  } catch {}
}

initNavigation();
initFilters();
initPreview();
initIntegrations();
initPricing();
initForms();
initCodeCopy();
handleUnknownRoute();
