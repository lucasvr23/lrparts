import type { Metadata } from "next";
import type { GebrauchtteilSeite } from "./gebrauchtteile";
import { basePath, site } from "./site";

const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "https://lucasvr23.github.io";
const sitePath = process.env.NEXT_PUBLIC_SITE_ORIGIN ? basePath : basePath || "/lrparts";

export const oeffentlicheUrl = (pfad: string) => new URL(`${sitePath}${pfad}`, origin).href;

export function gebrauchtteilMetadata(seite: GebrauchtteilSeite): Metadata {
  const title = `${seite.titel} | ${site.name}`;
  const url = oeffentlicheUrl(seite.pfad);

  return {
    title,
    description: seite.beschreibung,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: seite.beschreibung,
      url,
      siteName: site.name,
      locale: "de_DE",
      type: "website",
      images: [{
        url: oeffentlicheUrl(`/images/${seite.bild.datei}`),
        width: 1024,
        height: 768,
        alt: seite.bild.alt,
      }],
    },
  };
}
