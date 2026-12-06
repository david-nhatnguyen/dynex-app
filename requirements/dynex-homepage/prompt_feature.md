# DYNEX homepage — adapt to the November 2026 mockup

Source: `hubs-clone/requirements/DYNEX-Website-Homepage-Mockup.pptx` (English board, 10 slides).

## What this change is

The homepage and the primary DYNEX routes already have copy in `web/content/dynex.ts` and a renderer in `web/lib/dynex-document.ts`. They are not what the site serves today: `/` still injects the hubs.com mirror. This change plugs that renderer into `/` and the primary routes, and restyles the existing renderer to the mockup. Mirrored hubs URLs that are not primary DYNEX routes stay the clone.

## Visual contract (sampled from the deck)

- Cream page and header: `#f6f5f1`
- Navy: `#0e1b2c` (hero, Why DYNEX, footer, Send Request)
- Orange: `#f26b1d` (Get a Quote, eyebrows, stat numbers, motto band, odd service borders, QC download)
- Blue: `#2f80c8` (Learn more, even service borders, logo stroke)
- Photo placeholder fill: `#e4e1d8`

Header: wordmark, About, Services, Products, How We Work, Quality, Contact, EN | VI, orange Get a Quote. On a phone the links wrap. They stay visible.

Homepage order stays: hero, four services, six steps, five products, four reasons plus QC download, motto, RFQ form, footer.

Hero is two columns. Left: eyebrow, headline, two buttons (orange Request a Quote, ghost Explore Services). Right: dashed photo slot, caption “DYNEX QC inspector checking products at a partner factory”. Four stats sit under that row.

Service cards 01–04 alternate an orange and a blue top rule. Step cards use a navy circle. Product cards have a photo slot above the name. Why DYNEX is navy with orange checks and a QC card. Motto is an orange band with navy type. The RFQ form sits in a white card on the right.

## Out of scope

- Do not rewrite `site/**` HTML.
- Do not replace mirrored city, material, or blog pages with the DYNEX shell.
- Do not invent a new component library. Extend `dynex-document.ts`.
- Company facts stay in `company` inside `dynex.ts`.
- Quote files stay unstored. `/api/rfq` keeps logging filename and size only.
