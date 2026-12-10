import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const portIndex = process.argv.indexOf('--port');
const port = Number(portIndex >= 0 ? process.argv[portIndex + 1] : process.env.PORT || 5173);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.json': 'application/json' };
const apiRoutes = new Map([['/api/website/requestDemo', 'demo'], ['/api/website/elite-beta', 'beta']]);
const endpoints = { demo: process.env.DEMO_ENDPOINT || '', beta: process.env.BETA_ENDPOINT || '' };
const requestDirectory = path.join(root, '.local');

function jsonResponse(response, status, value) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(value));
}

function normalizeSubmission(kind, value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('Invalid request.');
  const field = (name, maximum, required = true) => {
    if (value[name] !== undefined && typeof value[name] !== 'string') throw new TypeError(`Invalid ${name}.`);
    const text = (value[name] || '').trim();
    if ((required && !text) || text.length > maximum) throw new TypeError(`Invalid ${name}.`);
    return text;
  };
  const email = field(kind === 'beta' ? 'workEmail' : 'email', 254);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new TypeError('A valid email is required.');
  if (kind === 'beta') {
    if (!Number.isInteger(value.teamSize) || value.teamSize < 1 || value.teamSize > 1000000) throw new TypeError('Invalid team size.');
    return { workEmail: email, companyName: field('companyName', 160), teamSize: value.teamSize, primaryUseCase: field('primaryUseCase', 300, false) };
  }
  const phone = field('phone', 25);
  const digits = phone.replace(/\D/g, '');
  if (!/^\+?[\d () .-]+$/.test(phone) || digits.length < 7 || digits.length > 18) throw new TypeError('A valid phone number is required.');
  return { name: field('name', 120), email, company: field('company', 160), jobTitle: field('jobTitle', 120), phone: phone.replace(/[^+0-9]/g, ''), challenges: field('challenges', 3000, false), selectedDate: field('selectedDate', 10, false), selectedTime: field('selectedTime', 5, false) };
}

const server = http.createServer(async (request, response) => {
  let url;
  try { url = new URL(request.url, 'http://localhost'); } catch { response.writeHead(400); response.end(); return; }
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  if (url.pathname === '/__madhav-labs-preview') { jsonResponse(response, 200, { preview: true, name: 'Madhav Labs' }); return; }
  if (apiRoutes.has(url.pathname)) {
    if (request.method !== 'POST') { response.writeHead(405); response.end(); return; }
    const kind = apiRoutes.get(url.pathname);
    let body = '';
    let payload;
    try {
      for await (const chunk of request) {
        body += chunk;
        if (Buffer.byteLength(body) > 16000) { jsonResponse(response, 413, { success: false, message: 'The request is too large.' }); return; }
      }
      payload = normalizeSubmission(kind, JSON.parse(body));
    } catch (error) {
      jsonResponse(response, 400, { success: false, message: error instanceof TypeError ? error.message : 'Invalid request data.' });
      return;
    }
    if (endpoints[kind]) {
      try {
        const upstream = await fetch(endpoints[kind], { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(15000) });
        response.writeHead(upstream.status, { 'Content-Type': upstream.headers.get('content-type') || 'application/json', 'Cache-Control': 'no-store' });
        response.end(await upstream.text());
      } catch {
        jsonResponse(response, 502, { success: false, message: 'The request could not be delivered. Please try again.' });
      }
    } else {
      try {
        const id = randomUUID();
        await fs.promises.mkdir(requestDirectory, { recursive: true });
        await fs.promises.appendFile(path.join(requestDirectory, 'requests.ndjson'), JSON.stringify({ id, kind, createdAt: new Date().toISOString(), ...payload }) + '\n', { mode: 0o600 });
        jsonResponse(response, 201, { success: true, delivery: 'saved', id });
      } catch {
        jsonResponse(response, 500, { success: false, message: 'The request could not be saved. Please try again.' });
      }
    }
    return;
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') { response.writeHead(405); response.end(); return; }
  let pathname;
  try { pathname = decodeURIComponent(url.pathname).replace(/\\/g, '/'); } catch { response.writeHead(400); response.end(); return; }
  let file = path.resolve(root, '.' + pathname);
  if ((file !== root && !file.toLowerCase().startsWith((root + path.sep).toLowerCase())) || /(^|\/)(\.|src|scripts|node_modules|package\.json|README\.md)/i.test(pathname)) { response.writeHead(403); response.end(); return; }
  let status = 200;
  let stat;
  try {
    stat = fs.statSync(file);
    if (stat.isDirectory()) {
      if (!pathname.endsWith('/')) { response.writeHead(308, { Location: pathname + '/' + url.search }); response.end(); return; }
      file = path.join(file, 'index.html'); stat = fs.statSync(file);
    }
    if (!stat.isFile()) throw new Error('Not a file');
  } catch {
    if (path.extname(pathname)) { response.writeHead(404); response.end('Not found'); return; }
    file = path.join(root, '404.html'); stat = fs.statSync(file); status = 404;
  }
  response.writeHead(status, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Content-Length': stat.size, 'Cache-Control': 'no-cache' });
  if (request.method === 'HEAD') { response.end(); return; }
  const stream = fs.createReadStream(file);
  stream.on('error', () => response.destroy());
  stream.pipe(response);
});

server.on('error', error => { console.error(`Preview server: ${error.message}`); process.exitCode = 1; });
server.listen(port, '127.0.0.1', () => console.log(`Madhav Labs is running at http://localhost:${port}`));
process.on('SIGINT', () => server.close(() => process.exit()));
