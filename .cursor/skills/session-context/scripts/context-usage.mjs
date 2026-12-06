#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const scriptDir = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(scriptDir, '../../../..');
const registryPath = path.join(root, '.cursor/context/sources.json');

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function measure(rel) {
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) {
    return { rel, exists: false, lines: 0, bytes: 0 };
  }
  const text = fs.readFileSync(abs, 'utf8');
  const lines = text.length === 0 ? 0 : text.split('\n').length;
  return { rel, exists: true, lines, bytes: Buffer.byteLength(text) };
}

function pct(used, cap) {
  if (!cap) return 0;
  return Math.round((used / cap) * 100);
}

function row(label, file, lines, bytes, lineCap, byteCap) {
  const use = Math.max(pct(lines, lineCap), pct(bytes, byteCap));
  const flag = use > 100 ? 'OVER' : 'ok';
  return { label, file, lines, bytes, use, flag };
}

const arg = process.argv.slice(2).find((item) => !item.startsWith('-')) || '';
const registry = readJson(registryPath);
const { contextLines, contextBytes, skillLines } = registry.budget;
const skillBytes = skillLines * 120;

const sources = registry.sources.filter((source) => !arg || source.id === arg);
if (arg && sources.length === 0) {
  const known = registry.sources.map((source) => source.id).join(', ');
  console.error(`Unknown source "${arg}". Known: ${known}`);
  process.exit(1);
}

const rows = [];
for (const source of sources) {
  const context = measure(source.context);
  const skill = measure(source.skill);
  rows.push(
    row(source.id, source.context, context.lines, context.bytes, contextLines, contextBytes),
  );
  rows.push(
    row(`${source.id} skill`, source.skill, skill.lines, skill.bytes, skillLines, skillBytes),
  );
}

if (!arg) {
  const map = measure('docs/ui-ux-skills-context.md');
  const compact = measure('.cursor/session/compact-latest.md');
  rows.push(row('map', map.rel, map.lines, map.bytes, contextLines, contextBytes));
  rows.push(row('compact', compact.rel, compact.lines, compact.bytes, contextLines, contextBytes));
}

const header = ['source', 'file', 'lines', 'bytes', 'use', 'status'];
const body = rows.map((item) => [
  item.label,
  item.file,
  String(item.lines),
  String(item.bytes),
  `${item.use}%`,
  item.flag,
]);
const widths = header.map((name, index) =>
  Math.max(name.length, ...body.map((line) => line[index].length)),
);
const fmt = (cols) => cols.map((col, index) => col.padEnd(widths[index])).join('  ');
console.log(`root: ${root}`);
console.log(
  `budget: CONTEXT.md ${contextLines} lines / ${contextBytes} bytes · SKILL.md ${skillLines} lines`,
);
console.log(fmt(header));
console.log(fmt(widths.map((width) => '-'.repeat(width))));
for (const line of body) console.log(fmt(line));

const missing = rows.filter((item) => item.lines === 0 && item.bytes === 0);
const over = rows.filter((item) => item.flag === 'OVER');
console.log(`missing: ${missing.length ? missing.map((item) => item.file).join(', ') : 'none'}`);
console.log(`over budget: ${over.length ? over.map((item) => item.file).join(', ') : 'none'}`);
