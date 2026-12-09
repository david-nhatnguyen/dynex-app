import assert from "node:assert/strict";
import { dynexHashScrollScript } from "./dynex-hash-scroll";
import { loadDocument, pageFile } from "./markup";

const code = dynexHashScrollScript();
assert.match(code, /process/);
assert.match(code, /products/);
assert.match(code, /scrollTo/);
assert.match(code, /scrollRestoration/);
assert.match(code, /manual/);
assert.match(code, /sessionStorage/);
assert.match(code, /dynex-scroll-to/);
assert.match(code, /location\.assign/);
assert.match(code, /prefers-reduced-motion/);
assert.equal(code.includes("setInterval"), false);
assert.equal(code.includes("scrollIntoView"), false);
assert.match(code, /return p==="\/";/);
assert.equal(code.includes('return p==="/");'), false);
assert.match(code, /setTimeout\(once,800\)/);
assert.equal(code.includes("<"), false, "safeInline turns < into \\u003c and breaks parse");
{
  const safe = code.replace(/</g, "\\u003c");
  assert.doesNotThrow(() => new Function(safe));
}

const home = loadDocument(pageFile([]));
assert.equal(
  home.scripts.some((s) => s.id === "dynex-hash-scroll" && (s.code || "").includes("dynex-scroll-to")),
  true,
);
assert.match(home.body, /href="\/#products"[^>]*>Products</);
assert.match(home.body, /href="\/#process"[^>]*>How We Work</);

console.log("dynex-hash-scroll.test.ts ok");
