import assert from "node:assert/strict";
import { loadDocument, pageFile } from "./markup";

const home = loadDocument(pageFile([]));

assert.match(home.styles, /id="dynex-brand-colors"/);
assert.equal(home.styles.includes("dynex-customer-css"), false);
assert.match(home.body, /<header class="dynex-site"/);
assert.match(home.body, /class="dynex-hero"/);
assert.equal(home.body.includes('id="h3d-navbar"'), false);
assert.equal(home.body.includes("cnc-hero"), false);

console.log("core-page.test.ts ok");
