import assert from "node:assert/strict";
import {
  applyAboutSection,
  applyHomeQualityMottoContact,
  applyProductsHead,
  customerHomeContactCtaHtml,
  customerMottoHtml,
  customerQualityHtml,
} from "./apply-home-sections";
import { loadDocument, pageFile } from "./markup";

assert.match(customerQualityHtml(), /id="quality"/);
assert.match(customerQualityHtml(), /Why DYNEX/);
assert.match(customerQualityHtml(), /On the ground in Asia\. Aligned with your standards\./);
assert.match(customerQualityHtml(), /Transparent by default/);
assert.match(customerMottoHtml(), /id="motto"/);
assert.match(customerMottoHtml(), /Our motto/);
assert.match(customerMottoHtml(), /dynex-eyebrow--on-dark/);
assert.match(customerMottoHtml(), /Young · Dynamic · Hardworking · Loyal · Transparent/);
assert.match(customerMottoHtml(), /Dynamis/);
assert.match(customerMottoHtml(), /force linking Southeast Asian makers/);
assert.match(customerMottoHtml(), /no black boxes/);
assert.equal((customerMottoHtml().match(/class="dynex-motto-band__val"/g) || []).length, 5);
assert.match(customerHomeContactCtaHtml(), /id="contact"/);
assert.match(customerHomeContactCtaHtml(), /dynex-contact-cta/);
assert.match(customerHomeContactCtaHtml(), /Have a product idea or drawing\?<br>Send it to us\./);
assert.match(customerHomeContactCtaHtml(), /Request a Quote/);
assert.match(customerHomeContactCtaHtml(), /href="\/contact\/"/);

const aboutSample = `<div class="section--background-light"><section id="gallery-manufacturing-partners"><div class="section__lead"><h2 id="meet-our-vetted-network-of-specialized-manufacturing-partners">On the ground in Southeast Asia </h2></div></section></div>`;
const about = applyAboutSection(aboutSample);
assert.match(about, /id="about"/);
assert.match(about, /dynex-eyebrow"[^>]*>About</);
assert.equal(about.includes("gallery-manufacturing-partners"), false);

const productsSample = `<div class="section--background-light"><section id="products"><div class="section__lead"><h2 id="specialist-industries">Categories we know inside out</h2><p>Five categories</p></div></section></div>`;
const products = applyProductsHead(productsSample);
assert.match(products, /dynex-eyebrow"[^>]*>Products</);
assert.equal(products.includes("Five categories"), false);

const home = loadDocument(pageFile([]));
for (const id of ["about", "services", "products", "process", "quality", "motto", "contact"]) {
  assert.match(home.body, new RegExp(`id="${id}"`));
}
assert.match(home.body, /dynex-contact-cta/);
assert.match(home.body, /Have a product idea or drawing\?/);
assert.match(home.body, /Send it to us\./);
assert.match(home.body, /class="dynex-contact-cta__btn"[^>]*href="\/contact\/"[^>]*>Request a Quote</);
assert.match(home.body, /href="\/about\/"/);
assert.match(home.body, /href="\/#services"/);
assert.match(home.body, /href="\/#quality"/);
assert.match(home.body, /href="\/contact\/"/);
assert.match(home.body, /class="dynex-site__navlink"[^>]*href="\/contact\/"/);
assert.match(home.body, /Why DYNEX/);
assert.match(home.body, /Our motto/);
assert.equal(home.body.includes('id="the-hubs-standard-home"'), false);
assert.equal(home.body.includes('id="the-easy-way-to-start-production"'), false);
assert.equal(home.body.includes('id="instant-online-quotes-home"'), false);
assert.equal(home.body.includes('id="production-manufacturing-infographic"'), false);
assert.equal(home.body.includes('id="join-100000-businesses"'), false);
assert.equal(home.body.includes("content-cta-block--full-width-dark"), false);
assert.equal(home.body.includes("Send it to us. We reply within 24 hours."), false);
assert.equal(home.body.includes("Sample QC report"), false);
assert.equal(home.body.includes("Factory search, audits, and photo inspection reports before anything ships."), false);
assert.equal(home.body.includes('id="manufacturing-capabilities"'), false);

const wired = applyHomeQualityMottoContact(
  `<div class="section--background-light"><section id="the-hubs-standard-home"><h2 id="centralized-standards-for-consistent-quality">x</h2></section></div><div class="section--background-light"><section id="products"><div class="section__lead"><h2>Categories</h2></div></section></div><div class="section--background-light"><section id="the-easy-way-to-start-production"><h2>DYNEX</h2></section></div>`,
);
assert.match(wired, /id="quality"/);
assert.match(wired, /id="motto"/);
assert.match(wired, /id="contact"/);
assert.match(wired, /dynex-contact-cta/);

console.log("apply-home-sections.test.ts ok");
