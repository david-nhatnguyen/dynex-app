import assert from "node:assert/strict";
import { loadHomepage, runsAsJavaScript } from "./markup";

assert.equal(runsAsJavaScript(undefined), true);
assert.equal(runsAsJavaScript("text/javascript"), true);
assert.equal(runsAsJavaScript("module"), true);
assert.equal(runsAsJavaScript("application/ld+json"), false);
assert.equal(runsAsJavaScript("text/template"), false);

const home = loadHomepage();
const dataScripts = home.scripts.filter((script) => !runsAsJavaScript(script.type));
assert.ok(dataScripts.length >= 2);
assert.ok(dataScripts.every((script) => script.type === "application/ld+json"));
assert.equal(
  home.scripts.some((script) => script.code?.includes('"@context"') && runsAsJavaScript(script.type)),
  false,
);
assert.match(home.body, /class="dynex-hero"/);
assert.equal(home.body.includes("frameCss"), false);
assert.ok(home.styles.includes("<style"));
assert.ok(home.styles.includes("<style"));

console.log("script-type.test.ts ok");
