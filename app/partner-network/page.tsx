import { DynexPage, dynexMetadata } from "@/lib/dynex-page";

export const metadata = dynexMetadata("partner", ["partner-network"]);

export default function PartnerNetworkPage() {
  return <DynexPage kind="partner" bare={["partner-network"]} />;
}
