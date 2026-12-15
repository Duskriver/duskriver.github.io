import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const media = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.mp3': 'audio/mpeg',
  '.txt': 'text/plain; charset=utf-8',
};
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = resolve(root, pathname === '/' ? 'index.html' : '.' + pathname);
    if (!file.startsWith(root) || !media[extname(file)]) throw Error();
    const info = await stat(file);
    if (!info.isFile()) throw Error();
    const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
    const start = range ? +range[1] : 0;
    const end = range?.[2] ? Math.min(+range[2], info.size - 1) : info.size - 1;
    if (start > end) return res.writeHead(416, { 'Content-Range': 'bytes */' + info.size }).end();
    if (range) res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + info.size);
    res.writeHead(range ? 206 : 200, {
      'Content-Type': media[extname(file)],
      'Content-Length': end - start + 1,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-cache',
    });
    if (req.method === 'HEAD') return res.end();
    createReadStream(file, { start, end }).pipe(res);
  } catch {
    res.writeHead(404).end('Not found');
  }
});
const flag = process.argv.indexOf('--port');
const port = Number(flag >= 0 ? process.argv[flag + 1] : process.env.PORT || 4173);
server.listen(port, '127.0.0.1', () => console.log('Local: http://127.0.0.1:' + server.address().port + '/'));
