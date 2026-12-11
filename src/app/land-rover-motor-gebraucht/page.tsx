import { GebrauchtteilLanding } from "@/components/GebrauchtteilLanding";
import { getriebe, motoren } from "@/content/gebrauchtteile";
import { gebrauchtteilMetadata } from "@/content/seo";

export const metadata = gebrauchtteilMetadata(motoren);

export default function MotorenSeite() {
  return <GebrauchtteilLanding seite={motoren} verwandteSeite={getriebe} />;
}
