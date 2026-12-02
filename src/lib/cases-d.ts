import type { CaseInput } from "./cases";

// D — Veränderungsmanagement
export const CASES_D: CaseInput[] = [
  {
    nr: 29, category: "D", title: "Ein neuer Prozess wird abgelehnt", employee: "petra", persona: "resistent", level: 2,
    focus: ["erwartung", "empathie", "entscheidung"],
    teaser: "Gespräch mit Petra Schmitt, Einkauf.",
    occasion:
      "Du leitest den Einkauf eines Maschinenbauunternehmens. Nach der gestrigen Informationsrunde zum neuen Bestellprozess hast du Petra Schmitt für heute zu einem Gespräch von 20 Minuten eingeladen.",
    background: [
      "Petra Schmitt ist 54 Jahre alt und seit 25 Jahren im Einkauf. Den heutigen Bestellablauf mit Formularen, Excel-Listen und persönlichen Absprachen mit Lieferanten hat sie vor vielen Jahren selbst mit aufgebaut.",
      "Petra ist zuverlässig und kennt die Lieferanten wie niemand sonst. Neuerungen gegenüber ist sie oft skeptisch, hat sich aber in der Vergangenheit meist darauf eingelassen, wenn sie den Sinn verstanden hat.",
      "In der Abteilung arbeiten überwiegend jüngere Kolleginnen und Kollegen, die mit digitalen Werkzeugen sehr vertraut sind.",
    ],
    topics: [
      {
        title: "Der neue Bestellprozess",
        text: "Ab dem nächsten Monat werden alle Bestellungen über ein neues Einkaufssystem abgewickelt. Bestellungen per Formular oder Telefon sind dann nicht mehr vorgesehen. Die Geschäftsführung erwartet kürzere Durchlaufzeiten und bessere Auswertungen.\n\nIn der Informationsrunde gestern hat Petra gesagt, sie werde „erst mal weiter wie bisher“ arbeiten, bis das System „wirklich läuft“. An der Schulung vor zwei Wochen hat sie nicht teilgenommen; sie hatte kurzfristig einen Lieferantentermin eingetragen.\n\nFür den Start müssen die Stammdaten von rund 400 Lieferanten im System gepflegt werden. Die Kollegin, die das übernommen hat, kommt nicht weiter, weil viele Informationen nur in Petras Unterlagen stehen.",
      },
    ],
    decided: "Die Einführung des neuen Einkaufssystems zum nächsten Monat ist beschlossen.",
    expected:
      "Die Bedenken werden verstanden, auch die dahinterliegenden Sorgen. Die Entscheidung wird klar vertreten, die Erwartung an die Nutzung formuliert, und Petras Erfahrung wird für die Umsetzung genutzt, mit konkreter Unterstützung beim Einstieg.",
    hidden:
      "Petra hat Angst, mit dem neuen System nicht klarzukommen und vor den Jüngeren schlecht dazustehen. Deshalb hat sie die Schulung gemieden. Eine Einzelschulung oder eine Rolle als Expertin für die Lieferantendaten würde ihr helfen.",
    opener: "Wenn es um gestern geht: Warum sollten wir diesen Prozess überhaupt einführen? Das haben wir schon immer so gemacht, und es hat funktioniert.",
  },
  {
    nr: 30, category: "D", title: "Die Strategie wird infrage gestellt", employee: "mei", persona: "skeptiker", level: 3,
    focus: ["entscheidung", "souveraenitaet", "zuhoeren"],
    teaser: "Gespräch mit Mei Chen, Produktmanagement.",
    occasion:
      "Du leitest das Produktmanagement eines Softwareanbieters für Personalplanung. Nach der gestrigen Strategiepräsentation hat Mei Chen dich um ein Gespräch gebeten. Ihr habt 20 Minuten.",
    background: [
      "Mei Chen ist 33 Jahre alt und seit fünf Jahren Produktmanagerin. Sie ist sehr kundennah, gut vernetzt und kennt viele kleinere Kunden persönlich.",
      "Im letzten Jahr hat Mei ein Konzept für eine vereinfachte Version des Produkts für kleine Betriebe entwickelt. Ein erster Prototyp wurde mit zehn Kunden getestet, die Rückmeldungen waren gut.",
      "Ihr arbeitet seit zwei Jahren zusammen. Mei hat dich bisher als offen für Kritik erlebt.",
    ],
    topics: [
      {
        title: "Die neue Ausrichtung",
        text: "Die Geschäftsführung hat entschieden, das Produkt künftig ausschließlich für Unternehmen ab 500 Mitarbeitenden weiterzuentwickeln. Kleinere Kunden werden weiter betreut, aber nicht mehr aktiv gewonnen. Meis Konzept für kleine Betriebe wird eingestellt.\n\nKleine Kunden machen derzeit rund 20 % des Umsatzes aus, aber über 60 % der Supportanfragen. Die Entscheidung wurde nach einer externen Marktanalyse getroffen.\n\nIn der Präsentation gestern hat Mei vor allen Anwesenden widersprochen und gefragt, ob man „die treuesten Kunden einfach fallen lassen“ wolle. Der Geschäftsführer reagierte knapp. Mehrere Kollegen haben dir danach gesagt, sie fänden Meis Punkt nicht ganz falsch.",
      },
    ],
    decided: "Die neue Ausrichtung ist von der Geschäftsführung beschlossen.",
    expected:
      "Meis Argumente werden gehört und gewürdigt, die Strategie wird verständlich und loyal vertreten. Der öffentliche Widerspruch wird angesprochen, ohne Kritik zu unterbinden, und es wird ein konstruktiver Weg für ihre Kritik und ihre künftige Rolle vereinbart.",
    hidden:
      "Mei fühlt sich in einem Jahr Arbeit entwertet und fürchtet, im Unternehmen keine sichtbare Aufgabe mehr zu haben. Sie überlegt, ob sie zu einem Wettbewerber wechselt, der sich auf kleine Kunden konzentriert.",
    opener: "Danke für den Termin. Ich sehe ehrlich gesagt keinen Sinn in dieser Strategie. Wir verlieren damit unsere treuesten Kunden.",
  },
  {
    nr: 31, category: "D", title: "Ablehnung von künstlicher Intelligenz", employee: "bernd", persona: "resistent", level: 2,
    focus: ["empathie", "erwartung", "loesung"],
    teaser: "Gespräch mit Bernd Krämer, Logistik.",
    occasion:
      "Du leitest die Logistik eines Lebensmittelgroßhändlers mit drei Teams. Vor dem Start einer Pilotphase hast du Bernd Krämer, einen deiner Teamleiter, zu einem Gespräch von 20 Minuten eingeladen.",
    background: [
      "Bernd Krämer ist 58 Jahre alt und seit 22 Jahren in der Logistik, seit zwölf Jahren als Teamleiter der Tourenplanung. Seine Planung gilt im Haus als legendär zuverlässig; Fahrer und Kunden schätzen ihn.",
      "Bernd ist hilfsbereit und pragmatisch. Technik, deren Funktionsweise er nicht nachvollziehen kann, begegnet er mit Misstrauen. Mit der Umstellung auf das aktuelle Lagerverwaltungssystem vor sechs Jahren hat er sich anfangs schwergetan, gilt heute aber als einer der besten Nutzer.",
      "Sein Team aus vier Disponenten orientiert sich stark an ihm.",
    ],
    topics: [
      {
        title: "Das neue Planungstool",
        text: "In vier Wochen startet ein Pilot mit einem KI-gestützten Tool zur Tourenplanung. Es soll Routen vorschlagen, die die Disponenten prüfen und anpassen. Andere Standorte berichten von rund 8 % weniger gefahrenen Kilometern.\n\nIn der Bereichsrunde letzte Woche hat Bernd das Tool als „Spielzeug für Leute, die noch nie einen Lkw gesehen haben“ bezeichnet. Seitdem haben zwei Disponenten aus seinem Team dich gefragt, ob „das wirklich kommen muss“.\n\nFür den Pilot wird pro Team eine Person gesucht, die das Tool testet und Rückmeldungen an den Anbieter gibt. Aus Bernds Team hat sich noch niemand gemeldet.",
      },
    ],
    decided: "Der Pilot mit dem Planungstool startet in vier Wochen.",
    expected:
      "Bernds Bedenken und die dahinterliegenden Sorgen werden ernst genommen, die Entscheidung und der Sinn werden erklärt. Seine Erfahrung wird ausdrücklich gebraucht, und er wird mit einer klaren Rolle für den Pilot gewonnen, ohne dass das Thema verhandelbar wird.",
    hidden:
      "Bernd fürchtet, dass seine Erfahrung entwertet wird und das Tool am Ende sein Team verkleinert. Er hat gehört, dass an einem anderen Standort nach der Einführung eine Dispositionsstelle nicht nachbesetzt wurde.",
    opener: "Hallo. Wenn es um diese KI geht: Ich halte nichts davon. Meine Planung hat in 22 Jahren nie versagt.",
  },
  {
    nr: 32, category: "D", title: "Umstrukturierung erzeugt Widerstand", employee: "yasmin", persona: "kritiker", level: 4,
    focus: ["konflikt", "souveraenitaet", "struktur"],
    teaser: "Gespräch mit Yasmin Haddad, Kundenservice.",
    occasion:
      "Du leitest den Kundenservice eines Telekommunikationsanbieters. Gestern hast du in einer Informationsrunde die Zusammenlegung von zwei Serviceteams angekündigt. Heute Morgen hast du Yasmin Haddad um ein Gespräch von 20 Minuten gebeten.",
    background: [
      "Yasmin Haddad ist 34 Jahre alt und koordiniert seit sechs Jahren eines der beiden Serviceteams mit zehn Personen. Sie ist dort die zentrale Ansprechpartnerin und genießt hohes Vertrauen.",
      "Yasmin ist engagiert und wird emotional, wenn es um ihr Team geht. Sie sagt offen, was sie denkt, auch gegenüber Vorgesetzten.",
      "Die Zusammenlegung wurde von der Bereichsleitung beschlossen, um Schichten flexibler zu besetzen. Du warst an der Ausgestaltung beteiligt.",
    ],
    topics: [
      {
        title: "Die Informationsrunde",
        text: "Als du gestern die neue Struktur vorgestellt hast, ist Yasmin aufgestanden und hat vor allen gesagt: „Ihr entscheidet über unsere Köpfe hinweg, und wir dürfen es dann ausbaden.“ Mehrere Mitarbeitende haben applaudiert. Die Runde endete danach in gedrückter Stimmung.\n\nSeitdem haben dir drei Mitarbeitende aus Yasmins Team geschrieben und gefragt, was die Änderung für ihre Schichten bedeutet.",
      },
      {
        title: "Die neue Struktur",
        text: "In der neuen Struktur gibt es eine gemeinsame Teamleitung für beide Teams, die mit der bisherigen Koordinatorin des anderen Teams besetzt wird. Yasmins Koordinationsrolle entfällt; ihr Gehalt bleibt gleich.\n\nFür Yasmin ist eine neue Rolle im Qualitätsmanagement des Service denkbar, die du gemeinsam mit der Bereichsleitung skizziert hast. Beschlossen ist sie noch nicht. Wie die Schichtpläne im neuen Team aussehen, ist noch offen und soll mit den Mitarbeitenden erarbeitet werden.",
      },
    ],
    decided: "Die Zusammenlegung der beiden Teams ist beschlossen.",
    expected:
      "Der Ärger wird ausgehalten, ohne sich angreifen zu lassen; der Auftritt in der Runde wird angesprochen. Gründe werden erklärt, das Nicht-Verhandelbare klar benannt, und Gestaltungsspielräume (Schichtpläne, mögliche neue Rolle) werden ehrlich und ohne Zusagen, die man nicht halten kann, angeboten.",
    hidden:
      "Yasmin hat erst in der Runde erfahren, dass ihre Rolle wegfällt, und fühlt sich vor ihrem Team gedemütigt. Sie weiß nicht, was danach für sie kommt, und hat Angst um ihre Zukunft im Unternehmen.",
    opener: "Ich weiß, ich war gestern laut. Aber du triffst Entscheidungen ohne uns, und wir erfahren alles als Letzte.",
  },
  {
    nr: 33, category: "D", title: "Angst vor Arbeitsplatzverlust", employee: "nina", persona: "ueberfordert", level: 2,
    focus: ["empathie", "souveraenitaet", "verbindlichkeit"],
    teaser: "Gespräch mit Nina Wolf, Kundenservice.",
    occasion:
      "Du leitest den Kundenservice eines Energieversorgers. Heute Morgen wurde per Rundmail angekündigt, dass im Service ein Chatbot eingeführt wird. Eine Stunde später hat Nina Wolf dich um ein Gespräch gebeten. Ihr habt 20 Minuten.",
    background: [
      "Nina Wolf ist 28 Jahre alt und seit zwei Jahren im Team. Sie ist bei Kundinnen und Kunden sehr beliebt und hat die niedrigste Beschwerdequote im Team.",
      "Nina ist eher ängstlich und braucht Sicherheit. Bei Veränderungen fragt sie oft mehrfach nach.",
      "Die Rundmail war kurz gehalten. Sie kündigte den Chatbot „zur Entlastung des Teams“ an, ohne auf Folgen für die Mitarbeitenden einzugehen.",
    ],
    topics: [
      {
        title: "Was du weißt",
        text: "Der Chatbot soll ab dem Frühjahr Standardanfragen wie Zählerstände und Abschlagsänderungen beantworten, die etwa 40 % des Aufkommens ausmachen. Über personelle Folgen ist nichts entschieden. In der Leitungsrunde wurde gesagt, man wolle „natürliche Fluktuation nutzen“ und Mitarbeitende für komplexere Fälle und die Betreuung von Geschäftskunden weiterbilden. Ein Weiterbildungsprogramm ist in Planung, aber noch nicht beschlossen.\n\nZwei befristete Verträge im Team laufen im Sommer aus. Ob sie verlängert werden, ist offen. Ninas Vertrag ist unbefristet.",
      },
    ],
    expected:
      "Die Sorge wird ernst genommen, und es wird ehrlich über den Wissensstand gesprochen, ohne zu beschwichtigen und ohne Unhaltbares zu versprechen. Es werden konkrete Unterstützung, etwa bei der Weiterbildung, und ein Zeitpunkt für weitere Information vereinbart.",
    hidden:
      "Nina hat gerade mit ihrem Partner eine Wohnung gekauft und schläft seit der Mail schlecht. Sie traut sich kaum zu fragen, ob sie „gut genug“ für komplexere Fälle wäre.",
    opener: "Sag mir bitte ehrlich: Brauchen die mich bald noch?",
  },
  {
    nr: 34, category: "D", title: "Das Team ist veränderungsmüde", employee: "sophie", persona: "demotiviert", level: 3,
    focus: ["empathie", "struktur", "entscheidung"],
    teaser: "Gespräch mit Sophie Lang, UX-Design.",
    occasion:
      "Du leitest den Bereich Produktdesign eines Softwareunternehmens. Sophie Lang hat sich als Sprecherin des Designteams bei dir gemeldet und um ein Gespräch gebeten. Ihr habt 20 Minuten.",
    background: [
      "Sophie Lang ist 31 Jahre alt und seit vier Jahren UX-Designerin. Im Designteam mit fünf Personen ist sie sehr anerkannt und vertritt das Team oft nach außen.",
      "Das Team hat in den letzten zwölf Monaten drei Wechsel des Designwerkzeugs und zwei Reorganisationen erlebt: Erst wurde es den Produktteams zugeordnet, dann wieder zentral zusammengefasst.",
      "Die Arbeitsqualität des Teams ist nach wie vor hoch, Termine werden aber zunehmend knapp gehalten.",
    ],
    topics: [
      {
        title: "Die Stimmung",
        text: "Zwei Designerinnen haben in den letzten Wochen Überstunden angemeldet, um Dateien in das jeweils neue Werkzeug zu übertragen. Die Krankheitstage im Team haben sich im letzten Quartal im Vergleich zum Vorjahr verdoppelt. In der letzten Retrospektive stand auf einem Zettel nur: „Lasst uns einfach mal arbeiten.“",
      },
      {
        title: "Der nächste Wechsel",
        text: "Für den nächsten Monat ist der Wechsel auf ein neues Werkzeug für Designsysteme geplant, das unternehmensweit eingeführt wird. Die IT hat die alte Lizenz zum Jahresende gekündigt. Über den Zeitpunkt des Wechsels für das Designteam kannst du innerhalb der nächsten drei Monate selbst entscheiden. Zusätzlich steht die Überarbeitung der mobilen App an, die viel Kapazität binden wird.",
      },
    ],
    decided: "Der Wechsel auf das neue Werkzeug erfolgt spätestens zum Jahresende.",
    expected:
      "Die Erschöpfung wird anerkannt und nicht kleingeredet. Es wird priorisiert, was wirklich nötig ist, der vorhandene Spielraum beim Zeitpunkt wird genutzt, und gemeinsam wird ein machbares Vorgehen mit Entlastung festgelegt.",
    hidden:
      "Zwei Kolleginnen denken über eine Kündigung nach. Sophie hat versprochen, keine Namen zu nennen. Sie selbst ist erschöpft, will es sich aber nicht anmerken lassen.",
    opener: "Danke, dass du Zeit hast. Ehrlich, wir können nicht mehr. Kaum haben wir uns an etwas gewöhnt, kommt das Nächste.",
  },
  {
    nr: 35, category: "D", title: "Die neue Führungskraft wird nicht akzeptiert", employee: "bernd", persona: "skeptiker", level: 4,
    focus: ["souveraenitaet", "konflikt", "erwartung"],
    teaser: "Gespräch mit Bernd Krämer, Logistik.",
    occasion:
      "Du hast vor einem Monat die Leitung der Logistik eines Lebensmittelgroßhändlers übernommen. Du kommst von einem anderen Standort. Heute hast du Bernd Krämer, einen deiner drei Teamleiter, zu einem Gespräch von 20 Minuten eingeladen.",
    background: [
      "Bernd Krämer ist 58 Jahre alt und seit 22 Jahren im Unternehmen. Er leitet die Tourenplanung und gilt im Bereich als informelle Autorität. Viele fragen bei Problemen zuerst ihn.",
      "Bernd hat in seiner Zeit drei Bereichsleitungen erlebt. Zwei davon haben nach weniger als zwei Jahren das Unternehmen verlassen. Mit deinem direkten Vorgänger, der jetzt den Einkauf leitet, hatte Bernd ein enges Verhältnis.",
      "In deinem ersten Monat hast du vor allem zugehört und Gespräche mit allen Teams geführt.",
    ],
    topics: [
      {
        title: "Die ersten Wochen",
        text: "Mehrere Themen, die in deine Verantwortung fallen, hat Bernd weiterhin direkt mit deinem Vorgänger abgestimmt, etwa eine Änderung der Lieferzeiten für einen Großkunden. Du hast davon erst durch den Kunden erfahren.\n\nZu deinem ersten Workshop mit allen Teamleitungen kam Bernd nicht. Er schrieb kurz vorher, er habe „operativ zu tun“. Letzte Woche hat er eine Schichtplanänderung für das Wochenende umgesetzt, die eigentlich deine Freigabe braucht, ohne Rücksprache.\n\nIn der Kantine hast du gehört, wie Bernd zu einem Kollegen sagte: „Abwarten. Die Bereichsleiter kommen und gehen, wir bleiben.“",
      },
    ],
    expected:
      "Die eigene Rolle wird souverän und ohne Machtgehabe geklärt, Bernds Erfahrung wird ausdrücklich gewürdigt. Die konkreten Vorfälle werden benannt, klare Spielregeln für Abstimmungen und Freigaben werden vereinbart, und der Umgang mit dem Vorgänger wird geregelt.",
    hidden:
      "Bernd glaubt, auch die neue Führungskraft bleibe nicht lange, und will sich nicht auf jemanden einstellen, der bald wieder weg ist. Er wünscht sich eigentlich Verlässlichkeit und mehr Mitsprache.",
    opener: "Ich hab schon drei Chefs kommen und gehen sehen. Nichts für ungut. Was gibt's?",
  },
  {
    nr: 36, category: "D", title: "Bisherige Verantwortung fällt weg", employee: "anna", persona: "enttaeuscht", level: 3,
    focus: ["empathie", "verantwortung", "loesung"],
    teaser: "Gespräch mit Anna Becker, Controlling.",
    occasion:
      "Du leitest das Controlling eines Handelsunternehmens, das zu einem größeren Konzern gehört. Bevor eine Änderung nächste Woche offiziell bekanntgegeben wird, hast du Anna Becker zu einem Gespräch von 20 Minuten eingeladen.",
    background: [
      "Anna Becker ist 36 Jahre alt und seit sieben Jahren Controllerin. Den heutigen Forecast-Prozess, mit dem das Unternehmen monatlich Umsatz und Ergebnis vorausschätzt, hat sie vor fünf Jahren selbst aufgebaut. Die Geschäftsführung nutzt ihn als zentrale Steuerungsgrundlage.",
      "Anna identifiziert sich stark mit ihren Aufgaben. Sie ist zuverlässig und arbeitet sehr selbstständig.",
      "Der Konzern vereinheitlicht seit einem Jahr Prozesse in allen Tochtergesellschaften.",
    ],
    topics: [
      {
        title: "Die Konzernvorgabe",
        text: "Der Konzern hat entschieden, den Forecast aller Tochtergesellschaften künftig in einem zentralen Team zu erstellen. Die Übergabe soll in drei Monaten abgeschlossen sein. Das zentrale Team hat ausdrücklich um Unterstützung bei der Übergabe gebeten, weil es Annas Modell übernehmen möchte.\n\nMit dem Forecast fallen rund 40 % von Annas Arbeitszeit weg. Ihre Stelle ist nicht gefährdet; welche Aufgaben stattdessen dazukommen, ist offen. Denkbar wären etwa die Betreuung des Vertriebs bei Kalkulationen oder der Aufbau eines Kostenstellen-Reportings, das schon lange gewünscht ist.",
      },
    ],
    decided: "Der Forecast wechselt in drei Monaten in das zentrale Konzernteam.",
    expected:
      "Der Verlust wird anerkannt und nicht kleingeredet, die Entscheidung wird erklärt und vertreten. Gemeinsam wird eine neue, sinnvolle Aufgabe entwickelt, die Übergabe wird als wertschätzende Aufgabe gerahmt, und es werden konkrete nächste Schritte vereinbart.",
    hidden:
      "Anna fürchtet, dass ihre Stelle mittelfristig doch wegfällt, wenn weitere Aufgaben zentralisiert werden. Sie ist gekränkt, dass niemand sie vorher nach ihrer Meinung gefragt hat.",
    opener: "Hallo. Du klingst so ernst in der Einladung. Ist was passiert?",
  },
];
