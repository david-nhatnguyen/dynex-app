const MARKER = 'class="content-cards-gallery__slide"';

type Plant = {
  match: string;
  title: string;
  image: string;
  rows: [string, string][];
};

const PLANTS: Plant[] = [
  {
    match: "3D printing factory in Netherlands",
    title: "CNC shop in Binh Duong, Vietnam",
    image: "/images/brand/dynex-plant-binh-duong.jpg",
    rows: [
      ["Established", "2016"],
      ["Focus", "Milled and turned metal parts"],
      ["Audit", "On-site, with photo reports"],
    ],
  },
  {
    match: "3D printing facility in Texas, US",
    title: "Injection molding plant in Dong Nai",
    image: "/images/brand/dynex-plant-dong-nai.jpg",
    rows: [
      ["Established", "2012"],
      ["Focus", "Plastic housings and fittings"],
      ["Audit", "In-production and pre-shipment"],
    ],
  },
  {
    match: "3D printing factory in United Kingdom",
    title: "Sheet metal shop in Ho Chi Minh City",
    image: "/images/brand/dynex-plant-hcmc-metal.jpg",
    rows: [
      ["Established", "2011"],
      ["Focus", "Laser-cut brackets and enclosures"],
      ["Audit", "First-article and batch photos"],
    ],
  },
  {
    match: "CNC machining factory in India",
    title: "Tooling workshop in Thu Dau Mot",
    image: "/images/brand/dynex-plant-thu-dau-mot.jpg",
    rows: [
      ["Established", "2009"],
      ["Focus", "Molds and fixtures"],
      ["Audit", "Tool tryout with DYNEX"],
    ],
  },
  {
    match: "Sheet metal facility in Shenzhen, China",
    title: "Hardware assembly in Long An",
    image: "/images/brand/dynex-plant-long-an.jpg",
    rows: [
      ["Established", "2015"],
      ["Focus", "Lawn, garden, and cargo hardware"],
      ["Audit", "Packed-goods inspection"],
    ],
  },
  {
    match: "CNC machining factory in China",
    title: "Export warehouse in Cat Lai",
    image: "/images/brand/dynex-plant-cat-lai.jpg",
    rows: [
      ["Established", "2018"],
      ["Focus", "Consolidation for export"],
      ["Audit", "Carton count and photo check"],
    ],
  },
];

function fillPlant(part: string, plant: Plant) {
  let next = part.replace(/<img\b[^>]*>/i, (tag) => {
    let nextTag = /\bdata-src=/i.test(tag)
      ? tag.replace(/\bdata-src=(["'])[^"']*\1/i, `data-src="${plant.image}"`)
      : tag;
    nextTag = /\bsrc=/i.test(nextTag)
      ? nextTag.replace(/\bsrc=(["'])[^"']*\1/i, `src="${plant.image}"`)
      : nextTag;
    return /\balt=/i.test(nextTag)
      ? nextTag.replace(/\balt=(["'])[^"']*\1/i, `alt="${plant.title}"`)
      : nextTag.replace(/<img\b/i, `<img alt="${plant.title}"`);
  });
  next = next.replaceAll(plant.match, plant.title);
  const rows = plant.rows.map(([key, value]) => `<tr><td>${key}</td><td>${value}</td></tr>`).join("");
  return next.replace(/<tbody>[\s\S]*?<\/tbody>/i, `<tbody>${rows}</tbody>`);
}

export function applyPlantGallery(html: string) {
  if (!html.includes(MARKER)) return html;
  const parts = html.split(MARKER);
  return parts
    .map((part, index) => {
      if (index === 0) return part;
      const plant = PLANTS.find((item) => part.includes(item.match));
      return plant ? MARKER + fillPlant(part, plant) : MARKER + part;
    })
    .join("");
}
