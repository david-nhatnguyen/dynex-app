import assert from "node:assert/strict";
import { customerHeaderHtml } from "./apply-customer-hero";
import { applyVietnamese } from "./apply-vietnamese";
import { DYNEX_LANG_KEY, dynexLangScript, viAttr } from "./dynex-lang";
import { loadDocument, pageFile } from "./markup";

assert.equal(viAttr('A "b"'), ' data-vi="A &quot;b&quot;"');

const header = customerHeaderHtml();
assert.match(header, /data-set="vi"/);
assert.match(header, /onclick="dynexSetLang\('vi'\)"/);
assert.match(header, /data-vi="Giới thiệu"/);
assert.match(header, /data-vi="Nhận báo giá"/);

const script = dynexLangScript();
assert.match(script, /dynexSetLang/);
assert.match(script, new RegExp(DYNEX_LANG_KEY));
assert.match(script, /localStorage/);

const sample = applyVietnamese(`<script>var Learn more = 1;</script><p>Learn more</p><p>sales@dynex.vn</p><p>About <b>Quality</b> today</p>`);
assert.match(sample, /<p data-vi="Tìm hiểu thêm">Learn more<\/p>/);
assert.equal(sample.includes("<p data-vi"), true);
assert.match(sample, /<script>var Learn more = 1;<\/script>/);
assert.equal(/<p[^>]*data-vi[^>]*>sales@dynex\.vn<\/p>/.test(sample), false);
assert.match(sample, /<b data-vi="Chất lượng">Quality<\/b>/);
assert.match(sample, /data-vi="[^"]*hôm nay|data-vi="[^"]*Giới thiệu/);

const home = loadDocument(pageFile([]));
assert.equal(home.scripts.some((item) => item.id === "dynex-lang" && item.code?.includes("dynexSetLang")), true);
assert.match(home.body, /data-vi="Yêu cầu báo giá"/);
assert.match(home.body, /data-vi="Tìm hiểu thêm →"/);
assert.match(home.body, /data-vi="Bốn dịch vụ, một đối tác chịu trách nhiệm"/);
assert.match(home.body, />Learn more →</);

const about = loadDocument(pageFile(["about"]));
assert.equal(about.scripts.some((item) => item.id === "dynex-lang"), true);
assert.match(about.body, /data-vi="Giới thiệu"/);
assert.ok((about.body.match(/data-vi="/g) ?? []).length > 40);

const contact = loadDocument(pageFile(["contact"]));
assert.match(contact.body, /data-vi="Liên hệ với chúng tôi"/);
assert.match(contact.body, /data-vi="Văn phòng"/);

const services = loadDocument(pageFile(["services"]));
assert.ok((services.body.match(/data-vi="/g) ?? []).length > 40);

console.log("dynex-lang.test.ts ok");
