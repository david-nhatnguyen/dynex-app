# DYNEX copy fill — text only

Source: `hubs-clone/requirements/DYNEX-Website-Homepage-Mockup.pptx` (English board, November 2026, www.dynex.vn). The deck describes the homepage story. It is not a new visual system.

## Locked

- Keep the current hubs.com mirror layout, CSS, fonts, breakpoints, components, image `src` / `data-src` / `alt`, and every `href`.
- Do not add a new React component and do not inject the cream/navy/orange frame.
- Change visible text only. Invent dummy copy where the deck left a blank.

## Dummy facts

- DYNEX Joint Stock Company. Tagline: Dynamic Power · Trusted Connection.
- Motto: Young · Dynamic · Hardworking · Loyal · Transparent.
- DYNEX = Dynamis (power) + Nexus (connection).
- 48+ partner factories, 12 years, 5 categories, 1 contact.
- sales@dynex.vn · +84 28 7300 1846 · Level 8, 36 Nguyen Hue, District 1, Ho Chi Minh City.
- Quote reply within 24 hours.

## Where the homepage text goes

Same DOM order. New words, same elements.

1. Header labels: About, Services, Products, How We Work, Quality, Contact, EN, VI, Get a Quote.
2. Hero h1: Your trusted sourcing & manufacturing partner in Southeast Asia. Bullets become the eyebrow, the lede, and the four stats. Buttons: Request a Quote, Explore Services.
3. Capability cards, in place: Sourcing & Quality Assurance, Logistic Services, Product Design & Improvement, OEM & ODM.
4. Six ordering cards: Idea / Drawing, Design & Improve, Factory Sourcing, Production, Quality Control, Logistics.
5. Industry cards: Lawn & Garden, Towing, Cargo Management, Plastic Injection Molding, Tool Design, then one invented extra, Outdoor hardware.
6. Quality block: On the ground in Asia. Aligned with US standards. Four reasons and a sample QC report line.
7. Motto band uses the existing dark closer: Young · Dynamic · Hardworking · Loyal · Transparent, plus the name meaning.
8. Quote closer: Have a product idea or drawing? Send it to us. Reply within 24 hours.
9. Footer link labels follow Services, Company (including Careers and For Suppliers), Contact. Copyright line names DYNEX Joint Stock Company.

Any other visible sentence that still names Protolabs or Hubs is replaced with a short DYNEX sentence. Attributes stay untouched.

## Done when

- `applyDynexCopy` rewrites text nodes and leaves `href`, `src`, `class`, and `data-src` alone.
- The four service names stay in that order.
- Homepage title and description describe DYNEX, not Protolabs.
- No new stylesheet and no new component.
