// Static development server for Indonesia in Numbers (Node 22 stdlib)
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const appDirectory = resolve(fileURLToPath(new URL('./app', import.meta.url)));

const commandArgs = process.argv.slice(2);
const portFlagIndex = commandArgs.indexOf('--port');
const specifiedPort = portFlagIndex >= 0 ? Number(commandArgs[portFlagIndex + 1]) : 8080;
const serverPort = Number.isInteger(specifiedPort) && specifiedPort > 0 && specifiedPort < 65536 ? specifiedPort : 8080;

const CONTENT_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

const server = createServer((req, res) => {
  const requestUrl = new URL(req.url ?? '/', 'http://localhost');
  let pathname: string;
  try {
    pathname = decodeURIComponent(requestUrl.pathname);
  } catch {
    res.writeHead(400, { 'content-type': 'text/plain' }).end('Bad Request');
    return;
  }

  if (pathname.endsWith('/')) {
    pathname += 'index.html';
  }

  const resolvedPath = resolve(join(appDirectory, normalize(pathname)));
  if (resolvedPath !== appDirectory && !resolvedPath.startsWith(appDirectory + sep)) {
    res.writeHead(403, { 'content-type': 'text/plain' }).end('Forbidden');
    return;
  }

  let fileStats;
  try {
    fileStats = statSync(resolvedPath);
    if (!fileStats.isFile()) {
      throw new Error('Not a file');
    }
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain' }).end('Not Found');
    return;
  }

  const ext = extname(resolvedPath).toLowerCase();
  const contentType = CONTENT_TYPES[ext] ?? 'application/octet-stream';

  res.writeHead(200, {
    'content-type': contentType,
    'content-length': fileStats.size,
    'cache-control': 'no-store',
  });

  createReadStream(resolvedPath).pipe(res);
});

server.listen(serverPort, '127.0.0.1', () => {
  console.log(`Indonesia in Numbers server active at http://127.0.0.1:${serverPort}`);
});
