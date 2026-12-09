import assert from "node:assert/strict";
import { applyCustomerAbout, customerAboutHtml } from "./apply-customer-about";
import { loadDocument, pageFile } from "./markup";

assert.match(customerAboutHtml(), /class="dynex-phero"/);
assert.match(customerAboutHtml(), /About DYNEX/);
assert.match(customerAboutHtml(), /Who we are/);
assert.match(customerAboutHtml(), /What does the name mean/);
assert.match(customerAboutHtml(), /dynex-about__amis/);
assert.match(customerAboutHtml(), /Four lines of business/);
assert.match(customerAboutHtml(), /Our values/);
assert.match(customerAboutHtml(), /Young · Dynamic · Hardworking · Loyal · Transparent/);
assert.equal((customerAboutHtml().match(/class="dynex-about__val"/g) || []).length, 5);
assert.match(customerAboutHtml(), /Let's talk about your next product/);
assert.match(customerAboutHtml(), /12 years/);

const sample = `<header class="dynex-site">x</header><div class="hubs-junk">old</div><footer class="dynex-foot">f</footer>`;
const next = applyCustomerAbout(sample);
assert.match(next, /dynex-phero/);
assert.equal(next.includes("hubs-junk"), false);
assert.match(next, /<footer class="dynex-foot">/);

const about = loadDocument(pageFile(["about"]));
assert.match(about.body, /<header class="dynex-site"/);
assert.match(about.body, /class="dynex-phero"/);
assert.equal(about.body.includes('class="dynex-hero"'), false);
assert.equal(/<header\b[^>]*\bh3d-navbar/.test(about.body), false);
assert.match(about.body, /Who we are/);
assert.match(about.body, /Four lines of business/);
assert.match(about.body, /href="\/services\/sourcing-qa\/"/);
assert.match(about.body, /Our values/);
assert.match(about.body, /<footer class="dynex-foot">/);
assert.match(about.title, /About/i);

const home = loadDocument(pageFile([]));
assert.match(home.body, /href="\/about\/"/);

console.log("apply-customer-about.test.ts ok");
