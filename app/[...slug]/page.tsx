import { notFound } from "next/navigation";

/** Catch leftover Hubs paths — core pages have dedicated routes. */
export default function RejectLegacySlug() {
  notFound();
}
