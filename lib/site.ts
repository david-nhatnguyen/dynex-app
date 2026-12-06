const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const siteUrl = configured || "http://localhost:3456";

export const siteName = "DYNEX";

export const pageTitle = "DYNEX | Your trusted sourcing partner in Southeast Asia";

export const pageDescription =
  "DYNEX connects US brands with vetted factories in Vietnam and Southeast Asia. Sourcing, quality, logistics, and design — one partner from the drawing to your US warehouse.";

export const socialImage = "/images/social-snippet-image.jpg";

export const organization = {
  name: "DYNEX",
  legalName: "DYNEX Joint Stock Company",
  email: "sales@dynex.vn",
  telephone: "+84 28 7300 1846",
  logo: "/images/main-logo/png/pl_logo_forSchema.png",
  sameAs: ["https://www.dynex.vn"],
  address: {
    streetAddress: "Level 8, 36 Nguyen Hue",
    addressLocality: "Ho Chi Minh City",
    postalCode: "700000",
    addressCountry: "VN",
  },
};
