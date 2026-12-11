import Image from "next/image";
import Link from "next/link";
import { angebotUrl, type GebrauchtteilSeite } from "@/content/gebrauchtteile";
import { basePath, bild, site } from "@/content/site";
import { Header } from "./Header";
import { WhatsAppLink } from "./WhatsAppLink";
import { Wordmark } from "./Wordmark";

const seitenbreite = "mx-auto max-w-6xl px-5 sm:px-8";
const titelStil = "text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl";
const linkStil =
  "font-semibold text-pine-700 underline decoration-pine-400/60 underline-offset-4 hover:text-pine-900";

export function GebrauchtteilLanding({
  seite,
  verwandteSeite,
}: {
  seite: GebrauchtteilSeite;
  verwandteSeite: GebrauchtteilSeite;
}) {
  const werkstattAnfrage = `${site.emailHref}?subject=${encodeURIComponent(seite.werkstatt.anfrage)}`;

  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="bg-grid bg-forest-950 text-white" aria-labelledby="seitentitel">
          <div className={seitenbreite}>
            <nav aria-label="Brotkrumennavigation" className="flex flex-wrap items-center gap-x-3 gap-y-1 py-5 text-sm text-mist-300">
              <Link href="/" className="underline decoration-white/35 underline-offset-4 hover:text-white">
                Startseite
              </Link>
              <span aria-hidden="true">/</span>
              <a href={`${basePath}/#teileverkauf`} className="underline decoration-white/35 underline-offset-4 hover:text-white">
                Teileverkauf
              </a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{seite.navigation}</span>
            </nav>

            <div className="grid items-center gap-8 pb-9 pt-3 sm:pb-12 lg:grid-cols-[1.02fr_1fr] lg:gap-14 lg:pb-16 lg:pt-5">
              <div>
                <p className="mb-3 text-sm font-semibold text-gold-300">Horhausen im Westerwald</p>
                <h1 id="seitentitel" className="max-w-[13ch] text-balance text-[clamp(2.35rem,5vw,4.2rem)] font-extrabold leading-[1.04] tracking-tight">
                  {seite.ueberschrift}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-mist-200 sm:text-lg">
                  {seite.einleitung}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <AnzeigenLink text={seite.anzeigenLink} />
                  <a
                    href="#werkstattpartner"
                    className="py-2 text-sm font-semibold text-mist-100 underline decoration-white/40 underline-offset-4 hover:text-white"
                  >
                    Aus- und Einbau
                  </a>
                </div>
              </div>

              <figure className="relative overflow-hidden rounded-2xl bg-pine-900 ring-1 ring-white/15">
                <Image
                  src={bild(seite.bild.datei)}
                  alt={seite.bild.alt}
                  width={1024}
                  height={768}
                  loading="eager"
                  fetchPriority="high"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="absolute bottom-3 left-3 rounded-md bg-forest-950/90 px-2.5 py-1 text-xs text-white">
                  Beispielfoto
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section aria-labelledby="passendes-teil" className={`${seitenbreite} py-12 sm:py-18`}>
          <h2 id="passendes-teil" className={titelStil}>{seite.orientierung.titel}</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-pine-800">{seite.orientierung.text}</p>

          <div className="mt-7 grid gap-3 md:grid-cols-3 md:gap-4">
            {seite.kaufkriterien.map(({ titel, text }) => (
              <div key={titel} className="rounded-xl border border-mist-200 border-t-2 border-t-gold-500 bg-white p-5 sm:p-6">
                <h3 className="font-bold">{titel}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pine-800">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="werkstattpartner" aria-labelledby="werkstatt-titel" className={`${seitenbreite} scroll-mt-5 pb-12 sm:pb-18`}>
          <div className="grid overflow-hidden rounded-2xl border border-pine-200 bg-pine-50 md:grid-cols-[1.55fr_1fr]">
            <div className="p-6 sm:p-10">
              <h2 id="werkstatt-titel" className={titelStil}>{seite.werkstatt.titel}</h2>
              <p className="mt-4 max-w-xl leading-relaxed text-pine-800">{seite.werkstatt.text}</p>
              <a href={werkstattAnfrage} className={`${linkStil} mt-5 inline-flex items-center gap-2 py-2`}>
                {seite.werkstatt.anfrage} <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="relative min-h-52 md:min-h-full">
              <Image
                src={bild("land-rover-hebebuehne.webp")}
                alt="Land Rover auf einer Hebebühne"
                fill
                sizes="(min-width: 1152px) 425px, (min-width: 768px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section aria-labelledby="fragen-titel" className="border-y border-mist-200 bg-white">
          <div className={`${seitenbreite} grid gap-6 py-11 sm:py-14 lg:grid-cols-[1fr_1.7fr] lg:gap-12`}>
            <h2 id="fragen-titel" className={titelStil}>Häufige Fragen</h2>
            <div className="divide-y divide-mist-200 border-y border-mist-200">
              {seite.fragen.map(({ titel, text }) => (
                <details key={titel} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 font-bold marker:content-none [&::-webkit-details-marker]:hidden">
                    {titel}
                    <span aria-hidden="true" className="text-xl leading-none text-pine-600 group-open:hidden">+</span>
                    <span aria-hidden="true" className="hidden text-xl leading-none text-pine-600 group-open:inline">−</span>
                  </summary>
                  <p className="max-w-2xl pb-5 pr-8 leading-relaxed text-pine-800">{text}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="kontakt-titel" className={`${seitenbreite} py-11 sm:py-14`}>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 id="kontakt-titel" className="text-2xl font-extrabold tracking-tight sm:text-3xl">{seite.kontaktTitel}</h2>
              <p className="mt-2 text-pine-800">
                Rufen Sie uns an unter <a className={linkStil} href={site.telefonHref}>{site.telefon}</a>.
              </p>
              <div className="mt-3"><WhatsAppLink /></div>
            </div>
            <AnzeigenLink text={seite.anzeigenLink} />
          </div>
        </section>
      </main>
      <footer className="border-t border-white/10 bg-forest-950 text-mist-200">
        <div className={`${seitenbreite} flex flex-wrap items-start justify-between gap-6 py-9`}>
          <div>
            <Link href="/" className="inline-flex" aria-label={site.name}><Wordmark gross /></Link>
            <p className="mt-3 text-sm">{site.strasse} · {site.plz} {site.ort}</p>
            <a href={site.emailHref} className="mt-1 inline-block text-sm underline underline-offset-4 hover:text-white">{site.email}</a>
          </div>
          <div className="flex flex-col items-start">
            <Link href={verwandteSeite.pfad} className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-gold-300 hover:text-white">
              {verwandteSeite.navigation} für Land Rover <span aria-hidden="true">→</span>
            </Link>
            <Link href="/impressum/" className="py-2 text-sm underline underline-offset-4 hover:text-white">
              Impressum
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}

function AnzeigenLink({ text }: { text: string }) {
  return (
    <a
      href={angebotUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gold-400 px-5 py-3 text-sm font-bold text-forest-950 hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine-400 sm:px-6"
    >
      {text} <span aria-hidden="true" className="text-lg leading-none">↗</span>
    </a>
  );
}
