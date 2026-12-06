/**
 * Promote hubs lazy assets so images show without relying on critical.js
 * (next/script afterInteractive often misses DOMContentLoaded).
 * Structure unchanged — only src / background-image attributes.
 */
export function hydrateLazyAssets(html: string) {
  let next = html;

  // <img ... src="/images/trans.gif" data-src="/cdn/..."> → use real src
  next = next.replace(/<img\b([^>]*)>/gi, (tag) => {
    const dataSrc = tag.match(/\bdata-src\s*=\s*["']([^"']+)["']/i)?.[1];
    if (!dataSrc) return tag;
    if (/\bsrc\s*=\s*["'][^"']*trans\.gif["']/i.test(tag)) {
      return tag.replace(/\bsrc\s*=\s*["'][^"']*["']/i, `src="${dataSrc}"`);
    }
    if (!/\bsrc\s*=/i.test(tag)) {
      return tag.replace(/<img\b/i, `<img src="${dataSrc}"`);
    }
    return tag;
  });

  // background-image lazy nodes: class contains lazy-load + data-src
  next = next.replace(/<([a-z0-9]+)\b([^>]*\bdata-src\s*=\s*["']([^"']+)["'][^>]*)>/gi, (full, tagName, attrs, dataSrc) => {
    if (String(tagName).toLowerCase() === "img") return full;
    if (!/\blazy-load\b/i.test(attrs) && !/\bbackground-image\b/i.test(attrs)) return full;
    if (/style\s*=\s*["'][^"']*background-image\s*:/i.test(attrs)) return full;
    const url = `url('${dataSrc}')`;
    if (/\bstyle\s*=\s*["']/i.test(attrs)) {
      const patched = attrs.replace(/\bstyle\s*=\s*["']/i, `style="background-image:${url};`);
      return `<${tagName}${patched}>`;
    }
    return `<${tagName} style="background-image:${url};background-size:cover;background-position:center"${attrs}>`;
  });

  return next;
}
