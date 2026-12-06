import { DynexPage, dynexMetadata } from "@/lib/dynex-page";

export const metadata = dynexMetadata("thankyou", ["thank-you"]);

export default function ThankYouPage() {
  return <DynexPage kind="thankyou" bare={["thank-you"]} />;
}
