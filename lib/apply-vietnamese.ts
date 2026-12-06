import { viOf } from "@/content/dynex-vi";

function decode(value: string) {
  return value
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function esc(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function keep(key: string) {
  if (key.length <= 4 && key === key.toUpperCase() && !/\s/.test(key)) return true;
  if (/^[^\s@]+@[^\s@]+$/.test(key)) return true;
  if (/^https?:/i.test(key)) return true;
  if (/^[\d\s+()./%–-]+$/.test(key)) return true;
  if (/fill:|^\.[a-z]|#(?:[0-9a-fA-F]{3}){1,2}/.test(key)) return true;
  if (key.includes("|")) return true;
  return false;
}

function norm(raw: string) {
  return decode(raw).replace(/\s+/g, " ").trim();
}

function maskBlocks(html: string) {
  const slots: string[] = [];
  const next = html.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>/gi, (block) => {
    const token = `\u0000${slots.length}\u0000`;
    slots.push(block);
    return token;
  });
  return { next, slots };
}

function unmask(html: string, slots: string[]) {
  return html.replace(/\u0000(\d+)\u0000/g, (_, index: string) => slots[Number(index)] ?? "");
}

function stampLeaves(html: string) {
  return html.replace(/<([a-zA-Z][\w:-]*)(\s[^<>]*?)?>([^<]*[A-Za-zÀ-ỹ][^<]*)<\/\1>/g, (full, tag: string, attrs: string = "", raw: string) => {
    if (/^(script|style)$/i.test(tag)) return full;
    if (/\bdata-vi=/.test(attrs)) return full;
    const key = norm(raw);
    if (!key || keep(key)) return full;
    const vi = viOf(key);
    if (!vi) return full;
    return `<${tag}${attrs} data-vi="${esc(vi)}">${raw}</${tag}>`;
  });
}

function stampLoose(html: string) {
  return html.replace(/>([^<]*[A-Za-z][^<]*)</g, (full, raw: string, offset: number, whole: string) => {
    const open = whole.slice(0, offset + 1).match(/<([a-zA-Z][\w:-]*)([^>]*)>$/);
    if (open && (/\bdata-vi=/.test(open[2]) || /^(script|style)$/i.test(open[1]))) return full;
    const key = norm(raw);
    if (!key || keep(key)) return full;
    const vi = viOf(key);
    if (!vi) return full;
    const lead = raw.match(/^\s*/)?.[0] ?? "";
    const trail = raw.match(/\s*$/)?.[0] ?? "";
    return `>${lead}<span data-vi="${esc(vi)}">${raw.trim()}</span>${trail}<`;
  });
}

/** Stamp data-vi on visible English so the existing lang script can switch every page. */
export function applyVietnamese(html: string) {
  const masked = maskBlocks(html);
  const next = stampLoose(stampLeaves(masked.next));
  return unmask(next, masked.slots);
}
