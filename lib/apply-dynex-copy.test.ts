import assert from "node:assert/strict";
import { productLabels, serviceLabels, stepLabels } from "../content/dynex-copy";
import { applyDynexCopy } from "./apply-dynex-copy";

const html = `
<h1>From prototype parts to production runs</h1>
<a href="/cnc-machining/" class="u-anchor-overlay">CNC machining</a>
<img src="/images/trans.gif" data-src="/cdn/cnc.webp" alt="CNC machining factory" />
<div class="title">3D printing</div>
<div class="title">Sheet metal fabrication</div>
<div class="title">Injection molding</div>
<div class="card-title">Upload CAD file</div>
<div class="card-title">Confirm specs</div>
<div class="card-title">Receive instant quote</div>
<div class="card-title">Manufacturing</div>
<div class="card-title">Quality control</div>
<div class="card-title">Delivery</div>
<p>Protolabs Network builds prototype parts for customers who need a long manufacturing story that should not survive this pass.</p>
`;

const next = applyDynexCopy(html);

assert.equal(serviceLabels.join("|"), "Sourcing & Quality Assurance|Logistic Services|Product Design & Improvement|OEM & ODM");
assert.equal(productLabels[0], "Lawn & Garden");
assert.equal(productLabels[4], "Tool Design");
assert.equal(stepLabels[0], "Idea / Drawing");
assert.equal(stepLabels[5], "Logistics");
assert.match(next, /Your trusted sourcing &amp; manufacturing partner in Southeast Asia/);
assert.match(next, /href="\/cnc-machining\/"/);
assert.match(next, /data-src="\/cdn\/cnc.webp"/);
assert.match(next, /class="u-anchor-overlay"/);
assert.match(next, /alt="CNC machining factory"/);
assert.match(next, />Sourcing &amp; Quality Assurance</);
assert.match(next, />Logistic Services</);
assert.match(next, />Product Design &amp; Improvement</);
assert.match(next, />OEM &amp; ODM</);
assert.match(next, />Idea \/ Drawing</);
assert.match(next, />Logistics</);
assert.equal(/Protolabs|Hubs/.test(next.replace(/alt="[^"]*"/g, "")), false);

console.log("apply-dynex-copy.test.ts ok");
