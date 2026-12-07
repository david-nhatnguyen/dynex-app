import { viAttr } from "./dynex-lang";

const SECTION = 'id="case-studies-gallery"';
const SLIDE = 'class="content-cards-gallery__slide"';

type Category = {
  title: string;
  titleVi: string;
  body: string;
  bodyVi: string;
  image: string;
};

const CATEGORIES: Category[] = [
  {
    title: "Lawn & Garden",
    titleVi: "Sân vườn",
    body: "Garden tools, watering accessories, carts and planters.",
    bodyVi: "Dụng cụ làm vườn, phụ kiện tưới, xe đẩy và chậu cây.",
    image: "/images/brand/dynex-product-lawn-garden.jpg",
  },
  {
    title: "Towing",
    titleVi: "Kéo xe (Towing)",
    body: "Hitches, ball mounts, hitch pins and receivers.",
    bodyVi: "Móc kéo, ball mount, chốt hitch và receiver.",
    image: "/images/brand/dynex-product-towing.jpg",
  },
  {
    title: "Cargo Management",
    titleVi: "Chằng buộc hàng hóa",
    body: "Ratchet straps, cargo nets, bars and anchors.",
    bodyVi: "Dây ratchet, lưới chằng hàng, thanh chống và điểm neo.",
    image: "/images/brand/dynex-product-cargo.jpg",
  },
  {
    title: "Plastic Injection Molding",
    titleVi: "Ép nhựa",
    body: "Molded parts, housings and technical components.",
    bodyVi: "Chi tiết ép, vỏ và linh kiện kỹ thuật bằng nhựa.",
    image: "/images/brand/dynex-product-injection.jpg",
  },
  {
    title: "Tool Design",
    titleVi: "Thiết kế khuôn & dụng cụ",
    body: "Mold and fixture design, built to cut cost.",
    bodyVi: "Thiết kế khuôn và đồ gá, tối ưu để giảm chi phí.",
    image: "/images/brand/dynex-product-tool-design.jpg",
  },
  {
    title: "Outdoor Hardware Programs",
    titleVi: "Chương trình phụ kiện ngoài trời",
    body: "Extra outdoor lines when a buyer needs a sixth category.",
    bodyVi: "Thêm dòng hàng ngoài trời khi khách cần nhóm thứ sáu.",
    image: "/images/brand/dynex-product-outdoor.jpg",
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

function fillSlide(part: string, category: Category) {
  let next = part.replace(/<img\b[^>]*>/i, (tag) => {
    let nextTag = /\bdata-src=/i.test(tag)
      ? tag.replace(/\bdata-src=(["'])[^"']*\1/i, `data-src="${category.image}"`)
      : tag;
    nextTag = /\bsrc=/i.test(nextTag)
      ? nextTag.replace(/\bsrc=(["'])[^"']*\1/i, `src="${category.image}"`)
      : nextTag;
    const alt = encodeText(category.title);
    return /\balt=/i.test(nextTag)
      ? nextTag.replace(/\balt=(["'])[^"']*\1/i, `alt="${alt}"`)
      : nextTag.replace(/<img\b/i, `<img alt="${alt}"`);
  });

  next = next.replace(
    /(<div\b[^>]*class="title"[^>]*>\s*<span)([^>]*)(>)([^<]*)(<\/span>)/i,
    `$1${viAttr(category.titleVi)}$3${encodeText(category.title)}$5`,
  );

  const contentAt = next.search(/<div\b[^>]*class="content"/i);
  if (contentAt >= 0) {
    const contentEnd = findMatchingDivEnd(next, contentAt);
    if (contentEnd > contentAt) {
      const openEnd = next.indexOf(">", contentAt) + 1;
      next = `${next.slice(0, openEnd)}<p${viAttr(category.bodyVi)}>${encodeText(category.body)}</p></div>${next.slice(contentEnd)}`;
    }
  }
  return next;
}

/** Rewrite case-studies gallery slides into the six DYNEX product categories. */
export function applyCategoryGallery(html: string) {
  if (!html.includes(SECTION)) return html;
  let next = html.replace(SECTION, 'id="products"');
  const productsAt = next.indexOf('id="products"');
  if (productsAt < 0) return html;

  const galleryClassAt = next.indexOf("content-cards-gallery", productsAt);
  if (galleryClassAt < 0) return next;
  const galleryStart = next.lastIndexOf("<div", galleryClassAt);
  if (galleryStart < productsAt) return next;
  const galleryEnd = findMatchingDivEnd(next, galleryStart);
  if (galleryEnd < 0) return next;

  const gallery = next.slice(galleryStart, galleryEnd);
  const parts = gallery.split(SLIDE);
  if (parts.length < 2) return next;

  const filled = CATEGORIES.map((category, index) => {
    const source = parts[Math.min(index + 1, parts.length - 1)];
    return SLIDE + fillSlide(source, category);
  });
  const rebuilt = `${parts[0]}${filled.join("")}`;
  return `${next.slice(0, galleryStart)}${rebuilt}${next.slice(galleryEnd)}`;
}
