// Minimal zero-dependency static server for previewing `out/` locally.
// Mirrors Cloudflare Pages behaviour closely enough: serves index.html for
// directories, 404.html (with status 404) for anything missing, gzips text,
// and caches hashed assets forever — so Lighthouse runs against it are fair.
// Usage: node scripts/serve.mjs [dir] [port]
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const root = path.resolve(process.argv[2] ?? "out");
const port = Number(process.argv[3] ?? process.env.PORT ?? 3000);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

function resolveFile(urlPath) {
  const safe = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  let file = path.join(root, safe);
  if (!file.startsWith(root)) return null;
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  else if (!fs.existsSync(file) && fs.existsSync(`${file}.html`)) file = `${file}.html`;
  return fs.existsSync(file) ? file : null;
}

http
  .createServer((req, res) => {
    const urlPath = new URL(req.url ?? "/", "http://x").pathname;
    // Match Cloudflare Pages: /about → /about/ when a directory index exists.
    if (!urlPath.endsWith("/") && !path.extname(urlPath) && fs.existsSync(path.join(root, urlPath, "index.html"))) {
      res.writeHead(308, { Location: `${urlPath}/` }).end();
      return;
    }
    const file = resolveFile(urlPath);
    const status = file ? 200 : 404;
    const target = file ?? path.join(root, "404.html");
    const type = types[path.extname(target)] ?? "application/octet-stream";
    const headers = { "Content-Type": type, Vary: "Accept-Encoding" };
    if (urlPath.startsWith("/_next/static/")) headers["Cache-Control"] = "public, max-age=31536000, immutable";
    const compress = /text|javascript|json|xml|svg/.test(type) && /gzip/.test(req.headers["accept-encoding"] ?? "");
    if (compress) headers["Content-Encoding"] = "gzip";
    res.writeHead(status, headers);
    const stream = fs.createReadStream(target);
    (compress ? stream.pipe(zlib.createGzip()) : stream).pipe(res);
  })
  .listen(port, () => console.log(`Serving ${root} at http://localhost:${port}`));
