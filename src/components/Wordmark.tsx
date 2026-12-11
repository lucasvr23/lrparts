import Image from "next/image";
import { bild, site } from "@/content/site";

export function Wordmark({ gross = false }: { gross?: boolean }) {
  return (
    <Image
      src={bild("lr-parts-westerwald-woordmerk.webp")}
      alt={site.name}
      width={592}
      height={192}
      loading={gross ? "lazy" : "eager"}
      className={gross ? "h-auto w-44 brightness-[1.7]" : "h-auto w-36 sm:w-40"}
    />
  );
}
