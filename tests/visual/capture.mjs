#!/usr/bin/env node
/**
 * Full-page screenshots through the local Google Chrome (CDP, no npm packages).
 *
 *   node tests/visual/capture.mjs [--sides template,web] [--pages /,/about/] [--widths 1440,768,390]
 *
 * Serves site/ (template) and web/ (clean site) on their own ports, captures every page at every
 * width, writes PNGs to tests/visual/out/<side>/<page>-<width>.png plus a JSON report with
 * console errors and failed requests for each capture.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const outDir = path.join(root, "tests/visual/out");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const arg = (name, def) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : def;
};
const SIDES = arg("sides", "template,web").split(",");
const PAGES = arg("pages", "/,/about/,/services/,/contact/,/thank-you/").split(",");
const WIDTHS = arg("widths", "1440,768,390").split(",").map(Number);
const PORTS = { web: 3470, template: 3471 };
const DIRS = { web: "web", template: "site" };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function startServer(side) {
  const p = spawn(process.execPath, [path.join(root, "scripts/serve-site.mjs")], {
    env: { ...process.env, SITE_DIR: DIRS[side], PORT: String(PORTS[side]) },
    stdio: "ignore",
  });
  return p;
}

async function waitHttp(url, tries = 50) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url);
      if (r.ok || r.status === 404) return r;
    } catch {}
    await sleep(150);
  }
  throw new Error(`no response from ${url}`);
}

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.listeners = [];
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
      } else if (msg.method) {
        this.listeners.forEach((fn) => fn(msg));
      }
    });
  }
  static async connect(url) {
    const ws = new WebSocket(url);
    await new Promise((res, rej) => {
      ws.addEventListener("open", res, { once: true });
      ws.addEventListener("error", rej, { once: true });
    });
    return new CDP(ws);
  }
  send(method, params = {}) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
  }
  on(fn) {
    this.listeners.push(fn);
  }
  waitFor(method, timeout = 20000) {
    return new Promise((resolve) => {
      const t = setTimeout(resolve, timeout);
      const fn = (m) => {
        if (m.method === method) {
          clearTimeout(t);
          this.listeners = this.listeners.filter((x) => x !== fn);
          resolve(m);
        }
      };
      this.on(fn);
    });
  }
}

// Make both sides deterministic: load every lazy image, stop motion, wait for fonts + images.
const SETTLE = `(async () => {
  document.querySelectorAll('img[data-src]').forEach(i => { if (/trans\\.gif$/.test(i.getAttribute('src')||'')) i.src = i.dataset.src; });
  document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; const s = i.getAttribute('src'); i.removeAttribute('src'); i.setAttribute('src', s); });
  for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 15)); }
  const st = document.createElement('style');
  st.textContent = '*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}';
  document.head.appendChild(st);
  await document.fonts.ready;
  const imgs = [...document.images];
  for (let t = 0; t < 120 && imgs.some(i => !i.complete); t++) await new Promise(r => setTimeout(r, 250));
  await Promise.all(imgs.map(i => i.decode ? i.decode().catch(() => 0) : 0));
  window.scrollTo(0, 0);
  return { h: document.documentElement.scrollHeight, w: document.documentElement.scrollWidth, imgs: imgs.length,
           broken: imgs.filter(i => i.complete && i.naturalWidth === 0 && !/trans\\.gif/.test(i.src)).map(i => i.src) };
})()`;

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  const servers = SIDES.map(startServer);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "dynex-chrome-"));
  const chrome = spawn(
    CHROME,
    [
      "--headless=new",
      "--remote-debugging-port=9333",
      `--user-data-dir=${profile}`,
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--font-render-hinting=none",
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  const report = {};
  try {
    for (const side of SIDES) await waitHttp(`http://127.0.0.1:${PORTS[side]}/`);
    const version = await (await waitHttp("http://127.0.0.1:9333/json/version")).json();
    const browser = await CDP.connect(version.webSocketDebuggerUrl);
    const { targetId } = await browser.send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await browser.send("Target.attachToTarget", { targetId, flatten: true });
    // flat session: wrap send with sessionId
    const page = {
      send: (m, p = {}) => {
        const id = ++browser.id;
        browser.ws.send(JSON.stringify({ id, method: m, params: p, sessionId }));
        return new Promise((resolve, reject) => browser.pending.set(id, { resolve, reject }));
      },
    };
    let log = [];
    browser.on((m) => {
      if (m.sessionId !== sessionId) return;
      if (m.method === "Runtime.exceptionThrown") log.push(`exception: ${m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text}`);
      if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") log.push(`console: ${m.params.args.map((a) => a.value ?? a.description).join(" ")}`);
      if (m.method === "Network.responseReceived" && m.params.response.status >= 400) log.push(`http ${m.params.response.status}: ${m.params.response.url}`);
      if (m.method === "Network.loadingFailed" && !m.params.canceled) log.push(`failed: ${m.params.errorText}`);
    });
    await page.send("Page.enable");
    await page.send("Runtime.enable");
    await page.send("Network.enable");
    await page.send("Network.setCacheDisabled", { cacheDisabled: false });

    for (const side of SIDES) {
      fs.mkdirSync(path.join(outDir, side), { recursive: true });
      for (const width of WIDTHS) {
        await page.send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
        for (const route of PAGES) {
          log = [];
          const url = `http://127.0.0.1:${PORTS[side]}${route}`;
          const loaded = browser.waitFor("Page.loadEventFired");
          await page.send("Page.navigate", { url });
          await loaded;
          const res = await page.send("Runtime.evaluate", { expression: SETTLE, awaitPromise: true, returnByValue: true });
          await sleep(600);
          const info = res.result.value || {};
          const height = Math.min(info.h || 900, 16000);
          await page.send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
          const shot = await page.send("Page.captureScreenshot", {
            format: "png",
            captureBeyondViewport: true,
            clip: { x: 0, y: 0, width, height, scale: 1 },
          });
          const name = `${route === "/" ? "home" : route.replace(/^\/|\/$/g, "").replace(/\//g, "_")}-${width}.png`;
          fs.writeFileSync(path.join(outDir, side, name), Buffer.from(shot.data, "base64"));
          report[`${side}:${name}`] = { url, height: info.h, scrollWidth: info.w, images: info.imgs, broken: info.broken, log: [...new Set(log)] };
          process.stdout.write(`${side} ${name} h=${info.h} sw=${info.w} errors=${log.length}\n`);
        }
      }
    }
    fs.writeFileSync(path.join(outDir, `report-${SIDES.join("-")}.json`), JSON.stringify(report, null, 2));
    browser.ws.close();
  } finally {
    chrome.kill();
    servers.forEach((s) => s.kill());
    await sleep(500);
    try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
