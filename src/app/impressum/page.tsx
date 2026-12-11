import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { oeffentlicheUrl } from "@/content/seo";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Impressum | ${site.name}`,
  description: `Anbieterkennzeichnung und Kontaktdaten von ${site.name} in Horhausen.`,
  alternates: { canonical: oeffentlicheUrl("/impressum/") },
};

const linkStil = "font-semibold text-pine-700 underline underline-offset-4 hover:text-pine-900";

export default function ImpressumSeite() {
  return (
    <>
      <Header />
      <main className="px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-pine-900 sm:text-5xl">
            Impressum
          </h1>
          <div className="mt-8 grid gap-8 rounded-2xl border border-mist-200 bg-white p-6 sm:grid-cols-2 sm:p-8">
            <section aria-labelledby="anbieter">
              <h2 id="anbieter" className="text-lg font-bold text-pine-900">
                {site.name}
              </h2>
              <address className="mt-3 not-italic leading-relaxed text-pine-800">
                Inhaber: Omar Fazel
                <br />
                {site.strasse}
                <br />
                {site.plz} {site.ort} (Westerwald)
                <br />
                {site.land}
              </address>
              <dl className="mt-5 space-y-3 text-sm text-pine-800">
                <div>
                  <dt>Telefon</dt>
                  <dd><a href={site.telefonHref} className={linkStil}>{site.telefon}</a></dd>
                </div>
                <div>
                  <dt>E-Mail</dt>
                  <dd><a href={site.emailHref} className={linkStil}>{site.email}</a></dd>
                </div>
              </dl>
            </section>
            <section aria-labelledby="kennnummern">
              <h2 id="kennnummern" className="text-lg font-bold text-pine-900">
                Kennnummern
              </h2>
              <dl className="mt-3 space-y-3 text-sm text-pine-800">
                <div>
                  <dt>Steuernummer</dt>
                  <dd className="font-semibold">02/039/52847</dd>
                </div>
                <div>
                  <dt>Umsatzsteuer-Identifikationsnummer</dt>
                  <dd className="font-semibold">DE359310900</dd>
                </div>
                <div>
                  <dt>EORI-Nummer</dt>
                  <dd className="font-semibold">DE514016371775951</dd>
                </div>
              </dl>
            </section>
          </div>
          <Link href="/" className={`${linkStil} mt-7 inline-block text-sm`}>
            Zur Startseite
          </Link>
        </div>
      </main>
    </>
  );
}
