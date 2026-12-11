import { GebrauchtteilLanding } from "@/components/GebrauchtteilLanding";
import { getriebe, motoren } from "@/content/gebrauchtteile";
import { gebrauchtteilMetadata } from "@/content/seo";

export const metadata = gebrauchtteilMetadata(getriebe);

export default function GetriebeSeite() {
  return <GebrauchtteilLanding seite={getriebe} verwandteSeite={motoren} />;
}
