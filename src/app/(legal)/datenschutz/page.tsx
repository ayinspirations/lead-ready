import type { Metadata } from "next";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = { title: "Datenschutzerklärung" };

export default function Datenschutz() {
  const ai = LEGAL.ai;
  return (
    <>
      <h1>Datenschutzerklärung</h1>
      <p>Stand: {LEGAL.updated}</p>

      <h2>1. Verantwortlicher</h2>
      <p>
        {LEGAL.name}, {LEGAL.street}, {LEGAL.city}, {LEGAL.country}
        <br />
        E-Mail: {LEGAL.email ? <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> : <strong>[E-Mail-Adresse wird ergänzt]</strong>}
      </p>

      <h2>2. Das Wichtigste in Kürze</h2>
      <ul>
        <li>Deine Konto- und Lerndaten (E-Mail, Profil, Vorbereitung, Analysen, Fortschritt) bleiben in der Datenbank von LEAD.</li>
        <li>
          An die KI ({ai.name}) gehen nur der Falltext und die Texte, die du im Training schreibst oder sprichst – ohne deinen Namen, deine E-Mail-Adresse oder eine
          Konto-Kennung. E-Mail-Adressen, Telefonnummern, IBANs und Links in deinen Texten werden vorher automatisch entfernt.
        </li>
        <li>Der Gesprächsverlauf wird nach der Auswertung nicht gespeichert. Er ist nur direkt danach in deinem Browserfenster sichtbar.</li>
        <li>Es gibt keine Werbung, kein Tracking und keine Analyse-Tools.</li>
        <li>Du kannst alle deine Daten jederzeit im Profil herunterladen und löschen.</li>
      </ul>

      <h2>3. Welche Daten wir verarbeiten</h2>
      <h3>Konto</h3>
      <p>
        E-Mail-Adresse und ein verschlüsselt gespeichertes Passwort (bzw. bei der Anmeldung mit Google: E-Mail-Adresse und eine Google-Kennung). Zweck: Bereitstellung
        deines Kontos. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertrag).
      </p>
      <h3>Profil und Lerndaten</h3>
      <p>
        Freiwilliger Vorname, Trainingsziel, Führungserfahrung, optionaler Assessment-Termin, gewählte Schwerpunkte, Wochenziel; je Training: Fall, Modus,
        Schwierigkeit, deine Vorbereitung (Themen und Ziel), deine optionale Selbsteinschätzung, die Analyse mit Bewertungen, kurzen Zitaten deiner Aussagen in den
        Schlüsselmomenten und die Gesprächsspur. Zweck: Auswertung, Lernfortschritt und persönliche Empfehlungen. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO.
      </p>
      <h3>Gesprächstexte</h3>
      <p>
        Während eines laufenden Trainings werden die Gesprächstexte gespeichert, damit du ein unterbrochenes Gespräch fortsetzen kannst. Nach der Auswertung wird der
        Gesprächsverlauf gelöscht; nur die Analyse bleibt. Nicht abgeschlossene Gespräche werden nach 7 Tagen automatisch gelöscht.
      </p>
      <h3>Server-Protokolle</h3>
      <p>
        Beim Aufruf der App verarbeitet unser Hosting-Anbieter technisch notwendige Daten (z. B. IP-Adresse, Zeitpunkt, aufgerufene Seite) zur Auslieferung und
        Absicherung. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren Betrieb).
      </p>

      <h2>4. Künstliche Intelligenz ({ai.name})</h2>
      <p>
        Für die Simulation der Gesprächspartner, Hinweise im Lernmodus, eigene Trainingsfälle und die Analyse nutzen wir das KI-Modell von {ai.name}. Anbieter:{" "}
        {ai.provider}. Die Anfragen stellt der Server von LEAD; deine IP-Adresse, dein Name, deine E-Mail-Adresse und deine Konto-Kennung werden dabei nicht
        übermittelt. Übermittelt werden der Falltext, deine Gesprächsbeiträge, deine Vorbereitung und gegebenenfalls deine Selbsteinschätzung.
      </p>
      {!ai.euHosted && (
        <p>
          <strong>Drittlandübermittlung:</strong> Die Verarbeitung erfolgt in der {ai.country}. Für dieses Land gibt es keinen Angemessenheitsbeschluss der
          EU-Kommission; es besteht kein dem europäischen vergleichbares Datenschutzniveau, und staatliche Stellen können möglicherweise auf die Daten zugreifen.
          Wir übermitteln die Texte deshalb nur mit deiner ausdrücklichen Einwilligung, die du vor deinem ersten KI-Training gibst (Art. 49 Abs. 1 lit. a DSGVO in
          Verbindung mit Art. 6 Abs. 1 lit. a DSGVO). Du kannst die Einwilligung jederzeit im Profil widerrufen; KI-Trainings sind dann nicht mehr möglich.
        </p>
      )}
      <p>
        Bitte gib im Training keine echten Namen, keine Gesundheitsdaten und keine vertraulichen Unternehmensinformationen ein. Die KI-Verarbeitung findet nur in
        festgelegten Zeitfenstern statt.
      </p>

      <h2>5. Spracheingabe und Vorlesen</h2>
      <p>
        Wenn du die Spracheingabe nutzt, verwendet LEAD die Spracherkennung deines Browsers bzw. Betriebssystems. Je nach Browser wird das Audio dafür an den
        Hersteller übertragen (z. B. Google bei Chrome, Apple bei Safari). LEAD erhält nur den erkannten Text; Stimme, Tonfall oder Emotionen werden nicht
        ausgewertet. Das Vorlesen erfolgt mit der Sprachausgabe deines Geräts.
      </p>

      <h2>6. Anmeldung mit Google</h2>
      <p>
        Wenn du dich mit Google anmeldest, wirst du zu Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland, weitergeleitet. Google übermittelt uns
        deine E-Mail-Adresse und eine Kennung. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO. Für die Verarbeitung bei Google gilt dessen Datenschutzerklärung.
      </p>

      <h2>7. Empfänger und Auftragsverarbeiter</h2>
      <ul>
        <li>
          Datenbank und Anmeldung: {LEGAL.database.provider}, Speicherort der Datenbank: {LEGAL.database.region}.
        </li>
        <li>Hosting der App: {LEGAL.hosting}.</li>
        <li>KI: siehe Abschnitt 4.</li>
      </ul>
      <p>
        Mit den Anbietern bestehen bzw. gelten Verträge zur Auftragsverarbeitung. Soweit Daten in die USA übermittelt werden, erfolgt dies auf Grundlage des
        EU-US Data Privacy Framework oder der EU-Standardvertragsklauseln.
      </p>

      <h2>8. Cookies und lokaler Speicher</h2>
      <p>
        LEAD verwendet nur technisch notwendige Cookies bzw. lokalen Speicher: für deine Anmeldung, für das vorübergehende Anzeigen des Gesprächsverlaufs nach einem
        Training und – im lokalen Modus ohne Konto – für deinen Fortschritt auf diesem Gerät. Rechtsgrundlage: § 25 Abs. 2 Nr. 2 TDDDG. Eine Einwilligung ist dafür
        nicht erforderlich.
      </p>

      <h2>9. Speicherdauer</h2>
      <p>
        Konto- und Lerndaten speichern wir, bis du sie im Profil löschst oder dein Konto löschst. Gesprächsverläufe werden nach der Auswertung gelöscht,
        unvollständige Gespräche nach 7 Tagen.
      </p>

      <h2>10. Deine Rechte</h2>
      <p>
        Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18),
        Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21) sowie das Recht, eine Einwilligung jederzeit mit Wirkung für die Zukunft zu widerrufen
        (Art. 7 Abs. 3). Viele dieser Rechte kannst du direkt im Profil ausüben (Daten herunterladen, alles löschen).
      </p>
      <p>
        Du kannst dich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Landesbeauftragten für den Datenschutz und die Informationsfreiheit
        Baden-Württemberg, Lautenschlagerstraße 20, 70173 Stuttgart.
      </p>

      <h2>11. Keine automatisierte Entscheidung</h2>
      <p>
        Die KI-Analysen sind Lernfeedback für dich. Sie werden nicht an Dritte, Arbeitgeber oder Personalabteilungen weitergegeben und es werden keine Entscheidungen
        mit rechtlicher Wirkung im Sinne von Art. 22 DSGVO darauf gestützt. Es werden keine psychologischen Diagnosen oder Persönlichkeitsprofile erstellt.
      </p>
    </>
  );
}
