// Servidor estático mínimo (sem dependências) para o portal Well Done
const http = require("http");
const fs = require("fs");
const path = require("path");
const PUBLIC = path.join(__dirname, "public");
const PORT = process.env.PORT || 3000;
const TYPES = { ".html": "text/html; charset=utf-8", ".png": "image/png", ".ico": "image/x-icon", ".svg": "image/svg+xml", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".otf": "font/otf", ".woff2": "font/woff2" };
http.createServer((req, res) => {
  const url = decodeURIComponent((req.url || "/").split("?")[0]);
  if (url === "/health") { res.writeHead(200, { "content-type": "text/plain" }); return res.end("ok"); }
  let file = path.normalize(path.join(PUBLIC, url === "/" ? "index.html" : url));
  if (!file.startsWith(PUBLIC)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { file = path.join(PUBLIC, "index.html"); data = fs.readFileSync(file); }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, {
      "content-type": TYPES[ext] || "application/octet-stream",
      "cache-control": ext === ".html" ? "no-cache" : "public, max-age=86400",
      "x-content-type-options": "nosniff",
      "x-frame-options": "DENY",
      "content-security-policy": "frame-ancestors 'none'",
      "referrer-policy": "strict-origin-when-cross-origin",
      "strict-transport-security": "max-age=31536000; includeSubDomains",
    });
    res.end(data);
  });
}).listen(PORT, "0.0.0.0", () => console.log("Portal Well Done na porta " + PORT));
