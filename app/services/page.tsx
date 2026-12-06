import { DynexPage, dynexMetadata } from "@/lib/dynex-page";

export const metadata = dynexMetadata("services", ["services"]);

export default function ServicesPage() {
  return <DynexPage kind="services" bare={["services"]} />;
}
