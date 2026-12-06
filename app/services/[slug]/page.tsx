import { notFound } from "next/navigation";
import { services } from "@/content/dynex";
import { DynexPage, dynexMetadata } from "@/lib/dynex-page";

const slugs = new Set(services.map((item) => item.slug));

export function generateStaticParams() {
  return services.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!slugs.has(slug)) return {};
  return dynexMetadata("services", ["services", slug]);
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!slugs.has(slug)) notFound();
  return <DynexPage kind="services" bare={["services", slug]} />;
}
