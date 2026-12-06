import { DynexPage, dynexMetadata } from "@/lib/dynex-page";

export const metadata = dynexMetadata("about", ["about"]);

export default function AboutPage() {
  return <DynexPage kind="about" bare={["about"]} />;
}
