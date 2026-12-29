import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createGzip } from "node:zlib";

/**
 * Sirve ./out como lo hace GitHub Pages, para revisar el sitio ya construido.
 *
 *   npm run preview           # http://localhost:4180
 *   npm run preview -- 3000   # otro puerto
 */
const ROOT = resolve(fileURLToPath(new URL("../out", import.meta.url)));
const PORT = Number(process.argv[2] ?? 4180);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

function locate(url) {
  const path = normalize(decodeURIComponent(new URL(url, "http://x").pathname));
  const file = join(ROOT, path.endsWith("/") ? `${path}index.html` : path);
  return file.startsWith(ROOT) && statSync(file, { throwIfNoEntry: false })?.isFile()
    ? file
    : null;
}

createServer((request, response) => {
  const file = locate(request.url ?? "/");
  const type = TYPES[extname(file ?? ".html")] ?? "application/octet-stream";
  // GitHub Pages comprime el texto. Sin esto, Lighthouse mide de menos.
  const zip = /text|json|xml|svg/.test(type);
  response.writeHead(file ? 200 : 404, {
    "Content-Type": type,
    ...(zip ? { "Content-Encoding": "gzip" } : {}),
  });
  const body = createReadStream(file ?? join(ROOT, "404.html"));
  (zip ? body.pipe(createGzip()) : body).pipe(response);
}).listen(PORT, "127.0.0.1", () => console.log(`http://localhost:${PORT}`));
