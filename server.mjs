import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 4173;

const DEFAULT_SUPABASE_URL = 'https://qytsymptnlonaryonoxx.supabase.co';
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_1iHgjMFF5qnlw3X8XXGSpw_3EHomYwL';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache'
  });
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    let pathname = decodeURIComponent(reqUrl.pathname);

    if (pathname === '/api/config') {
      sendJson(res, 200, {
        store: 'MIC STORE',
        supabaseUrl: process.env.SUPABASE_URL || DEFAULT_SUPABASE_URL,
        supabasePublishableKey:
          process.env.SUPABASE_PUBLISHABLE_KEY || DEFAULT_SUPABASE_PUBLISHABLE_KEY
      });
      return;
    }

    if (pathname === '/api/health') {
      sendJson(res, 200, {
        ok: true,
        store: 'MIC STORE',
        runtime: 'local-node-server',
        supabaseConfigured: Boolean(process.env.SUPABASE_URL || DEFAULT_SUPABASE_URL),
        timestamp: new Date().toISOString()
      });
      return;
    }

    if (pathname === '/') {
      pathname = '/index.html';
    }

    const resolvedPath = path.resolve(__dirname, `.${pathname}`);
    if (!resolvedPath.startsWith(__dirname + path.sep) && resolvedPath !== __dirname) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    let stat;
    try {
      stat = await fs.stat(resolvedPath);
    } catch {
      const ext = path.extname(pathname);
      if (!ext) {
        const indexHtml = await fs.readFile(path.join(__dirname, 'index.html'));
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(indexHtml);
        return;
      }
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    let filePath = resolvedPath;
    if (stat.isDirectory()) {
      filePath = path.join(resolvedPath, 'index.html');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const content = await fs.readFile(filePath);

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache'
    });
    res.end(content);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Internal Server Error: ${err?.message || 'unknown'}`);
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`MIC STORE dev server running at http://localhost:${PORT}`);
});
