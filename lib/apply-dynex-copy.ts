import { copy, dummySentence } from "../content/dynex-copy";

function decode(value: string) {
  return value
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function encode(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function brandSwap(value: string) {
  if (!/protolabs|hubs/i.test(value)) return null;
  return value
    .replace(/Protolabs Network \(formerly Hubs\)/g, "DYNEX")
    .replace(/Protolabs Network/g, "DYNEX")
    .replace(/Protolabs/g, "DYNEX")
    .replace(/3D Hubs/g, "DYNEX")
    .replace(/Hubs/g, "DYNEX");
}

export function dynexText(source: string) {
  const key = source.replace(/\s+/g, " ").trim();
  if (!key) return null;
  const mapped = copy.get(key);
  if (mapped) return mapped;
  if (key.length >= 80 && /protolabs|hubs|manufactur|prototype|machining|injection|sheet metal/i.test(key)) {
    return dummySentence(key);
  }
  return brandSwap(key);
}

export function applyDynexCopy(html: string) {
  return html.replace(/>([^<]*)</g, (full, raw: string) => {
    const next = dynexText(decode(raw));
    if (next == null) return full;
    const lead = raw.match(/^\s*/)?.[0] ?? "";
    const trail = raw.match(/\s*$/)?.[0] ?? "";
    return `>${lead}${encode(next)}${trail}<`;
  });
}
