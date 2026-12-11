import type { MetadataRoute } from "next";
import { getriebe, motoren } from "@/content/gebrauchtteile";
import { oeffentlicheUrl } from "@/content/seo";
import { noindex } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (noindex) return [];

  return ["/", motoren.pfad, getriebe.pfad].map((pfad) => ({
    url: oeffentlicheUrl(pfad),
  }));
}
