import { DynexPage, dynexMetadata } from "@/lib/dynex-page";

export const metadata = dynexMetadata("contact", ["contact"]);

export default function ContactPage() {
  return <DynexPage kind="contact" bare={["contact"]} />;
}
