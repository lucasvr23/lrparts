import Image from "next/image";
import { bild, site } from "@/content/site";

export function Wordmark({ gross = false }: { gross?: boolean }) {
  const groesse = gross ? 112 : 68;

  return (
    <Image
      src={bild("lr-parts-westerwald-logo-transparant.webp")}
      alt={site.name}
      width={groesse}
      height={groesse}
      loading={gross ? "lazy" : "eager"}
      className={gross ? "drop-shadow-[0_0_1px_var(--color-gold-300)]" : undefined}
    />
  );
}
