import assert from "node:assert/strict";
import { applyCustomerServicesPage, customerServicesPageHtml } from "./apply-customer-services-page";
import { loadDocument, pageFile } from "./markup";

const html = customerServicesPageHtml();
assert.match(html, /class="dynex-phero"/);
assert.match(html, /Four services, one accountable partner/);
assert.match(html, /id="s1"/);
assert.match(html, /id="s2"/);
assert.match(html, /id="s3"/);
assert.match(html, /id="s4"/);
assert.match(html, /Sourcing &amp; Quality Assurance/);
assert.match(html, /Logistic Services/);
assert.match(html, /Product Design &amp; Improvement/);
assert.match(html, /OEM &amp; ODM/);
assert.match(html, /What we can do/);
assert.match(html, /You receive/);
assert.match(html, /Not sure which service you need/);
assert.equal((html.match(/class="dynex-svc/g) || []).length >= 4, true);

const sample = `<header class="dynex-site">x</header><div class="old">junk</div><footer class="dynex-foot">f</footer>`;
const next = applyCustomerServicesPage(sample);
assert.match(next, /id="s1"/);
assert.equal(next.includes("junk"), false);

const page = loadDocument(pageFile(["services"]));
assert.match(page.body, /<header class="dynex-site"/);
assert.match(page.body, /class="dynex-phero"/);
assert.equal(page.body.includes('class="dynex-hero"'), false);
assert.match(page.body, /id="s1"/);
assert.match(page.body, /id="s4"/);
assert.match(page.body, /Factory shortlist/);
assert.match(page.body, /<footer class="dynex-foot">/);
assert.match(page.body, /href="\/services\/#s1"/);

const home = loadDocument(pageFile([]));
assert.match(home.body, /href="\/services\/"/);
assert.match(home.body, /href="\/services\/#s1"/);

console.log("apply-customer-services-page.test.ts ok");
