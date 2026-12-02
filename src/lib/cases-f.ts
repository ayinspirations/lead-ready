import type { CaseInput } from "./cases";

// F — Führung unter Druck
export const CASES_F: CaseInput[] = [
  {
    nr: 43, category: "F", title: "Ressourcen reichen nicht für alle Aufgaben", employee: "mei", persona: "highperformer", level: 3,
    focus: ["entscheidung", "struktur", "loesung"],
    teaser: "Gespräch mit Mei Chen, Produktmanagement.",
    occasion:
      "Du leitest das Produktmanagement eines Softwareanbieters für Personalplanung. Morgen ist die Release-Planung. Mei Chen hat dich gebeten, vorher kurz mit dir zu sprechen. Ihr habt 20 Minuten.",
    background: [
      "Mei Chen ist 33 Jahre alt und seit fünf Jahren Produktmanagerin. Sie gilt als Macherin, die Dinge möglich macht, und übernimmt eher zu viel als zu wenig.",
      "Mei verantwortet das Release im nächsten Quartal, an dem ein Entwicklungsteam von sechs Personen arbeitet. Das Team hat im letzten Release über Wochen Überstunden gemacht; zwei Entwickler haben sich danach bei dir über die Belastung beklagt.",
      "Für das Release sind drei größere Funktionen geplant: eine Schnittstelle zu einem Lohnsystem, eine neue Schichtplanung und ein überarbeitetes Berichtsmodul.",
    ],
    topics: [
      {
        title: "Die Planung",
        text: "Die Aufwandsschätzung des Teams liegt bei rund 140 % der verfügbaren Kapazität. Realistisch sind zwei der drei Funktionen. Die Schnittstelle zum Lohnsystem wurde einem Großkunden vertraglich für dieses Release zugesagt. Die neue Schichtplanung ist für den Vertrieb das wichtigste Verkaufsargument der Saison. Das Berichtsmodul wünschen sich viele Bestandskunden seit langem.\n\nZusätzliche Entwickler sind kurzfristig nicht verfügbar. Ob eine Funktion verschoben wird, entscheidest du als Leitung Produktmanagement. Den Vertrieb müsstest du dann selbst informieren.",
      },
    ],
    expected:
      "Die Lage wird klar erfasst, auch die Belastung des Teams. Es wird priorisiert und eine Entscheidung getroffen und vertreten, was wegfällt, wer es wem kommuniziert und welche Unterstützung Mei bekommt, statt das Problem mit Überstunden zu lösen.",
    hidden:
      "Mei hat bereits Überstunden für das ganze Team einkalkuliert, um alle drei Funktionen zu schaffen, und sagt das nur, wenn sie gefragt wird. Sie hat Angst, als jemand zu gelten, der nicht liefert.",
    opener: "Wir schaffen das schon irgendwie. Ich müsste nur wissen, ob du hinter mir stehst, wenn es knapp wird.",
  },
  {
    nr: 44, category: "F", title: "Eine kurzfristige Managemententscheidung vermitteln", employee: "samuel", persona: "gerecht", level: 3,
    focus: ["entscheidung", "souveraenitaet", "empathie"],
    teaser: "Gespräch mit Samuel Mensah, Qualitätssicherung.",
    occasion:
      "Du leitest die Qualitätssicherung eines Fertigungsunternehmens. Heute Mittag hat die Geschäftsführung eine Entscheidung getroffen, die Samuel Mensah direkt betrifft. Du hast ihn gebeten, noch heute für 20 Minuten zu dir zu kommen.",
    background: [
      "Samuel Mensah ist 32 Jahre alt und seit vier Jahren Qualitätsingenieur. Seit einem halben Jahr betreut er neben seinem eigenen Bereich auch die Wareneingangsprüfung, weil eine Kollegin gekündigt hat.",
      "Vor zwei Monaten hast du Samuel gesagt, dass die Stelle nachbesetzt wird und er dann entlastet wird. Die Stelle wurde ausgeschrieben, und eine Kandidatin hatte vor einer Woche ein sehr gutes zweites Gespräch. Samuel war bei beiden Gesprächen dabei und hat bereits einen Einarbeitungsplan entworfen.",
      "Samuel achtet sehr auf Fairness und darauf, dass Zusagen eingehalten werden.",
    ],
    topics: [
      {
        title: "Die Entscheidung",
        text: "Die Geschäftsführung hat heute wegen eines Auftragseinbruchs bei einem Großkunden einen sofortigen Einstellungsstopp bis zum Jahresende beschlossen. Er gilt auch für bereits laufende Verfahren. Die Kandidatin wird heute von der Personalabteilung informiert.\n\nAusnahmen sind nur für Stellen mit gesetzlichen Pflichten vorgesehen, die Wareneingangsprüfung gehört nicht dazu. Die Doppelbelastung von Samuel bleibt damit mindestens bis zum Jahresende bestehen, also noch fünf Monate.\n\nDu hast Spielraum, Aufgaben innerhalb deines Teams umzuverteilen oder einzelne Prüfungen zeitweise auf Stichproben umzustellen, sofern die Qualitätsvorgaben der Kunden das zulassen.",
      },
    ],
    decided: "Der Einstellungsstopp gilt ab sofort bis zum Jahresende.",
    expected:
      "Die Entscheidung wird klar und ohne Beschönigung vermittelt, die nicht eingehaltene Zusage wird offen angesprochen und der Frust anerkannt. Gemeinsam werden konkrete Entlastungen für die nächsten Monate geplant, ohne neue unsichere Zusagen.",
    hidden:
      "Samuel hat seinen Sommerurlaub so gelegt, dass er nach der Einarbeitung der neuen Kollegin stattfindet. Er ist müde und hat das Gefühl, dass sein Einsatz für selbstverständlich gehalten wird.",
    opener: "Hallo. Du klangst am Telefon so ernst. Geht es um die Neubesetzung?",
  },
  {
    nr: 45, category: "F", title: "Qualität gegen Kosten", employee: "samuel", persona: "experte", level: 4,
    focus: ["entscheidung", "loesung", "verantwortung"],
    teaser: "Gespräch mit Samuel Mensah, Qualitätssicherung.",
    occasion:
      "Du leitest die Qualitätssicherung eines Herstellers von Antriebstechnik. Bis morgen Mittag musst du der Geschäftsführung eine Empfehlung zu einem Lieferantenwechsel geben. Du hast Samuel Mensah heute zu einem Gespräch von 20 Minuten gebeten.",
    background: [
      "Samuel Mensah ist 32 Jahre alt und Qualitätsingenieur. Er betreut die Zulieferteile für Getriebe und kennt die Prüfverfahren im Detail.",
      "Samuel ist sachlich und gründlich. Er hat in der Vergangenheit mehrfach vor Risiken gewarnt, die dann eingetreten sind, wurde aber nicht immer gehört.",
      "Der Bereich steht unter Kostendruck. Die Geschäftsführung hat ein Einsparziel von 1,2 Millionen Euro im Einkauf für dieses Jahr ausgegeben.",
    ],
    topics: [
      {
        title: "Der Lieferantenwechsel",
        text: "Der Einkauf schlägt vor, die Lagerbuchsen für die Getriebe künftig bei einem neuen Lieferanten zu kaufen. Er ist 12 % günstiger, was rund 280.000 Euro im Jahr ausmacht.\n\nSamuel hat eine Testreihe mit 100 Mustern des neuen Lieferanten durchgeführt. Bei 3 Teilen lagen die Maße außerhalb der Toleranz. Beim bisherigen Lieferanten liegt die Quote seit Jahren unter 0,5 %. Der Einkauf argumentiert, Musterteile seien oft weniger genau als die Serie, und verweist auf das Sparziel.\n\nDie Getriebe gehen zu einem großen Teil an einen Kunden aus der Windkraft, der bei Ausfällen hohe Vertragsstrafen geltend machen kann. Denkbar sind auch Zwischenlösungen, etwa ein schrittweiser Wechsel mit verschärfter Eingangsprüfung oder ein zweiter Musterlauf.",
      },
    ],
    expected:
      "Argumente werden abgewogen, Samuels Expertise wird ernsthaft genutzt, auch durch Nachfragen. Es wird eine begründete Empfehlung entwickelt und dafür Verantwortung übernommen, mit klaren Absicherungen und Zuständigkeiten.",
    hidden:
      "Samuel hat weitere Daten aus einem Dauerlauftest, die zeigen, dass zwei Teile nach 500 Stunden Verschleiß zeigten. Er hat sie noch nicht geteilt, weil er glaubt, ohnehin nicht gehört zu werden.",
    opener: "Wenn wir den neuen Lieferanten nehmen, landen die Reklamationen in einem halben Jahr bei uns. Das sage ich dir jetzt schon.",
  },
  {
    nr: 46, category: "F", title: "Eine unrealistische Deadline", employee: "felix", persona: "kooperativ", level: 3,
    focus: ["struktur", "entscheidung", "verbindlichkeit"],
    teaser: "Gespräch mit Felix Zimmermann, Projektleitung.",
    occasion:
      "Du leitest das Projektmanagement eines IT-Dienstleisters. Vor einer halben Stunde hat dich die Geschäftsführung angerufen. Du hast Felix Zimmermann sofort zu dir gebeten. Ihr habt 20 Minuten.",
    background: [
      "Felix Zimmermann ist 31 Jahre alt und leitet ein Projekt zur Einführung eines Händlerportals für einen Autohersteller. Das Projekt läuft gut, und das Team ist motiviert.",
      "Felix ist kooperativ und beim Team beliebt. Einschnitte schlägt er ungern vor; er versucht eher, alles möglich zu machen.",
      "Der bisherige Liefertermin ist in sieben Wochen. Der Projektplan hat einen Puffer von drei Tagen.",
    ],
    topics: [
      {
        title: "Der vorgezogene Termin",
        text: "Der Autohersteller möchte das Portal zwei Wochen früher, um es auf einer Händlerkonferenz vorzustellen. Die Geschäftsführung hat das dem Kunden bereits zugesagt, ohne mit dir oder dem Projektteam zu sprechen.\n\nVon den geplanten zwölf Funktionen werden für die Konferenz nach Aussage des Kunden „vor allem die Bestellung und das Händler-Dashboard“ gebraucht. Ein Entwickler aus einem anderen Projekt könnte für drei Wochen aushelfen. Zwei Teammitglieder haben in dem Zeitraum genehmigten Urlaub.",
      },
    ],
    decided: "Der vorgezogene Termin wurde dem Kunden zugesagt.",
    expected:
      "Die Lage wird realistisch bewertet, ohne die Zusage infrage zu stellen oder das Team zu verheizen. Es wird priorisiert, eine Entscheidung zum Vorgehen getroffen (z. B. reduzierter Umfang, Verstärkung) und klare Verantwortlichkeiten mit Terminen vereinbart.",
    hidden:
      "Felix sieht eine Lösung, wenn der Funktionsumfang für die Konferenz auf vier Funktionen reduziert wird, traut sich aber nicht, das vorzuschlagen, weil er denkt, das sei nicht gewollt.",
    opener: "Zwei Wochen früher? Das ist eine unrealistische Deadline. Wie stellst du dir das vor?",
  },
  {
    nr: 47, category: "F", title: "Kurzfristiger Personalausfall", employee: "yasmin", persona: "ueberfordert", level: 3,
    focus: ["entscheidung", "struktur", "empathie"],
    teaser: "Gespräch mit Yasmin Haddad, Kundenservice.",
    occasion:
      "Du leitest den Kundenservice eines Telekommunikationsanbieters. Es ist Montagmorgen, kurz vor acht. Yasmin Haddad kommt zu dir ins Büro. Ihr habt 20 Minuten, bevor die Hotline öffnet.",
    background: [
      "Yasmin Haddad ist 34 Jahre alt und plant die Schichten für ein Team von zehn Servicekräften. Sie ist sehr belastbar und springt selbst ein, wenn jemand fehlt.",
      "In diesem Jahr hat Yasmin ihren Urlaub bereits zweimal verschoben, um Engpässe abzufangen. Ihr nächster Urlaub beginnt in drei Wochen.",
      "Die Hotline-Zeiten von 8 bis 20 Uhr sind mit einem Großkunden vertraglich vereinbart, inklusive einer Erreichbarkeitsquote von 85 %.",
    ],
    topics: [
      {
        title: "Die Lage",
        text: "Am Wochenende haben sich zwei Servicekräfte für voraussichtlich drei Wochen krankgemeldet, eine davon nach einem Unfall. Damit fehlen pro Tag rund 16 Stunden Besetzung.\n\nEine Aushilfe aus einem Personaldienstleister könnte ab nächster Woche kommen, braucht aber zwei Tage Einarbeitung. Ein Teil der Anfragen könnte per Mail statt per Telefon beantwortet werden; dafür müsste der Kunde informiert werden. Zwei Mitarbeitende aus einem anderen Team haben früher im Service gearbeitet. Ihre Teamleitung ist heute im Haus.\n\nYasmin hat am Wochenende selbst begonnen, Schichten umzuplanen, und dir um 23 Uhr eine Mail mit einem Entwurf geschickt.",
      },
    ],
    expected:
      "Es wird Ruhe vermittelt und schnell entschieden, was Vorrang hat. Konkrete Unterstützung wird organisiert und Entscheidungen werden übernommen, statt alles bei Yasmin zu lassen. Ihre eigene Belastung und ihr Urlaub werden ausdrücklich geschützt.",
    hidden:
      "Yasmin ist selbst erschöpft und kurz davor, sich krankzumelden. Sie hat Angst, dass ihr Urlaub schon wieder verschoben werden muss, und sagt das nur, wenn man nachfragt.",
    opener: "Hast du die Mail gesehen? Ich weiß wirklich nicht, wie ich die nächsten drei Wochen besetzen soll.",
  },
  {
    nr: 48, category: "F", title: "Eine Kundensituation eskaliert", employee: "daniel", persona: "kritiker", level: 4,
    focus: ["souveraenitaet", "loesung", "entscheidung"],
    teaser: "Gespräch mit Daniel Okafor, Vertrieb.",
    occasion:
      "Du leitest den Vertrieb Süd eines Medizintechnikherstellers. Daniel Okafor kommt direkt aus einem Termin bei einem Großkunden zu dir, sichtlich aufgebracht. Du hast 20 Minuten.",
    background: [
      "Daniel Okafor ist 38 Jahre alt und betreut seit Jahren eine große Klinikgruppe persönlich. Der Vertrag mit ihr macht rund 8 % des Umsatzes der Region aus und läuft noch zwei Jahre, mit Kündigungsmöglichkeit bei wiederholtem Lieferverzug.",
      "Unter Druck neigt Daniel zu schnellen Zugeständnissen und ist dann wenig zugänglich für Einwände.",
      "Rabatte über 10 % brauchen deine Freigabe.",
    ],
    topics: [
      {
        title: "Der Kundentermin",
        text: "Die Klinikgruppe hat für ihren Neubau zwölf Beatmungsgeräte bestellt. Der zugesagte Liefertermin war letzte Woche; geliefert wurden bisher vier Geräte. Die Eröffnung der Station verzögert sich deshalb.\n\nDer Einkaufsleiter der Klinikgruppe hat im Termin heute mit der Vertragsauflösung gedroht. Laut Logistik können die restlichen acht Geräte in zehn Tagen geliefert werden.\n\nIn der Auftragsbestätigung steht ein Liefertermin, der zwei Wochen später liegt als der, den die Klinik erwartet hat. Woher der frühere Termin stammt, weißt du nicht.",
      },
    ],
    expected:
      "Es wird Ruhe hergestellt, ohne die Dringlichkeit zu bestreiten. Fakten werden geklärt, auch zur Herkunft des Termins, eine angemessene Entscheidung zum Kundenangebot wird getroffen, statt vorschnell Rabatte zu geben, und das Vorgehen gegenüber dem Kunden wird festgelegt.",
    hidden:
      "Daniel hat dem Einkaufsleiter mündlich einen früheren Liefertermin zugesagt, der intern nie abgestimmt war. Er hat Angst, dass das herauskommt, und drängt deshalb auf einen schnellen Rabatt.",
    opener: "Der Kunde ist jetzt richtig sauer. Wir müssen ihm sofort 20 % Nachlass geben, sonst ist er weg.",
  },
  {
    nr: 49, category: "F", title: "Widersprüchliche Managementvorgaben", employee: "mei", persona: "gerecht", level: 4,
    focus: ["entscheidung", "struktur", "verantwortung"],
    teaser: "Gespräch mit Mei Chen, Produktmanagement.",
    occasion:
      "Du leitest das Produktmanagement eines Softwareanbieters. Mei Chen hat dich um ein dringendes Gespräch gebeten. Ihr habt 20 Minuten.",
    background: [
      "Mei Chen ist 33 Jahre alt und Produktmanagerin. Sie ist mit beiden Geschäftsführern gut vernetzt und wird von ihnen direkt angesprochen.",
      "Mei ist es gewohnt, Konflikte selbst zu lösen, und eskaliert selten.",
      "Das Unternehmen hat zwei Geschäftsführer: einen für Vertrieb und Marketing, einen für Technik. Für die Produktplanung ist laut Organigramm deine Abteilung zuständig.",
    ],
    topics: [
      {
        title: "Die Vorgaben",
        text: "Der Geschäftsführer Vertrieb hat Mei letzte Woche gebeten, im nächsten Quartal ein neues Feature für Großkunden umzusetzen, das in mehreren Verkaufsgesprächen zugesagt wurde. Der Geschäftsführer Technik hat Mei zwei Tage später angewiesen, das Quartal vollständig für eine Stabilitätsoffensive zu nutzen, nachdem es drei größere Ausfälle gab.\n\nBeide Vorgaben sind mit dem verfügbaren Team nicht gleichzeitig umsetzbar. Keiner der beiden weiß nach Meis Kenntnis von der Vorgabe des anderen. Du selbst wurdest von keinem der beiden informiert. Die Quartalsplanung muss in einer Woche stehen.",
      },
    ],
    expected:
      "Der Widerspruch wird klar benannt, und die Verantwortung für die Klärung wird übernommen, statt sie bei Mei zu lassen. Es wird ein konkreter Weg zur Klärung mit beiden Geschäftsführern vereinbart und Mei bekommt eine verlässliche Richtung bis dahin.",
    hidden:
      "Mei hat beiden Seiten halb zugesagt und fühlt sich zerrieben. Sie hat Angst, bei einem der beiden in Ungnade zu fallen.",
    opener: "Ich bekomme gerade zwei völlig unterschiedliche Ansagen. Welche gilt denn jetzt?",
  },
  {
    nr: 50, category: "F", title: "Teaminteressen gegen Unternehmensziele", employee: "kerem", persona: "gerecht", level: 4,
    focus: ["entscheidung", "empathie", "erwartung"],
    teaser: "Gespräch mit Kerem Aydın, DevOps.",
    occasion:
      "Du leitest das Infrastrukturteam eines Onlinehändlers. Kerem Aydın hat im Namen des Teams um ein Gespräch gebeten. Ihr habt 20 Minuten.",
    background: [
      "Kerem Aydın ist 35 Jahre alt und im Team sehr respektiert. Bei Themen, die alle betreffen, spricht er oft für die Gruppe.",
      "Das Team arbeitet seit zwei Jahren freitags vollständig remote. Die Regelung wurde damals vom Team vorgeschlagen und von dir genehmigt. Die Produktivität ist seitdem stabil.",
      "Mehrere Teammitglieder haben bei ihrer Einstellung ausdrücklich nach der Remote-Regelung gefragt.",
    ],
    topics: [
      {
        title: "Die neue Regel",
        text: "Die Geschäftsführung hat letzte Woche beschlossen, dass ab dem nächsten Quartal unternehmensweit an mindestens vier Tagen pro Woche Präsenz im Büro gilt. Begründet wird das mit der Zusammenarbeit zwischen den Abteilungen, die in einer Umfrage schlecht abgeschnitten hat. Begründete Ausnahmen für einzelne Personen sind über die Führungskraft möglich und müssen von der Personalabteilung genehmigt werden.\n\nZwei Teammitglieder pendeln jeweils über eine Stunde pro Strecke. Das Infrastrukturteam arbeitet in der Regel eng untereinander, aber wenig mit anderen Abteilungen zusammen.",
      },
    ],
    decided: "Die Präsenzregel gilt unternehmensweit ab dem nächsten Quartal.",
    expected:
      "Beide Interessen werden ernst genommen, die Entscheidung wird loyal vertreten, auch wenn man sie selbst anders getroffen hätte. Vorhandene Spielräume (Einzelfallausnahmen, Gestaltung der Präsenztage) werden konkret und fair genutzt, mit klarer Vereinbarung zum weiteren Vorgehen.",
    hidden:
      "Kerem pendelt 90 Minuten pro Strecke und hat die Remote-Regelung bei seinem Wechsel zur Bedingung gemacht. Er überlegt, sich bei einem vollständig remote arbeitenden Unternehmen zu bewerben.",
    opener: "Ich spreche auch für die anderen. Wir haben uns auch wegen der Remote-Fridays für diesen Job entschieden. Das kann doch nicht euer Ernst sein.",
  },
];
