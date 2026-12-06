import type { Metadata } from "next";
import { notFound } from "next/navigation";
import fs from "node:fs";
import { PageFrame } from "@/components/PageFrame";
import { hrefFor, type PageKind } from "@/content/resolve-page";
import { loadDocument, pageFile } from "@/lib/markup";

function docFor(bare: string[]) {
  const file = pageFile(bare);
  if (!fs.existsSync(file)) return null;
  return loadDocument(file);
}

export function dynexMetadata(kind: PageKind, bare: string[]): Metadata {
  const doc = docFor(bare);
  const pathname = hrefFor(bare, "en");
  const title = doc?.title || `DYNEX | ${kind}`;
  const description = doc?.description || "";
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: pathname,
      languages: { en: pathname, "x-default": pathname },
    },
    openGraph: {
      url: pathname,
      title,
      description,
    },
  };
}

/** Core pages = original Hubs shell + color overlay only. */
export function DynexPage({ kind: _kind, bare }: { kind: PageKind; bare: string[] }) {
  const doc = docFor(bare);
  if (!doc) notFound();
  return <PageFrame doc={doc} />;
}
