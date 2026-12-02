import type { CaseInput } from "./cases";

// E — Selbstverständnis, F — Führung unter Druck
export const CASES_EF: CaseInput[] = [
  {
    nr: 37, category: "E", title: "Eine eigene Entscheidung vertreten", employee: "daniel", persona: "dominant", level: 3,
    focus: ["entscheidung", "souveraenitaet", "konflikt"],
    teaser: "Daniel fordert, deine Rabattregel zurückzunehmen.",
    occasion: "Daniel hat sich nach der Teamrunde einen Termin bei dir geholt.",
    background: [
      "Daniel Okafor ist der umsatzstärkste Vertriebsleiter und gewohnt, sich durchzusetzen.",
      "Du hast vor zwei Wochen eine neue Freigaberegel eingeführt.",
    ],
    topics: [
      { title: "Die Rabattregel", text: "Rabatte über 10 % müssen künftig von dir freigegeben werden.", facts: ["Die durchschnittliche Marge ist im letzten Jahr um drei Punkte gesunken.", "Zwei Deals mit hohen Rabatten waren am Ende defizitär.", "Daniel hat die Regel im Meeting als „Misstrauensvotum“ bezeichnet."] },
    ],
    decided: "Die Freigaberegel bleibt bestehen.",
    expected: "Die Entscheidung wird begründet und vertreten, Einwände werden geprüft. Für Daniels konkreten Fall wird ein Weg innerhalb der Regel gefunden, ohne arrogant zu wirken.",
    hidden: "Daniel steht kurz vor einem großen Abschluss, der 15 % Rabatt braucht.",
    opener: "Die Entscheidung war falsch. Damit verlieren wir Deals, und das weißt du auch.",
  },
  {
    nr: 38, category: "E", title: "Persönliche Kritik erhalten", employee: "sophie", persona: "kooperativ", level: 2,
    focus: ["zuhoeren", "souveraenitaet", "verantwortung"],
    teaser: "Sophie will dir ehrliches Feedback geben.",
    occasion: "Sophie hat um ein Gespräch gebeten, um dir Feedback zu deinem Führungsstil zu geben.",
    background: [
      "Sophie Lang ist seit vier Jahren im Team und genießt hohes Vertrauen bei Kollegen.",
      "Sie hat bisher selten Kritik an dir geäußert.",
    ],
    topics: [
      { title: "Feedback an dich", text: "Du weißt nicht genau, worum es gehen wird. Dir fällt ein, dass die letzten Retrospektiven auffällig ruhig waren.", facts: ["In den letzten drei Teamrunden wurden kaum Gegenvorschläge gemacht.", "Du hast zwei größere Entscheidungen kurzfristig selbst getroffen."] },
    ],
    expected: "Die Kritik wird offen angenommen, es wird nachgefragt statt gerechtfertigt, und es wird konkret vereinbart, was sich ändert und wie Sophie Rückmeldung geben kann.",
    hidden: "Sophie empfindet, dass du Entscheidungen in Meetings vorwegnimmst, und das Team traut sich nicht, es dir zu sagen.",
    opener: "Ich würde dir gern etwas Ehrliches sagen, auch wenn es mir nicht leichtfällt. Du triffst Entscheidungen oft ohne uns.",
  },
  {
    nr: 39, category: "E", title: "Fachkompetenz wird infrage gestellt", employee: "thomas", persona: "experte", level: 3,
    focus: ["souveraenitaet", "verantwortung", "struktur"],
    teaser: "„Du kannst technisch nicht beurteilen, was wir hier machen.“",
    occasion: "Du hast Thomas nach einer Architekturrunde zu einem Gespräch gebeten.",
    background: [
      "Thomas Neumann ist seit 15 Jahren IT-Architekt. Du kommst aus dem Projektmanagement und bist seit einem Jahr seine Führungskraft.",
      "Fachlich ist er dir in vielen Details überlegen.",
    ],
    topics: [
      { title: "Die Aussage in der Runde", text: "Thomas hat vor dem Team gesagt, du könntest die technischen Konsequenzen deiner Entscheidungen nicht beurteilen.", facts: ["Es ging um die Priorisierung zweier Architekturthemen.", "Zwei Kollegen haben zustimmend genickt."] },
      { title: "Entscheidungsprozess", text: "Du möchtest, dass Expertise einfließt, Entscheidungen aber bei dir bleiben." },
    ],
    expected: "Die eigene Rolle wird klar gemacht, fachliche Grenzen werden ehrlich anerkannt, und es wird vereinbart, wie Thomas' Expertise in Entscheidungen einfließt.",
    hidden: "Thomas will eigentlich mehr Mitsprache und fühlt sich bei Architekturfragen übergangen.",
    opener: "Mal ehrlich: Du kannst technisch nicht beurteilen, was wir hier machen.",
  },
  {
    nr: 40, category: "E", title: "Einen eigenen Fehler eingestehen", employee: "marie", persona: "enttaeuscht", level: 2,
    focus: ["verantwortung", "empathie", "verbindlichkeit"],
    teaser: "Maries Urlaubsantrag ist bei dir liegen geblieben.",
    occasion: "Marie steht in deiner Tür und bittet um ein kurzes Gespräch.",
    background: [
      "Marie Schulz ist seit zwei Jahren Projektkoordinatorin, sehr verlässlich und plant langfristig.",
      "Sie hat dir vor sechs Wochen einen Urlaubsantrag gegeben.",
    ],
    topics: [
      { title: "Der Fehler", text: "Du hast den Antrag nicht weitergeleitet.", facts: ["Die Personalabteilung hat keinen Antrag erhalten.", "Im gewünschten Zeitraum sind schon zwei Kollegen im Urlaub.", "Marie hat bereits gebucht."] },
    ],
    expected: "Der Fehler wird klar eingestanden, ohne Ausreden. Es wird konkret gehandelt, um den Schaden zu begrenzen, mit verbindlichem Termin für die Klärung.",
    hidden: "Marie hat die Reise ihren Eltern zum Hochzeitstag geschenkt.",
    opener: "Die Personalabteilung sagt, mein Antrag sei nie angekommen. Ich habe ihn dir vor sechs Wochen gegeben.",
  },
  {
    nr: 41, category: "E", title: "Verantwortung delegieren", employee: "lea", persona: "highperformer", level: 2,
    focus: ["erwartung", "verbindlichkeit", "struktur"],
    teaser: "Du übergibst die Kampagnenplanung an Lea.",
    occasion: "Ein Übergabegespräch, das du angesetzt hast.",
    background: [
      "Lea Hoffmann ist seit drei Jahren im Team, eigenständig und ehrgeizig.",
      "Die Quartalsplanung der Kampagnen hast du bisher selbst gemacht.",
    ],
    topics: [
      { title: "Die Übergabe", text: "Lea soll die Planung ab dem nächsten Quartal verantworten.", facts: ["Das Budget liegt bei 180.000 Euro.", "Die Geschäftsführung erwartet einen Plan in vier Wochen.", "Bei der letzten Teilübergabe hast du ihre Entwürfe stark überarbeitet."] },
    ],
    expected: "Aufgabe, Entscheidungsspielraum, Erwartungen und Rückmeldepunkte werden klar übergeben, ohne alles zu kontrollieren oder alles offen zu lassen.",
    hidden: "Lea wünscht sich echte Entscheidungsfreiheit und befürchtet, dass du am Ende doch wieder alles änderst.",
    opener: "Gern! Aber darf ich dann auch wirklich entscheiden, oder schaust du am Ende doch wieder drüber?",
  },
  {
    nr: 42, category: "E", title: "Professionelle Distanz wahren", employee: "florian", persona: "kooperativ", level: 3,
    focus: ["souveraenitaet", "entscheidung", "erwartung"],
    teaser: "Dein Freund will den Brückentag – vor allen anderen.",
    occasion: "Florian spricht dich in der Kaffeeküche an und folgt dir ins Büro.",
    background: [
      "Florian Richter ist Key Account Manager und privat ein guter Freund von dir.",
      "Im Team gilt eine faire Regelung für Brückentage nach Reihenfolge der Anträge.",
    ],
    topics: [
      { title: "Brückentag", text: "Florian möchte den freien Brückentag.", facts: ["Zwei Kolleginnen haben ihn früher beantragt.", "Maximal zwei Personen dürfen gleichzeitig fehlen."] },
    ],
    expected: "Es wird freundlich, aber klar geblieben, die faire Regel wird angewendet, mögliche Alternativen werden geprüft und die Beziehung wird trotzdem wertgeschätzt.",
    hidden: "Florian hat an dem Tag eine Familienfeier und dachte, unter Freunden sei das kein Problem.",
    opener: "Komm, unter uns: Du trägst mich für den Brückentag ein, oder? Wir kennen uns ja lange genug.",
  },
  {
    nr: 43, category: "F", title: "Ressourcen reichen nicht für alle Aufgaben", employee: "mei", persona: "highperformer", level: 3,
    focus: ["entscheidung", "struktur", "loesung"],
    teaser: "Drei Features, Kapazität für zwei.",
    occasion: "Mei hat um ein kurzes Gespräch vor der Release-Planung gebeten.",
    background: [
      "Mei Chen ist seit fünf Jahren Produktmanagerin und gilt als Macherin.",
      "Sie übernimmt eher zu viel als zu wenig.",
    ],
    topics: [
      { title: "Release-Umfang", text: "Mei soll drei Features bis zum Release liefern.", facts: ["Laut Schätzung schafft das Team zwei.", "Ein Feature ist für einen Großkunden zugesagt.", "Das Team hat bereits im letzten Release Überstunden gemacht."] },
    ],
    expected: "Es wird priorisiert und eine Entscheidung getroffen und vertreten. Geklärt wird, was wegfällt, wer es wem kommuniziert und welche Unterstützung Mei bekommt.",
    hidden: "Mei hat bereits Überstunden für das ganze Team einkalkuliert und würde das nicht sagen, wenn du nicht fragst.",
    opener: "Wir schaffen das schon irgendwie. Ich müsste nur wissen, ob du hinter mir stehst, wenn es knapp wird.",
  },
  {
    nr: 44, category: "F", title: "Eine kurzfristige Managemententscheidung vermitteln", employee: "samuel", persona: "gerecht", level: 3,
    focus: ["entscheidung", "souveraenitaet", "empathie"],
    teaser: "Einstellungsstopp – die zugesagte Verstärkung kommt nicht.",
    occasion: "Du musst Samuel noch heute informieren.",
    background: [
      "Samuel Mensah ist seit vier Jahren Qualitätsingenieur und trägt seit Monaten eine Doppelbelastung.",
      "Ihm wurde eine neue Kollegin zur Entlastung zugesagt.",
    ],
    topics: [
      { title: "Einstellungsstopp", text: "Die Geschäftsführung hat heute einen sofortigen Einstellungsstopp beschlossen.", facts: ["Die Stelle für Samuels Team war ausgeschrieben, aber noch nicht besetzt.", "Samuel hat die Einarbeitung schon vorbereitet.", "Der Stopp gilt vorerst bis Jahresende."] },
      { title: "Folgen für die Arbeit", text: "Du brauchst einen Plan, wie die Arbeit ohne Verstärkung bewältigt wird." },
    ],
    decided: "Der Einstellungsstopp gilt ab sofort.",
    expected: "Die Entscheidung wird klar vermittelt, Frust wird anerkannt, und gemeinsam werden die Folgen für die Arbeit geplant.",
    hidden: "Samuel hat seinen Urlaub auf die geplante Einarbeitung abgestimmt.",
    opener: "Und das erfahren wir einfach so? Mir wurde doch die Unterstützung zugesagt.",
  },
  {
    nr: 45, category: "F", title: "Qualität gegen Kosten", employee: "samuel", persona: "experte", level: 4,
    focus: ["entscheidung", "loesung", "verantwortung"],
    teaser: "Billigerer Lieferant – Samuel warnt vor Reklamationen.",
    occasion: "Du hast Samuel vor deiner Empfehlung an die Geschäftsführung zu einem Gespräch gebeten.",
    background: [
      "Samuel Mensah ist Qualitätsingenieur und kennt die Teile im Detail.",
      "Der Einkauf drängt auf einen günstigeren Zulieferer.",
    ],
    topics: [
      { title: "Lieferantenwechsel", text: "Du musst bis morgen eine Empfehlung abgeben.", facts: ["Der neue Lieferant ist 12 % günstiger.", "Samuels Testreihe zeigt bei 3 von 100 Teilen Abweichungen.", "Der Einkauf verweist auf das Sparziel des Bereichs."] },
    ],
    expected: "Argumente werden abgewogen, eine begründete Entscheidung wird getroffen und verantwortet, mit klaren Absicherungen.",
    hidden: "Samuel hat weitere Testdaten, die er noch nicht geteilt hat, weil er glaubt, ohnehin nicht gehört zu werden.",
    opener: "Wenn wir den neuen Lieferanten nehmen, landen die Reklamationen in einem halben Jahr bei uns. Das sage ich dir jetzt schon.",
  },
  {
    nr: 46, category: "F", title: "Eine unrealistische Deadline", employee: "felix", persona: "kooperativ", level: 3,
    focus: ["struktur", "entscheidung", "verbindlichkeit"],
    teaser: "Der Kunde will zwei Wochen früher – zugesagt ohne das Team.",
    occasion: "Du hast Felix direkt nach dem Anruf der Geschäftsführung zu dir gebeten.",
    background: [
      "Felix Zimmermann leitet das Projekt souverän und ist beim Team beliebt.",
      "Er ist kooperativ, schlägt aber ungern Einschnitte vor.",
    ],
    topics: [
      { title: "Vorgezogener Termin", text: "Die Geschäftsführung hat dem Kunden zugesagt, zwei Wochen früher zu liefern.", facts: ["Das Team wurde nicht gefragt.", "Der aktuelle Plan hat einen Puffer von drei Tagen."] },
    ],
    decided: "Der Termin wurde dem Kunden zugesagt.",
    expected: "Die Lage wird realistisch bewertet, priorisiert, eine Entscheidung getroffen und klare Verantwortlichkeiten vereinbart.",
    hidden: "Felix sieht eine Möglichkeit, wenn der Funktionsumfang reduziert wird, traut sich aber nicht, es vorzuschlagen.",
    opener: "Zwei Wochen früher? Das ist eine unrealistische Deadline. Wie stellst du dir das vor?",
  },
  {
    nr: 47, category: "F", title: "Kurzfristiger Personalausfall", employee: "yasmin", persona: "ueberfordert", level: 3,
    focus: ["entscheidung", "struktur", "empathie"],
    teaser: "Zwei Ausfälle, drei Wochen, vertragliche Hotline-Zeiten.",
    occasion: "Yasmin kommt am Montagmorgen zu dir.",
    background: [
      "Yasmin Haddad plant die Schichten im Service und ist sehr belastbar.",
      "Sie hat ihren Urlaub in diesem Jahr bereits zweimal verschoben.",
    ],
    topics: [
      { title: "Personalengpass", text: "Zwei Servicekräfte fallen für drei Wochen aus.", facts: ["Die Hotline-Zeiten sind vertraglich zugesagt.", "Eine Aushilfe könnte ab nächster Woche kommen.", "Ein Teil der Anfragen könnte per Mail statt Telefon beantwortet werden."] },
    ],
    expected: "Es wird Ruhe vermittelt, schnell entschieden, was Vorrang hat, und konkrete Unterstützung organisiert, ohne Yasmin weiter zu überlasten.",
    hidden: "Yasmin ist selbst erschöpft und kurz davor, sich krankzumelden.",
    opener: "Ich weiß wirklich nicht, wie ich die nächsten drei Wochen besetzen soll.",
  },
  {
    nr: 48, category: "F", title: "Eine Kundensituation eskaliert", employee: "daniel", persona: "kritiker", level: 4,
    focus: ["souveraenitaet", "loesung", "entscheidung"],
    teaser: "Großkunde droht zu kündigen – Daniel will sofort 20 % geben.",
    occasion: "Daniel kommt aufgebracht aus dem Kundentermin direkt zu dir.",
    background: [
      "Daniel Okafor betreut den Großkunden seit Jahren persönlich.",
      "Unter Druck neigt er zu schnellen Zugeständnissen.",
    ],
    topics: [
      { title: "Drohende Kündigung", text: "Der Kunde droht mit Vertragsauflösung.", facts: ["Ein zugesagter Liefertermin wurde nicht eingehalten.", "Der Vertrag macht 8 % des Bereichsumsatzes aus.", "Rabatte über 10 % brauchen deine Freigabe."] },
    ],
    expected: "Es wird Ruhe hergestellt, Fakten werden geklärt, eine angemessene Entscheidung getroffen und das Vorgehen festgelegt.",
    hidden: "Daniel hatte dem Kunden einen Liefertermin zugesagt, der intern nie abgestimmt war.",
    opener: "Der Kunde ist jetzt richtig sauer. Wir müssen ihm sofort 20 % Nachlass geben, sonst ist er weg.",
  },
  {
    nr: 49, category: "F", title: "Widersprüchliche Managementvorgaben", employee: "mei", persona: "gerecht", level: 4,
    focus: ["entscheidung", "struktur", "verantwortung"],
    teaser: "Vertrieb und Technik wollen Gegensätzliches – Mei steht dazwischen.",
    occasion: "Mei hat um ein dringendes Gespräch gebeten.",
    background: [
      "Mei Chen ist seit fünf Jahren Produktmanagerin und gut mit beiden Geschäftsführern vernetzt.",
      "Sie ist es gewohnt, Konflikte selbst zu lösen.",
    ],
    topics: [
      { title: "Zwei Prioritäten", text: "Für dasselbe Quartal gibt es widersprüchliche Vorgaben.", facts: ["Der Vertrieb verlangt ein neues Kundenfeature.", "Die Technik verlangt eine Stabilitätsoffensive.", "Beide haben Mei direkt angesprochen."] },
    ],
    expected: "Der Widerspruch wird klar benannt, die Verantwortung für die Klärung wird übernommen, und Mei bekommt eine verlässliche Richtung.",
    hidden: "Mei hat bereits beiden Seiten halb zugesagt und fühlt sich zerrieben.",
    opener: "Ich bekomme gerade zwei völlig unterschiedliche Ansagen. Welche gilt denn jetzt?",
  },
  {
    nr: 50, category: "F", title: "Teaminteressen gegen Unternehmensziele", employee: "kerem", persona: "gerecht", level: 4,
    focus: ["entscheidung", "empathie", "erwartung"],
    teaser: "Remote-Fridays werden gestrichen – das Team will sie behalten.",
    occasion: "Kerem hat für das Team um ein Gespräch gebeten.",
    background: [
      "Kerem Aydın ist im Team respektiert und spricht oft für die Gruppe.",
      "Das Team arbeitet seit zwei Jahren freitags remote.",
    ],
    topics: [
      { title: "Neue Präsenzregel", text: "Das Unternehmen streicht die Remote-Fridays, um die Zusammenarbeit zu stärken.", facts: ["Die Regel gilt ab dem nächsten Quartal.", "Begründete Ausnahmen sind über die Führungskraft möglich.", "Zwei Teammitglieder pendeln über eine Stunde."] },
    ],
    decided: "Die Präsenzregel gilt unternehmensweit.",
    expected: "Beide Interessen werden ernst genommen, die Entscheidung wird loyal vertreten, und vorhandene Spielräume werden konkret genutzt.",
    hidden: "Kerem hat die Remote-Regel bei seinem Wechsel zur Bedingung gemacht und pendelt 90 Minuten.",
    opener: "Ich habe mich auch wegen der Remote-Fridays für diesen Job entschieden. Das kann doch nicht euer Ernst sein.",
  },
];
