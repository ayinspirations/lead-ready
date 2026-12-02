import type { Metadata } from "next";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = { title: "Impressum" };

export default function Impressum() {
  return (
    <>
      <h1>Impressum</h1>
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        {LEGAL.name}
        <br />
        {LEGAL.street}
        <br />
        {LEGAL.city}
        <br />
        {LEGAL.country}
      </p>
      <h2>Kontakt</h2>
      <p>E-Mail: {LEGAL.email ? <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> : <strong>[E-Mail-Adresse wird ergänzt]</strong>}</p>
      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>
        {LEGAL.name}, {LEGAL.street}, {LEGAL.city}
      </p>
      <h2>Verbraucherstreitbeilegung</h2>
      <p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
      <h2>Haftung für Inhalte</h2>
      <p>
        LEAD ist ein Lern- und Trainingswerkzeug. Die Gesprächsanalysen, Bewertungen und die Assessment-Bereitschaft sind automatisch erzeugtes Lernfeedback. Sie
        sind keine psychologische oder berufliche Eignungsdiagnostik und keine Garantie für das Bestehen eines Assessments. Die Trainingsfälle sind ein eigener
        Praxiskatalog von LEAD; Personen und Unternehmen darin sind erfunden.
      </p>
      <h2>Bildnachweise</h2>
      <p>Porträtfotos: Unsplash (Unsplash-Lizenz). Die abgebildeten Personen stehen in keinem Zusammenhang mit den erfundenen Namen und Fällen.</p>
    </>
  );
}
