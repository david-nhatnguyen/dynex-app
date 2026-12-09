import assert from "node:assert/strict";
import { applyCustomerContact, customerContactPageHtml } from "./apply-customer-contact";
import { customerHeaderHtml } from "./apply-customer-hero";
import { customerHeroCss } from "./customer-hero-css";
import { loadDocument, pageFile } from "./markup";

assert.match(customerHeaderHtml(), /class="dynex-site__navlink"[^>]*href="\/contact\/"[^>]*>Contact</);
assert.equal(customerHeaderHtml().includes('href="/#contact"'), false);

const html = customerContactPageHtml();
assert.match(html, /class="dynex-phero"/);
assert.match(html, /Have a product idea or drawing/);
assert.match(html, /Get a quote/);
assert.match(html, /sales@dynex\.vn/);
assert.match(html, /\+84 28 7300 1846/);
assert.match(html, /class="dynex-rfq"/);
assert.match(html, /action="\/api\/rfq\/"/);
assert.match(html, /name="quantity"/);
assert.match(html, /Send Request/);
assert.match(html, /within 24 hours/);
assert.match(customerHeroCss(), /\.dynex-rfq input[\s\S]*?color:#0e1b2c !important/i);
assert.match(customerHeroCss(), /\.dynex-rfq__submit\{[\s\S]*?width:100%/);
assert.match(customerHeroCss(), /\.dynex-contact-page__lead\{[^}]*color:#46505e !important/i);

const sample = `<header class="dynex-site">x</header><div class="old">junk</div><footer class="dynex-foot">f</footer>`;
const next = applyCustomerContact(sample);
assert.match(next, /class="dynex-rfq"/);
assert.equal(next.includes("junk"), false);

const page = loadDocument(pageFile(["contact"]));
assert.match(page.body, /<header class="dynex-site"/);
assert.match(page.body, /class="dynex-phero"/);
assert.equal(page.body.includes('class="dynex-hero"'), false);
assert.match(page.body, /class="dynex-rfq"/);
assert.match(page.body, /<footer class="dynex-foot">/);
assert.match(customerHeroCss(), /\.dynex-rfq\{/);
assert.match(customerHeroCss(), /\.dynex-contact-page__info/);

console.log("apply-customer-contact.test.ts ok");
