export const angebotUrl =
  "https://www.kleinanzeigen.de/s-bestandsliste.html?userId=128704660&pageNum=3&sortingField=SORTING_DATE";

type Textblock = { titel: string; text: string };

export type GebrauchtteilSeite = {
  pfad: `/${string}/`;
  navigation: string;
  titel: string;
  beschreibung: string;
  ueberschrift: string;
  einleitung: string;
  anzeigenLink: string;
  bild: { datei: string; alt: string };
  orientierung: Textblock;
  kaufkriterien: Textblock[];
  werkstatt: Textblock & { anfrage: string };
  fragen: Textblock[];
  kontaktTitel: string;
};

export const motoren: GebrauchtteilSeite = {
  pfad: "/land-rover-motor-gebraucht/",
  navigation: "Gebrauchte Motoren",
  titel: "Land Rover Motor gebraucht kaufen",
  beschreibung:
    "Gebrauchte Land Rover Motoren für Defender, Discovery und Range Rover. Aktuelle Anzeigen, Hilfe bei der Motorauswahl und Motorwechsel mit Werkstattpartner.",
  ueberschrift: "Gebrauchte Motoren für Land\u00a0Rover",
  einleitung:
    "Sie suchen einen Ersatzmotor für Ihren Defender, Discovery oder Range Rover? Sehen Sie unsere aktuellen Motorangebote auf Kleinanzeigen. Wenn Sie bei der Zuordnung unsicher sind, helfen wir Ihnen mit Fahrgestellnummer und Motorcode weiter.",
  anzeigenLink: "Motorangebote auf Kleinanzeigen",
  bild: {
    datei: "land-rover-motor-gebraucht.webp",
    alt: "Ausgebauter Land Rover Motor auf einer Palette bei LR Parts Westerwald",
  },
  orientierung: {
    titel: "Welcher Motor passt zu Ihrem Land Rover?",
    text: "Baureihe und Hubraum sind der erste Anhaltspunkt. Gerade bei älteren Baureihen können Baujahr, Motorcode und Anbauteile den Unterschied machen. Bei einem 200Tdi ist zum Beispiel die genaue Ausführung wichtig. Bei einem Td5 hilft die Motornummer, die Variante einzugrenzen.",
  },
  kaufkriterien: [
    {
      titel: "Fahrgestellnummer und Motorcode",
      text: "Nennen Sie uns die Fahrgestellnummer (FIN), das Modell und das Baujahr. Falls Sie den Motorcode oder die Motornummer ablesen können, schicken Sie diese Angaben mit.",
    },
    {
      titel: "Herkunft und Laufleistung",
      text: "Achten Sie in der Anzeige auf Spenderfahrzeug, Baujahr und Laufleistung. Fragen Sie bei Bedarf nach dem Zustand vor dem Ausbau und ob ein Motorlaufvideo vorliegt.",
    },
    {
      titel: "Rumpfmotor und Anbauteile",
      text: "Klärungsbedarf gibt es oft bei Teilen wie Turbolader, Einspritzung und Kabelbaum. Prüfen Sie in der Beschreibung, welche Teile zum Lieferumfang gehören und welche vom alten Motor übernommen werden.",
    },
  ],
  werkstatt: {
    titel: "Motorwechsel mit unserem Werkstattpartner",
    text: "Wenn Sie einen bei uns gekauften Motor wechseln lassen möchten, vermitteln wir Ihnen den Aus- und Einbau über unseren Werkstattpartner. Nennen Sie uns Ihre Fahrgestellnummer und das gewünschte Angebot. Dann können wir Umfang und Termin mit Ihnen abstimmen.",
    anfrage: "Motorwechsel anfragen",
  },
  fragen: [
    {
      titel: "Reichen Modell und Hubraum für die Motorauswahl?",
      text: "Für eine erste Suche helfen beide Angaben. Vor dem Kauf sollten Sie die genaue Ausführung anhand von Fahrgestellnummer und Motorcode abgleichen. Das ist besonders wichtig, wenn das Fahrzeug schon einmal umgebaut wurde.",
    },
    {
      titel: "Kann ich den Motor abholen oder liefern lassen?",
      text: "Sie können den Motor nach Absprache in Horhausen im Westerwald abholen. Versand per Spedition ist möglich. Fragen Sie für die Versandkosten mit Angabe Ihrer Postleitzahl an.",
    },
  ],
  kontaktTitel: "Brauchen Sie Hilfe bei der Motorauswahl?",
};

export const getriebe: GebrauchtteilSeite = {
  pfad: "/land-rover-getriebe-gebraucht/",
  navigation: "Gebrauchte Getriebe",
  titel: "Land Rover Getriebe gebraucht kaufen",
  beschreibung:
    "Gebrauchte Land Rover Schalt-, Automatik- und Verteilergetriebe. Aktuelle Angebote auf Kleinanzeigen, Hilfe bei der Zuordnung und Wechsel mit Werkstattpartner.",
  ueberschrift: "Gebrauchte Getriebe für Land\u00a0Rover",
  einleitung:
    "Sie suchen ein Schaltgetriebe, Automatikgetriebe oder Verteilergetriebe für Ihren Land Rover? Die aktuellen Angebote finden Sie auf Kleinanzeigen. Wir helfen Ihnen bei der Zuordnung für Defender, Discovery und Range Rover.",
  anzeigenLink: "Getriebeangebote auf Kleinanzeigen",
  bild: {
    datei: "land-rover-getriebe-gebraucht.webp",
    alt: "Gebrauchte Land Rover Getriebe auf einer Palette bei LR Parts Westerwald",
  },
  orientierung: {
    titel: "Getriebe richtig zuordnen",
    text: "Ob R380-Schaltgetriebe, ZF-Automatikgetriebe oder LT230-Verteilergetriebe: Für die Zuordnung zählt die konkrete Ausführung. Halten Sie Modell, Baujahr, Motorisierung und Fahrgestellnummer bereit. Ein Foto vom Typenschild oder von der eingeschlagenen Kennung hilft beim Abgleich.",
  },
  kaufkriterien: [
    {
      titel: "Schaltgetriebe",
      text: "Vergleichen Sie Getriebekennung und Ausführung der Schaltbetätigung. Beim R380 ist zum Beispiel der lange Schalthebel ein Merkmal der Defender-Ausführung.",
    },
    {
      titel: "Automatikgetriebe",
      text: "Gleichen Sie die Teilenummer am Typenschild ab. In der Anzeige steht, ob beispielsweise Drehmomentwandler oder Verteilergetriebe zum angebotenen Satz gehören.",
    },
    {
      titel: "Verteilergetriebe",
      text: "Beim LT230 sind Getriebekennung und Übersetzung wichtig. Prüfen Sie auch die Ausführung der Differenzialsperre, wenn diese für Ihr Fahrzeug relevant ist.",
    },
  ],
  werkstatt: {
    titel: "Getriebewechsel mit unserem Werkstattpartner",
    text: "Für ein bei uns gekauftes Getriebe vermitteln wir den Aus- und Einbau über unseren Werkstattpartner. Schicken Sie uns Fahrzeugdaten, Getriebekennung und das gewünschte Angebot. So können wir gemeinsam klären, was beim Wechsel anfällt.",
    anfrage: "Getriebewechsel anfragen",
  },
  fragen: [
    {
      titel: "Wo finde ich die Getriebekennung?",
      text: "Je nach Getriebe finden Sie die Kennung auf einem Typenschild oder direkt am Gehäuse. Schicken Sie uns nach Möglichkeit ein gut lesbares Foto und die Fahrgestellnummer, damit wir die Ausführung abgleichen können.",
    },
    {
      titel: "Kann ich ein Getriebe abholen oder liefern lassen?",
      text: "Abholung in Horhausen im Westerwald ist nach Absprache möglich. Für den Versand per Spedition nennen Sie uns bitte die Lieferpostleitzahl und das Getriebe, für das Sie sich interessieren.",
    },
  ],
  kontaktTitel: "Brauchen Sie Hilfe bei der Getriebeauswahl?",
};
