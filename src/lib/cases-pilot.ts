import type { CaseInput } from "./cases";

// Long-form briefings (pilot of the detailed style). They replace the short versions with the same number.
export const CASES_PILOT: CaseInput[] = [
  {
    nr: 5, category: "A", title: "Ein Mitarbeiter hat seine Motivation verloren", employee: "samuel", persona: "demotiviert", level: 2,
    focus: ["zuhoeren", "empathie", "verbindlichkeit"],
    teaser: "Gespräch mit Samuel Mensah, Qualitätssicherung.",
    occasion:
      "Du bist Teamleitung der Qualitätssicherung in einem mittelständischen Fertigungsunternehmen und führst gleich ein Mitarbeitergespräch mit Samuel Mensah. Es ist kein Jahres- oder Zielgespräch, sondern ein anlassbezogenes Gespräch über die Zusammenarbeit. Du hast Samuel gestern per Kalendereinladung mit dem Betreff „Austausch“ eingeladen, ohne ihm vorher Themen zu nennen. Für das Gespräch sind etwa 20 Minuten eingeplant.",
    background: [
      "Samuel Mensah ist 32 Jahre alt und seit vier Jahren als Qualitätsingenieur in deinem Team, das aus sieben Personen besteht. Er hat damals direkt nach seinem Masterabschluss angefangen und galt schnell als jemand, der über seine eigentlichen Aufgaben hinausdenkt. In seinem zweiten Jahr hat er ein neues Prüfverfahren für Zulieferteile vorgeschlagen und gemeinsam mit der Produktion eingeführt, das die Reklamationsquote spürbar gesenkt hat. Seitdem schult er neue Kolleginnen und Kollegen in diesem Verfahren.",
      "Im Team ist Samuel beliebt. Er ist hilfsbereit, eher ruhig, aber in Diskussionen sachlich und gut vorbereitet. In den Teamrunden hat er früher regelmäßig eigene Punkte eingebracht, oft mit kleinen Auswertungen, die er nebenbei erstellt hatte. Du selbst hast ihn in deinem letzten Jahresgespräch als „Leistungsträger mit Potenzial für mehr Verantwortung“ beschrieben.",
      "Du leitest das Team seit gut zwei Jahren. Dein Verhältnis zu Samuel hast du bisher als unkompliziert und vertrauensvoll erlebt. Über persönliche Themen habt ihr selten gesprochen.",
    ],
    topics: [
      {
        title: "Beteiligung und Arbeitsweise",
        text: "In den letzten Monaten hat sich einiges verändert, ohne dass es einen erkennbaren Auslöser gab. Bei der Vorbereitung auf das Gespräch bist du deine Notizen und die Teamunterlagen durchgegangen und hast Folgendes festgehalten:",
        facts: [
          "In den letzten fünf wöchentlichen Teamrunden hat Samuel keinen eigenen Tagesordnungspunkt eingebracht. Auf Nachfragen antwortet er knapp. In der letzten Runde hat er die gesamte Zeit über kaum etwas gesagt, obwohl es um ein Thema aus seinem Verantwortungsbereich ging.",
          "Die monatliche Prüfdokumentation für die Zulieferteile, die Samuel verantwortet, kam in den letzten drei Monaten zweimal einige Tage nach dem vereinbarten Termin. Inhaltlich war sie vollständig und korrekt. Früher hat er sie meist vor dem Termin abgegeben.",
          "Ein Schulungstermin für zwei neue Kolleginnen, den Samuel selbst angesetzt hatte, wurde von ihm vor drei Wochen kurzfristig abgesagt. Einen neuen Termin gibt es bislang nicht. Die beiden Kolleginnen haben bei dir nachgefragt, wann die Schulung stattfindet.",
          "In der Kaffeeküche hast du zufällig mitbekommen, wie Samuel zu einem Kollegen sagte: „Hier wird eh nichts geändert.“",
        ],
        after: "Über keinen dieser Punkte hast du mit Samuel bisher gesprochen. Die Veränderungen haben sich eher schleichend ergeben, und du hast sie zunächst nicht weiter beachtet.",
      },
      {
        title: "Die Verbesserungsvorschläge aus dem Frühjahr",
        text: "Im Frühjahr hat Samuel zwei Verbesserungsvorschläge in die Bereichsrunde eingebracht, an der du als Teamleitung teilnimmst: eine automatisierte Auswertung der Prüfprotokolle und eine Änderung der Stichprobengröße bei zwei Lieferanten. Beide Vorschläge wurden von der Bereichsleitung nach kurzer Diskussion abgelehnt, mit dem Hinweis, dass „gerade andere Prioritäten“ gesetzt seien.\n\nDu hattest die Vorschläge damals unterstützt, aber in der Runde nicht weiter darauf bestanden. Samuel hat die Ablehnung von dir per kurzer Nachricht erfahren. Ein ausführliches Gespräch darüber gab es nicht. Inzwischen weißt du, dass die Bereichsleitung die automatisierte Auswertung im nächsten Jahr in einem anderen Werk testen möchte.",
      },
    ],
    expected:
      "Die Beobachtungen werden sachlich und ohne Vorwurf benannt, die Sicht des Mitarbeiters wird mit offenen Fragen erkundet, bevor bewertet wird. Der Zusammenhang mit den abgelehnten Vorschlägen wird erkannt und die eigene Rolle dabei angesprochen. Es werden konkrete Erwartungen (Dokumentation, Schulung) und nächste Schritte mit Nachverfolgung vereinbart.",
    hidden:
      "Samuel hat das Gefühl, dass seine Arbeit keinen Unterschied macht, seit seine Vorschläge ohne Begründung abgelehnt wurden und seine Führungskraft sich nicht für ihn eingesetzt hat. Er hat sich vor zwei Wochen intern auf eine Stelle im Werk Süd beworben. Davon erzählt er nur, wenn er spürt, dass sich jemand ernsthaft für seine Sicht interessiert.",
    opener: "Hallo. Du wolltest mich sprechen? Worum geht's denn?",
  },
  {
    nr: 14, category: "B", title: "Ein Mitarbeiter greift die Führungskraft persönlich an", employee: "stefan", persona: "kritiker", level: 4,
    focus: ["souveraenitaet", "konflikt", "zuhoeren"],
    teaser: "Gespräch mit Stefan Vogel, Fertigungsleitung.",
    occasion:
      "Du bist Leiterin oder Leiter der Produktionsplanung und führst gleich ein Gespräch mit Stefan Vogel, Fertigungsleiter der Frühschicht. Stefan ist dir disziplinarisch unterstellt. Du hast ihn gestern Nachmittag nach einem Vorfall in der Schichtbesprechung gebeten, heute Morgen um 7:30 Uhr in dein Büro zu kommen. Was du ansprechen willst, hast du nicht gesagt. Für das Gespräch sind 20 Minuten eingeplant, danach beginnt seine nächste Besprechung.",
    background: [
      "Stefan Vogel ist 52 Jahre alt und arbeitet seit 19 Jahren im Werk, davon die letzten elf als Fertigungsleiter. Er hat als Maschinenführer angefangen und kennt jede Anlage im Detail. Seine Schicht hat die niedrigsten Ausfallzeiten im Werk, und seine Leute sind ihm gegenüber sehr loyal. Wenn es brennt, ist Stefan derjenige, der am Wochenende ans Telefon geht.",
      "Stefan ist direkt und kann laut werden. Er misstraut Entscheidungen, die „von oben“ kommen, vor allem wenn sie ohne Rücksprache mit der Fertigung getroffen werden. Mit deinem Vorgänger, der selbst aus der Fertigung kam, hatte er ein sehr enges Verhältnis.",
      "Du bist seit acht Monaten in der Rolle und kommst aus der Logistikplanung eines anderen Standorts. Euer Verhältnis war bisher sachlich und eher distanziert. Kritische Punkte hat Stefan bisher meist per Mail oder im Gespräch mit deinem Bereichsleiter angesprochen, nicht mit dir direkt.",
    ],
    topics: [
      {
        title: "Die Schichtbesprechung von gestern",
        text: "Gestern um 14 Uhr war die Übergabebesprechung zwischen Früh- und Spätschicht, an der du ausnahmsweise teilgenommen hast, um eine Planungsänderung zu erläutern. Etwa 15 Mitarbeitende beider Schichten waren anwesend.\n\nAls du die Änderung vorgestellt hattest, unterbrach Stefan dich mit den Worten: „Das ist doch typisch. Da sitzt ein Schreibtischtäter oben und plant, und wir dürfen es ausbaden.“ Einige Mitarbeitende lachten, andere schauten auf den Boden. Du hast in der Situation nicht darauf reagiert und deine Erläuterung zu Ende geführt. Stefan verließ die Besprechung vor dem Ende.\n\nSeit gestern Abend hast du von zwei Seiten gehört, dass „in der Halle über nichts anderes gesprochen wird“. Eine Schichtführerin der Spätschicht hat dich gefragt, ob „das so stehen bleibt“.",
      },
      {
        title: "Die Planungsänderung",
        text: "Am Mittwoch hat der Vertrieb einen Eilauftrag eines Großkunden zugesagt. Um ihn zu erfüllen, musst du die Produktion für die nächsten zwei Wochen umplanen. Für die Frühschicht bedeutet das zwei zusätzliche Samstagsschichten.\n\nDie Entscheidung fiel am Donnerstagnachmittag in einer Runde mit Vertrieb und Bereichsleitung, an der die Fertigung nicht beteiligt war. Stefan hast du am Donnerstagabend per Mail informiert. Er hat nicht geantwortet. Aus der Personalplanung weißt du, dass drei Mitarbeitende seiner Schicht für einen der beiden Samstage bereits Urlaub eingetragen hatten.",
        after: "Die zusätzlichen Samstagsschichten sind mit dem Betriebsrat abgestimmt und notwendig, um den Auftrag zu halten. Wie die Schichten innerhalb der Frühschicht verteilt werden, ist noch offen.",
      },
    ],
    decided: "Die beiden Samstagsschichten finden statt. Der Eilauftrag ist zugesagt.",
    expected:
      "Die Grenze zum persönlichen Angriff wird ruhig und klar gesetzt, ohne zurückzuschlagen. Der sachliche Kern (kurzfristige Information, fehlende Beteiligung) wird gehört und eigene Anteile werden eingeräumt. Die feste Rahmenbedingung bleibt bestehen; es werden Spielräume (Verteilung der Schichten, Urlaube) und eine Vereinbarung über künftige Information und den Umgang vor dem Team getroffen, gegebenenfalls auch, wie die Situation gegenüber der Schicht aufgelöst wird.",
    hidden:
      "Stefan hatte seiner Schicht vor drei Wochen zugesagt, dass es in diesem Quartal keine Samstagsschichten mehr gibt. Er fühlt sich vor seinen Leuten bloßgestellt. Er weiß, dass sein Ton daneben war, wird das aber nur zugeben, wenn er sich in der Sache ernst genommen fühlt.",
    opener: "Ich ahne schon, worum es geht. Aber eins sage ich dir gleich: Ich nehme nichts von dem zurück, was ich in der Sache gesagt habe.",
  },
  {
    nr: 27, category: "C", title: "Leistungsträger mit problematischem Sozialverhalten", employee: "thomas", persona: "experte", level: 4,
    focus: ["konflikt", "erwartung", "entscheidung"],
    teaser: "Gespräch mit Thomas Neumann, IT-Architektur.",
    occasion:
      "Du bist Teamleitung der Plattformentwicklung, zu der zwölf Personen gehören. Gleich führst du ein Gespräch mit Thomas Neumann. Ihr habt einen regelmäßigen Termin alle vier Wochen, in dem es sonst um laufende Projekte geht. Thomas rechnet deshalb mit einem Projekt-Update. Du hast ihm keine anderen Themen angekündigt. Für das Gespräch sind 20 Minuten eingeplant.",
    background: [
      "Thomas Neumann ist 49 Jahre alt und seit 15 Jahren im Unternehmen, seit acht Jahren als IT-Architekt. Er hat große Teile der heutigen Systemlandschaft selbst entworfen und kennt Abhängigkeiten, die nirgends dokumentiert sind. Bei Störungen ist er oft der Einzige, der schnell die Ursache findet. Die Bereichsleitung schätzt ihn sehr, und sein Wort hat in Architekturfragen großes Gewicht.",
      "Thomas arbeitet konzentriert und am liebsten allein. In Meetings ist er sachlich, kann aber ungeduldig werden, wenn andere aus seiner Sicht nicht gut vorbereitet sind. Über sich selbst sagt er gern, er sei „kein Kuschelmensch“.",
      "Seit einem Jahr gehört es zu Thomas' Aufgaben, neue Entwicklerinnen und Entwickler in die Architektur einzuarbeiten. Dafür war ursprünglich etwa ein Tag pro Woche vorgesehen. Seine Projektaufgaben wurden damals nicht reduziert.",
    ],
    topics: [
      {
        title: "Die Situation im Team",
        text: "Im letzten Jahr hat das Team drei Nachwuchskräfte eingestellt, die alle von Thomas eingearbeitet wurden. Die Entwicklung seitdem hast du dir für das Gespräch noch einmal vor Augen geführt:",
        facts: [
          "Zwei der drei haben das Unternehmen inzwischen wieder verlassen, die zweite vor vier Wochen. In beiden Austrittsgesprächen, deren Protokolle dir die Personalabteilung zur Verfügung gestellt hat, wird die Einarbeitung als belastend beschrieben. In einem Protokoll steht wörtlich: „Fragen waren unerwünscht. Man hat sich jedes Mal dumm gefühlt.“",
          "Die dritte Nachwuchskraft, Mira, hat dich letzte Woche um ein Gespräch gebeten und gefragt, ob eine Versetzung in ein anderes Team möglich ist. Auf deine Frage nach dem Grund sagte sie nur, die Zusammenarbeit mit Thomas sei „schwierig“. Mehr wollte sie nicht sagen.",
          "In einem Code-Review, das du dir angesehen hast, kommentierte Thomas einen Pull Request von Mira mit: „Hast du dir das überhaupt durchgelesen, bevor du es hochgeladen hast?“ Der Kommentar ist für das gesamte Team sichtbar.",
          "In Teamrunden stellen die jüngeren Kolleginnen und Kollegen kaum noch Fragen, wenn Thomas anwesend ist. Ein erfahrener Kollege hat dir am Rande gesagt: „Das traut sich bei Thomas keiner mehr.“",
        ],
      },
      {
        title: "Fachliche Leistung und Belastung",
        text: "Fachlich gibt es an Thomas' Arbeit nichts auszusetzen. Die neue Zahlungsplattform, die er im letzten Halbjahr entworfen hat, lief ohne einen einzigen größeren Ausfall an. Die Bereichsleitung hat ihn dafür in der Quartalsrunde ausdrücklich gelobt.\n\nGleichzeitig ist dir aufgefallen, dass Thomas in den letzten Monaten mehrfach abends nach 21 Uhr noch Commits hochgeladen hat. Die geplante Reduzierung seiner Projektaufgaben für die Einarbeitung ist nie umgesetzt worden, weil die Projekte Vorrang hatten. Er hat sich darüber nie bei dir beschwert.",
        after: "Für das nächste Quartal sind zwei weitere Einstellungen genehmigt. Beide Stellen sollen in die Plattformentwicklung, und die Einarbeitung muss jemand übernehmen. Sollten weitere Nachwuchskräfte das Team verlassen, wird die Bereichsleitung die Stellen nach eigener Aussage „neu bewerten“.",
      },
    ],
    expected:
      "Es wird deutlich und ohne Abwertung gemacht, dass Verhalten genauso zählt wie Fachleistung, mit konkreten Beobachtungen statt Pauschalurteilen. Die Belastung durch die nie reduzierten Projektaufgaben wird als eigener Anteil der Führung anerkannt, ohne das Verhalten zu entschuldigen. Es werden verbindliche Erwartungen an den Umgang, eine realistische Lösung für die Einarbeitung und mögliche Konsequenzen sowie ein Folgetermin vereinbart.",
    hidden:
      "Thomas empfindet das Einarbeiten als zusätzliche Last, für die er weder Zeit noch Anerkennung bekommt. Er weiß, dass er unter Druck schroff wird, und es ist ihm unangenehm, dass zwei Leute gegangen sind. Das sagt er aber nur, wenn er merkt, dass seine Belastung ernst genommen wird und er nicht einfach als Problem dargestellt wird.",
    opener: "Hi. Ich hab die Zahlen zur Plattform dabei, falls du die sehen willst. Oder geht's heute um was anderes?",
  },
];
