# DYNEX content pass — requirement

Style is locked: the hubs.com clone (black header, Lineto Circular, existing buttons, existing footer grid, existing responsive CSS). Do not restyle the site to the orange/navy mockup. The mockup is the content and information architecture, not a new visual system.

Source: `hubs-clone/requirements/DYNEX-Website-Homepage-Mockup.pptx` (English, November 2026, www.dynex.vn).

## Brand

- Name: DYNEX. Legal: DYNEX Joint Stock Company.
- Tagline: Dynamic Power · Trusted Connection.
- Name meaning: DYNEX = Dynamis (power) + Nexus (connection): the power of connection between Southeast Asian makers and American brands.
- Motto: Young · Dynamic · Hardworking · Loyal · Transparent.
- Audience: US brands buying from vetted factories in Vietnam and Southeast Asia. One partner from design to the your warehouses.
- Language: English site. Careers and For Suppliers are Vietnamese. Header EN | VI switches the same path under `/vi/`.

## Sample company facts

The mockup left blanks for factory count, years, reply time, phone, and street address. Fill them with one coherent sample set so the site can be used in a sales demo. Keep the values in `web/content/dynex.ts` so the client can replace them in one file.

- Partner factories: 48
- Years of US-market experience: 12
- Product categories: 5
- Single point of contact: 1
- Quote reply: within 24 hours
- Email: sales@dynex.vn
- Phone / WhatsApp: +84 28 7300 1846
- Office: Level 8, 36 Nguyen Hue, Ben Nghe, District 1, Ho Chi Minh City, Vietnam
- Domain: www.dynex.vn

## Information architecture

Header, in this order: About, Services, Products, How We Work, Quality, Contact, EN | VI, Get a Quote.

Footer columns:

- Services: the four services
- Company: About, Careers (Tuyển dụng), For Suppliers (Nhà cung cấp), Contact
- Contact: address, sales@dynex.vn, phone

Primary routes:

| Path | Page |
|---|---|
| `/` and `/vi/` | Homepage, nine sections below |
| `/about/` | Who DYNEX is |
| `/services/` | Four services |
| `/services/sourcing-qa/` | Sourcing & Quality Assurance |
| `/services/logistics/` | Logistic Services |
| `/services/product-design/` | Product Design & Improvement |
| `/services/oem-odm/` | OEM & ODM |
| `/products/` | Five categories |
| `/products/lawn-garden/` | Lawn & Garden |
| `/products/towing/` | Towing |
| `/products/cargo-management/` | Cargo Management |
| `/products/plastic-injection-molding/` | Plastic Injection Molding |
| `/products/tool-design/` | Tool Design |
| `/how-we-work/` | Six steps |
| `/quality/` | Why DYNEX + sample FRI report |
| `/contact/` | Office and sales |
| `/get-a-quote/` | RFQ form |
| `/careers/` | Vietnamese recruiting |
| `/for-suppliers/` | Vietnamese supplier page |
| `/privacy-policy/` `/terms-of-use/` | Short draft policies, not the Protolabs legal text |

Every other mirrored URL still renders. It must not show Protolabs or Hubs copy. Use the path as the heading and point the reader at the four services, five categories, and the quote form.

## Homepage sections, top to bottom

1. Header as above.
2. Hero. Eyebrow: SOURCING · QUALITY · LOGISTICS · DESIGN. H1: Your trusted sourcing & manufacturing partner in Southeast Asia. Lede: From design to your US warehouse – one partner, full transparency. We connect US brands with vetted factories in Vietnam and Southeast Asia. Buttons: Request a Quote, Explore Services. Photo slot stays a factory/QC image already on the clone. Stats: 48+ partner factories, 12 years of US-market experience, 5 product categories, 1 single point of contact.
3. Services. Eyebrow WHAT WE DO. H2: Four services, one accountable partner. Cards 01–04, each with Learn more.
   - Sourcing & Quality Assurance — Factory search, audits and supplier qualification. IPQC and final inspections. NCR/SCAR follow-up and supplier scorecards.
   - Logistic Services — Multi-supplier consolidation, booking, export documents and shipment tracking to your US warehouse.
   - Product Design & Improvement — New designs to your brief, plus value engineering of existing items for better quality and lower cost.
   - OEM & ODM — Build to your drawings and brand (OEM), or choose from DYNEX-developed designs under your label (ODM).
4. How we work. Eyebrow HOW WE WORK. H2: From idea to your US warehouse in six steps. One contact for the whole chain.
   1. Idea / Drawing — You share the product, spec or sample.
   2. Design & Improve — Drawings, prototypes and cost optimization.
   3. Factory Sourcing — Audit, quotation and supplier selection.
   4. Production — OEM/ODM production with order follow-up.
   5. Quality Control — IPQC, final inspection and NCR handling.
   6. Logistics — Consolidation, export and delivery to the US.
5. Products. Eyebrow PRODUCTS. H2: Categories we know inside out. Link: View all products. Cards: Lawn & Garden, Towing, Cargo Management, Plastic Injection Molding, Tool Design, with the mockup descriptions.
6. Why DYNEX. H2: On the ground in Asia. Aligned with US standards.
   - On the ground in Southeast Asia — Our team is at the factory, not behind a screen – direct control over every order.
   - We understand US buyers — Hands-on experience with US requirements, standards and ways of working.
   - One-stop, one contact — Design, sourcing, QC, production and logistics under one contract.
   - Transparent by default — Clear pricing, photo reports and real-time order status.
   - Side panel: TRANSPARENT QUALITY. See exactly what you get before it ships. Every order comes with photo-based inspection reports. NCR and SCAR are tracked until closed, and suppliers are rated on a scorecard. Button: Download Sample QC Report (PDF).
7. Motto band. OUR MOTTO. Young · Dynamic · Hardworking · Loyal · Transparent. Plus the Dynamis + Nexus line.
8. Quote. GET A QUOTE. Have a product idea or drawing? Send it to us. Our team will review your request and reply within 24 hours. Show email, phone, office. Form fields: Full name, Company, Work email, Product category (five categories), Estimated quantity, Target price (USD), Upload drawing or spec (PDF, STEP, DWG), Project details, Send Request.
9. Footer as above. Copyright © 2026 DYNEX Joint Stock Company · www.dynex.vn.

## Detail pages

Each service and product page reuses the same type scale and cards. Add practical dummy data a buyer can act on:

- What we do, what the buyer sends, what DYNEX returns, typical timing, and a quote CTA.
- Product pages: materials, typical MOQ, finish options, and two sample SKUs with a target use. Lawn & Garden MOQ 500 (steel, aluminum, PP). Towing MOQ 200 (steel, powder coat). Cargo Management MOQ 1000 (polyester webbing, zinc hooks). Plastic Injection Molding MOQ 1000 (PP, ABS, PA6, PC). Tool Design quoted per cavity (P20, H13).

Careers (Vietnamese): three open roles — QC inspector in Ho Chi Minh City, sourcing engineer, logistics coordinator. Apply via sales@dynex.vn.

For Suppliers (Vietnamese): categories DYNEX buys, required ISO 9001, what to send (company profile, equipment list, export license), and the same email.

Quality PDF: a sample Final Random Inspection for a fictional US buyer “Northline Outdoor”, order DYN-24018, lawn cart axle brackets, result pass with two minor notes. Do not use a real customer name.

## RFQ

`POST /api/rfq` accepts the form, stores name, company, email, category, quantity, target price, project details, and the drawing’s filename and size. Do not store the file bytes. Redirect back to `/get-a-quote/?sent=1`.

## Engineering constraints

- Plug-in only. Do not edit `site/**` HTML. Transform at render time in the Next app.
- Reuse `PageFrame` and the homepage CSS, fonts, header shell, and footer shell. No new React component library.
- One content module is the source of truth for copy, nav order, and sample figures.
- Unknown files that exist on disk render a DYNEX related page. Paths with no file and no primary route 404.
- SEO title and description come from the content module, not from the mirrored Protolabs `<title>`.
- Do not open a browser for this pass.

## Done when

- Homepage and every primary route show DYNEX copy in the locked layout.
- A mirrored deep URL no longer shows Protolabs or Hubs in the title.
- Nav and footer use the order above.
- Quote form posts and confirms.
- Sample QC PDF downloads.
- `resolve` unit test locks service order, product order, and nav order.
