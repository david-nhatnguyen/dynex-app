import assert from "node:assert/strict";
import { applySpecialistCategories } from "./apply-specialist-categories";
import { loadDocument, pageFile } from "./markup";

const home = loadDocument(pageFile([]));
assert.match(home.body, /id="products"/);
assert.equal(home.body.includes('id="specialist-industries-homepage"'), false);
assert.equal(home.body.includes('id="case-studies-gallery"'), false);
assert.match(home.body, /Categories we know inside out/);
assert.match(home.body, /Five categories, plus outdoor hardware programs when a buyer needs a sixth line/);
assert.match(home.body, /src="\/images\/brand\/dynex-product-lawn-garden\.jpg"/);
assert.match(home.body, /src="\/images\/brand\/dynex-product-towing\.jpg"/);
assert.match(home.body, /src="\/images\/brand\/dynex-product-cargo\.jpg"/);
assert.match(home.body, /src="\/images\/brand\/dynex-product-injection\.jpg"/);
assert.match(home.body, /src="\/images\/brand\/dynex-product-tool-design\.jpg"/);
assert.match(home.body, /Garden tools, watering accessories, carts and planters\./);
assert.match(home.body, /Hitches, ball mounts, hitch pins and receivers\./);
assert.match(home.body, /Ratchet straps, cargo nets, bars and anchors\./);
assert.match(home.body, /Molded parts, housings and technical components\./);
assert.match(home.body, /Mold and fixture design, built to cut cost\./);
assert.match(home.body, /Read more/);
assert.match(home.body, /class="u-text-strong"[^>]*>\s*<span[^>]*>Read more<\/span>\s*<\/a>/);
assert.equal(home.body.includes('class="u-text-strong"\n        <span'), false);

const sectionAt = home.body.indexOf('id="products"');
const section = home.body.slice(sectionAt, sectionAt + 25000);
assert.equal((section.match(/<div class="card">/g) || []).length, 5);
assert.equal(section.includes("AS 9100"), false);
assert.equal(section.includes("/industries/aerospace-manufacturing/"), false);

const cardsMarker = section.indexOf("content-cards--capabilities");
assert.ok(cardsMarker >= 0);
const toolAt = section.indexOf("Tool Design", cardsMarker);
const lawnAt = section.indexOf("Lawn &amp; Garden", cardsMarker);
assert.ok(lawnAt >= 0 && toolAt > lawnAt);
// All five titles appear before </section>
const sectionClose = section.indexOf("</section>");
assert.ok(toolAt < sectionClose);

const fourCardSample = `<div class="section--background-light"><section id="specialist-industries-homepage"><div class="content-cards content-cards--capabilities"><div class="card"><a class="u-anchor-overlay" href="/old/">x</a><img src="/old.jpg" data-src="/old.jpg" alt="x" /><div class="text"><div class="title">Old</div><span class="body-text"><p>Old body</p></span><a class="u-text-strong" href="/old/"><span>Read more</span></a></div></div><div class="card"><a class="u-anchor-overlay" href="/old2/">x</a><img src="/old2.jpg" data-src="/old2.jpg" alt="x" /><div class="text"><div class="title">Old2</div><span class="body-text"><p>Old body 2</p></span><a class="u-text-strong" href="/old2/"><span>Read more</span></a></div></div><div class="card"><a class="u-anchor-overlay" href="/old3/">x</a><img src="/old3.jpg" data-src="/old3.jpg" alt="x" /><div class="text"><div class="title">Old3</div><span class="body-text"><p>Old body 3</p></span><a class="u-text-strong" href="/old3/"><span>Read more</span></a></div></div><div class="card"><a class="u-anchor-overlay" href="/old4/">x</a><img src="/old4.jpg" data-src="/old4.jpg" alt="x" /><div class="text"><div class="title">Old4</div><span class="body-text"><p>Old body 4</p></span><a class="u-text-strong" href="/old4/"><span>Read more</span></a></div></div></div></section></div>`;
const next = applySpecialistCategories(fourCardSample);
assert.match(next, /Lawn &amp; Garden/);
assert.match(next, /Tool Design/);
assert.equal((next.match(/<div class="card">/g) || []).length, 5);
assert.equal(next.includes("Old body"), false);
// 5th card must stay inside content-cards: Tool Design before the wrapper's sibling close pattern
const inner = next.slice(next.indexOf("content-cards--capabilities"), next.indexOf("</section>"));
assert.equal((inner.match(/<div class="card">/g) || []).length, 5);
assert.match(inner, /Tool Design/);
assert.match(next, /id="products"/);

console.log("apply-specialist-categories.test.ts ok");
