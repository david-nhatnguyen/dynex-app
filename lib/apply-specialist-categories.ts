import { viAttr } from "./dynex-lang";

const SECTION = 'id="specialist-industries-homepage"';
const SECTION_AFTER = 'id="products"';

type Card = {
  title: string;
  titleVi: string;
  body: string;
  bodyVi: string;
  image: string;
  href: string;
};

const CARDS: Card[] = [
  {
    title: "Lawn & Garden",
    titleVi: "Sân vườn",
    body: "OEM garden hardware — tools, irrigation parts and outdoor assemblies with consistent finish.",
    bodyVi: "Phụ kiện sân vườn OEM — dụng cụ, linh kiện tưới và cụm outdoor với finish đồng bộ.",
    image: "/images/brand/dynex-product-lawn-garden.jpg",
    href: "/#products",
  },
  {
    title: "Towing",
    titleVi: "Kéo xe (Towing)",
    body: "Forged hitches, ball mounts and receivers built for load ratings and repeat QC.",
    bodyVi: "Hitch rèn, ball mount và receiver đạt tải định mức và QC lặp lại.",
    image: "/images/brand/dynex-product-towing.jpg",
    href: "/#products",
  },
  {
    title: "Cargo Management",
    titleVi: "Chằng buộc hàng hóa",
    body: "Tie-down systems — straps, anchors and bars engineered for secure transit.",
    bodyVi: "Hệ chằng buộc — dây, điểm neo và thanh chống thiết kế cho vận chuyển an toàn.",
    image: "/images/brand/dynex-product-cargo.jpg",
    href: "/#products",
  },
  {
    title: "Plastic Injection Molding",
    titleVi: "Ép nhựa",
    body: "Precision molded housings and technical parts from tooling through volume runs.",
    bodyVi: "Vỏ và chi tiết kỹ thuật ép chính xác — từ khuôn đến chạy sản lượng.",
    image: "/images/brand/dynex-product-injection.jpg",
    href: "/#products",
  },
  {
    title: "Tool Design",
    titleVi: "Thiết kế khuôn & dụng cụ",
    body: "Molds and fixtures designed for cycle time, tolerance and lower unit cost.",
    bodyVi: "Khuôn và đồ gá tối ưu chu kỳ, dung sai và chi phí đơn vị.",
    image: "/images/brand/dynex-product-tool-design.jpg",
    href: "/#products",
  },
];

function encodeText(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function findMatchingDivEnd(html: string, openStart: number) {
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

/** End offset of a card interior (chunk after `<div class="card">`), excluding trailing siblings/closers. */
function cardInteriorEnd(chunk: string) {
  let depth = 1;
  const re = /<\/?div\b[^>]*>/gi;
  for (let match = re.exec(chunk); match; match = re.exec(chunk)) {
    const tag = match[0];
    if (/^<div\b/i.test(tag) && !/\/>$/.test(tag)) depth += 1;
    else if (/^<\/div/i.test(tag)) {
      depth -= 1;
      if (depth === 0) return match.index + tag.length;
    }
  }
  return chunk.length;
}

function swapCardImage(chunk: string, src: string, alt: string) {
  return chunk.replace(/<img\b[^>]*>/i, (tag) => {
    let next = /\bsrc=/i.test(tag) ? tag.replace(/\bsrc=(["'])[^"']*\1/i, `src="${src}"`) : tag.replace(/<img\b/i, `<img src="${src}"`);
    if (/\bdata-src=/i.test(next)) next = next.replace(/\bdata-src=(["'])[^"']*\1/i, `data-src="${src}"`);
    return /\balt=/i.test(next)
      ? next.replace(/\balt=(["'])[^"']*\1/i, `alt="${alt}"`)
      : next.replace(/<img\b/i, `<img alt="${alt}"`);
  });
}

function retarget(openTag: string, href: string) {
  if (/\bhref=/i.test(openTag)) return openTag.replace(/\bhref=(["'])[^"']*\1/i, `href="${href}"`);
  return openTag.replace(/<a\b/i, `<a href="${href}"`);
}

function fillCard(chunk: string, card: Card) {
  const title = encodeText(card.title);
  const body = encodeText(card.body);
  let next = swapCardImage(chunk, card.image, title);
  next = next.replace(/<a\b[^>]*class="u-anchor-overlay"[^>]*>/i, (tag) => {
    const cleaned = tag.replace(/\s*aria-label=(["'])[^"']*\1/gi, "").replace(/>$/, "");
    return `${retarget(cleaned, card.href)} aria-label="${title.replace(/"/g, "&quot;")}">`;
  });
  next = next.replace(/(class="u-anchor-overlay"[^>]*>)[\s\S]*?(<\/a\s*>)/, "$1$2");

  const textAt = next.indexOf('<div class="text">');
  if (textAt < 0) return next;
  const textEnd = findMatchingDivEnd(next, textAt);
  if (textEnd < 0) return next;

  const linkMatch = next.slice(textAt, textEnd).match(/<a\b[^>]*\bu-text-strong\b[^>]*>/i)?.[0];
  const open = retarget((linkMatch ?? `<a class="u-text-strong" href="${card.href}">`).replace(/>\s*$/, ""), card.href);
  const inner = `<div class="title"${viAttr(card.titleVi)}>${title}</div><span class="body-text"><p${viAttr(card.bodyVi)}>${body}</p></span>${open}><span${viAttr("Đọc thêm")}>Read more</span></a>`;
  return `${next.slice(0, textAt)}<div class="text">${inner}</div>${next.slice(textEnd)}`;
}

/** Rewrite specialist-industries cards into five DYNEX product categories. */
export function applySpecialistCategories(html: string) {
  const idAt = html.includes(SECTION) ? html.indexOf(SECTION) : html.indexOf(SECTION_AFTER);
  if (idAt < 0) return html;
  const start = html.lastIndexOf('<div class="section--background-light">', idAt);
  if (start < 0) return html;
  const end = findMatchingDivEnd(html, start);
  if (end < 0) return html;

  let section = html.slice(start, end).replace(SECTION, 'id="products"');
  const parts = section.split('<div class="card">');
  if (parts.length < 2) return html;

  const head = parts[0] ?? "";
  const bodies: string[] = [];
  let suffix = "";
  for (let i = 1; i < parts.length; i += 1) {
    const raw = parts[i] ?? "";
    const bodyEnd = cardInteriorEnd(raw);
    bodies.push(raw.slice(0, bodyEnd));
    if (i === parts.length - 1) suffix = raw.slice(bodyEnd);
  }

  const template = bodies[0] ?? "";
  const filled = CARDS.map((card, index) => fillCard(bodies[index] ?? template, card));
  const rebuilt = `${head}${filled.map((chunk) => `<div class="card">${chunk}`).join("")}${suffix}`;
  return `${html.slice(0, start)}${rebuilt}${html.slice(end)}`;
}
