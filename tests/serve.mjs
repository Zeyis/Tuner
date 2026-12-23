// Minimal local server: node tests/serve.mjs, then open http://localhost:8123
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';

createServer((req, res) => {
  if (req.url.split('?')[0] !== '/') { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
  res.end(readFileSync(new URL('../index.html', import.meta.url)));
}).listen(8123, '127.0.0.1', () => console.log('http://localhost:8123'));
