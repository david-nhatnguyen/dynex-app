import { DynexPage, dynexMetadata } from "@/lib/dynex-page";

export const metadata = dynexMetadata("home", []);

export default function HomePage() {
  return <DynexPage kind="home" bare={[]} />;
}
