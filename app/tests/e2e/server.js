// Serveur des tests de bout en bout avec l'API simulée : l'espace adulte construit (dist/) sous /suivi, comme Caddy, et
// les chapitres, les polices, le QR code et les règles des packs du jeu (../packs, ../fonts, ../js/vendor/qrcodegen.js,
// ../js/core/pack-rules.js). L'API (/api) n'existe pas ici : chaque test la simule (page.route) avec des réponses typées
// par le contrat.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve(import.meta.dirname, "../../..");
const dist = resolve(import.meta.dirname, "../../dist");
const port = Number(process.env.PORT || 4174);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".woff2": "font/woff2", ".svg": "image/svg+xml" };

execFileSync(process.execPath, [join(root, "tools/catalog.js")], { stdio: "ignore" }); // packs/catalog.js (pas dans git)

/** Un fichier sous `base`, jamais en dehors. */
function file(base, path) {
  const full = normalize(join(base, path));
  return full.startsWith(base + "/") && existsSync(full) && statSync(full).isFile() ? full : null;
}

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let found = null;
  if (path === "/suivi") { res.writeHead(308, { Location: "/suivi/" }).end(); return; }
  if (path.startsWith("/suivi/")) found = file(dist, path.slice("/suivi".length)) || join(dist, "index.html");
  else if (path.startsWith("/packs/") || path.startsWith("/fonts/") || path === "/js/vendor/qrcodegen.js" || path === "/js/core/pack-rules.js") found = file(root, path);
  if (!found) { res.writeHead(404).end(); return; }
  res.writeHead(200, { "Content-Type": types[extname(found)] || "application/octet-stream", "Cache-Control": "no-store" });
  res.end(readFileSync(found));
}).listen(port, "127.0.0.1");
