import path from "node:path";
import type { PageKind } from "@/content/resolve-page";

type CustomerKind = Exclude<PageKind, "partner">;

const FILE_BY_KIND: Record<CustomerKind, string> = {
  home: "index.html",
  about: "about.html",
  services: "services.html",
  contact: "contact.html",
  thankyou: "thank-you.html",
};

export function customerPageFile(kind: CustomerKind) {
  return path.join(process.cwd(), "site", "dynex", FILE_BY_KIND[kind]);
}

export function isCustomerKind(kind: PageKind): kind is CustomerKind {
  return kind in FILE_BY_KIND;
}
