import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, extname, sep } from 'node:path';
const root = fileURLToPath(new URL('.', import.meta.url));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.md': 'text/plain', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
// Only the reviewed public examples and assets are served, never the working directory at large.
const allowed = new Set([
  'index.html', 'styles.css', 'app.js', 'README.md', 'package.json', 'server.js',
  'CONTRIBUTING.md', 'SECURITY.md',
  'lib/checklist.js', 'lib/validation.js', 'lib/queue.js', 'lib/assignment-conflicts.js',
  'tests/models.test.js', 'tests/assignment-conflicts.test.js',
  'docs/CASE_STUDIES.md', 'docs/DAYSTEER_IMPLEMENTATION.md', 'docs/REPOSITORY_GUIDE.md',
  'assets/urbanotech-labs-banner.png', 'assets/urbanotech-labs-mark.png',
  'assets/urbanotech-labs-horizontal.png', 'assets/urbanotech-labs-horizontal-white.png', 'assets/github-social-preview.png',
  ...['daysteer-logo.png', 'employee-job.jpg', 'manager-schedule.jpg', 'urbanotech-labs.png',
    'facebook.png', 'instagram.png', 'linkedin.png', 'tiktok.png', 'youtube.png']
    .map(name => `assets/daysteer-email/${name}`)
]);
createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const relative = pathname === '/' ? 'index.html' : pathname.slice(1);
    if (!allowed.has(relative)) { response.writeHead(404).end('Not found'); return; }
    const file = resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
    if (!file.startsWith(root.endsWith(sep) ? root : root + sep)) { response.writeHead(403).end(); return; }
    const body = await readFile(file);
    const type = types[extname(file)] || 'application/octet-stream';
    const contentType = type.startsWith('text/') || type === 'application/json' ? `${type}; charset=utf-8` : type;
    response.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    response.end(body);
  } catch { response.writeHead(404).end('Not found'); }
}).listen(4173, '127.0.0.1', () => console.log('Portfolio: http://127.0.0.1:4173'));
