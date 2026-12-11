#!/usr/bin/env node
/**
 * Static dev server.
 *   default            → web/  (clean DYNEX site)          http://localhost:3456/
 *   SITE_DIR=site      → site/ (original template mirror, + public/ fallback)
 * POST is answered like GET so the contact form can be tried locally.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteDir = process.env.SITE_DIR || "web";
const site = path.join(root, siteDir);
const pub = path.join(root, "public");
const port = Number(process.env.PORT || 3456);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".map": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".pdf": "application/pdf",
};

function under(base, target) {
  const rel = path.relative(base, target);
  return rel && !rel.startsWith("..") && !path.isAbsolute(rel);
}

function candidates(urlPath) {
  let p = decodeURIComponent(urlPath.split("?")[0] || "/");
  if (!p.startsWith("/")) p = `/${p}`;
  if (p.includes("\0")) return [];
  const rel = p === "/" ? "" : p.replace(/^\/+/, "");
  const out = [];
  if (!rel) {
    out.push(path.join(site, "index.html"));
  } else {
    out.push(path.join(site, rel));
    out.push(path.join(site, rel, "index.html"));
    if (siteDir === "site") out.push(path.join(pub, rel));
  }
  return out;
}

function send(res, code, body, type) {
  res.writeHead(code, {
    "Content-Type": type || "text/plain; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const urlPath = req.url || "/";
  for (const file of candidates(urlPath)) {
    if (!under(root, file)) continue;
    let st;
    try {
      st = fs.statSync(file);
    } catch {
      continue;
    }
    if (st.isDirectory()) {
      const index = path.join(file, "index.html");
      try {
        st = fs.statSync(index);
        if (st.isFile()) {
          const html = fs.readFileSync(index);
          send(res, 200, html, MIME[".html"]);
          return;
        }
      } catch {
        continue;
      }
    }
    if (st.isFile()) {
      const ext = path.extname(file).toLowerCase();
      const data = fs.readFileSync(file);
      send(res, 200, data, MIME[ext] || "application/octet-stream");
      return;
    }
  }
  const notFound = path.join(site, "404.html");
  if (fs.existsSync(notFound)) send(res, 404, fs.readFileSync(notFound), MIME[".html"]);
  else send(res, 404, "Not found");
});

server.listen(port, () => {
  console.log(`static: ${siteDir}/ at http://localhost:${port}/`);
});
