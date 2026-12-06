function matchingDivEnd(html: string, openStart: number) {
  const openTagEnd = html.indexOf(">", openStart);
  if (openTagEnd < 0) return -1;
  let depth = 1;
  const re = /<\/?div\b[^>]*>/gi;
  re.lastIndex = openTagEnd + 1;
  for (let match = re.exec(html); match; match = re.exec(html)) {
    const tag = match[0];
    if (/^<div\b/i.test(tag) && !/\/>$/.test(tag)) depth += 1;
    else if (/^<\/div/i.test(tag)) {
      depth -= 1;
      if (depth === 0) return match.index + tag.length;
    }
  }
  return -1;
}

function stripDivClass(html: string, className: string) {
  const re = new RegExp(`<div\\b[^>]*\\bclass=(["'])[^"']*\\b${className}\\b[^"']*\\1[^>]*>`, "gi");
  let out = "";
  let cursor = 0;
  for (const match of html.matchAll(re)) {
    const start = match.index ?? 0;
    if (start < cursor) continue;
    const end = matchingDivEnd(html, start);
    if (end < 0) continue;
    out += html.slice(cursor, start);
    cursor = end;
  }
  return out + html.slice(cursor);
}

/** Trustpilot script is already dropped, so the fallback word sits blue on the photo. */
export function stripTrustpilot(html: string) {
  return stripDivClass(stripDivClass(html, "trustpilot-container"), "trustpilot-widget");
}

/** Drop the visible label painted on top of a card photo. The link stays. */
export function clearImageOverlayText(html: string) {
  return html.replace(
    /<a\b([^>]*\bclass=(["'])[^"']*\bu-anchor-overlay\b[^"']*\2[^>]*)>([\s\S]*?)<\/a\s*>/gi,
    (_full, attrs: string, _quote: string, inner: string) => {
      const text = inner
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      const labeled = text && !/\baria-label=/i.test(attrs) ? `${attrs} aria-label="${text.replace(/"/g, "&quot;")}"` : attrs;
      return `<a${labeled}></a>`;
    },
  );
}
