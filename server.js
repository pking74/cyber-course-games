// Tiny zero-dependency static file server for Railway (or any Node host).
// Serves the repository root. Sets no X-Frame-Options or CSP frame-ancestors,
// so Moodle can embed a game in an iframe.
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = process.env.PORT || 8080;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2', '.zip': 'application/zip'
};
const BLOCKED = new Set(['server.js', 'package.json', 'package-lock.json', 'railway.json']);

function send(res, status, body, type) {
  res.writeHead(status, { 'Content-Type': type || 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' });
  res.end(body);
}

http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method Not Allowed');
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { return send(res, 400, 'Bad Request'); }
  if (urlPath === '/healthz') return send(res, 200, 'ok');
  let file = path.normalize(path.join(ROOT, urlPath));
  if (!file.startsWith(ROOT)) return send(res, 403, 'Forbidden');
  fs.stat(file, (err, st) => {
    if (!err && st.isDirectory()) {
      if (!urlPath.endsWith('/')) { res.writeHead(301, { Location: urlPath + '/' }); return res.end(); }
      file = path.join(file, 'index.html');
    }
    const rel = path.relative(ROOT, file);
    if (rel.startsWith('.') || rel.split(path.sep).some(p => p.startsWith('.')) || BLOCKED.has(rel)) return send(res, 404, 'Not Found');
    fs.readFile(file, (e, data) => {
      if (e) {
        return fs.readFile(path.join(ROOT, '404.html'), (e2, nf) => e2 ? send(res, 404, 'Not Found') : send(res, 404, nf, TYPES['.html']));
      }
      const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' });
      res.end(req.method === 'HEAD' ? undefined : data);
    });
  });
}).listen(PORT, '0.0.0.0', () => console.log('cyber-course-games static server on port ' + PORT));
