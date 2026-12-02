import type { CaseInput } from "./cases";

// E — Selbstverständnis als Führungskraft
export const CASES_E: CaseInput[] = [
  {
    nr: 37, category: "E", title: "Eine eigene Entscheidung vertreten", employee: "daniel", persona: "dominant", level: 3,
    focus: ["entscheidung", "souveraenitaet", "konflikt"],
    teaser: "Gespräch mit Daniel Okafor, Vertrieb.",
    occasion:
      "Du leitest den Vertrieb Süd eines Medizintechnikherstellers. Daniel Okafor hat sich direkt nach der heutigen Teamrunde einen Termin bei dir geholt. Ihr habt 20 Minuten.",
    background: [
      "Daniel Okafor ist 38 Jahre alt und der umsatzstärkste Vertriebsmitarbeiter der Region. Er ist es gewohnt, Spielräume bei Konditionen selbst zu nutzen, und hat damit viele Abschlüsse erzielt.",
      "Daniel ist selbstbewusst und vertritt seine Positionen mit Nachdruck. In der Vergangenheit hat er Entscheidungen, die er nicht teilte, gelegentlich direkt bei der Geschäftsführung angesprochen.",
      "Du leitest das Team seit einem Jahr und hast die Region mit dem Auftrag übernommen, die Profitabilität zu verbessern.",
    ],
    topics: [
      {
        title: "Die neue Freigaberegel",
        text: "Vor zwei Wochen hast du festgelegt, dass Rabatte über 10 % künftig von dir freigegeben werden müssen. Bisher durften Vertriebsmitarbeitende bis 20 % selbst entscheiden.\n\nHintergrund: Die durchschnittliche Marge der Region ist im letzten Jahr um drei Prozentpunkte gesunken. Zwei Großaufträge mit Rabatten über 15 % waren nach Abzug von Service- und Logistikkosten am Ende defizitär. Beide stammten aus Daniels Kundenkreis. Die Geschäftsführung hat deine Entscheidung ausdrücklich unterstützt.\n\nIn der Teamrunde heute hat Daniel die Regel als „Misstrauensvotum gegen alle, die hier Umsatz machen“ bezeichnet. Zwei Kollegen haben genickt. Du hast angeboten, das im Einzelgespräch zu klären.",
      },
    ],
    decided: "Die Freigaberegel für Rabatte über 10 % bleibt bestehen.",
    expected:
      "Die Entscheidung wird ruhig begründet und vertreten, Einwände werden ernsthaft geprüft. Für konkrete Fälle wird ein Weg innerhalb der Regel angeboten (z. B. schnelle Freigabe), ohne die Regel aufzuweichen und ohne arrogant zu wirken.",
    hidden:
      "Daniel steht kurz vor dem Abschluss mit einer Klinikgruppe, der 15 % Rabatt braucht, und fürchtet, dass die Freigabe zu lange dauert. Er sieht die Regel als persönlichen Angriff, weil die zwei defizitären Aufträge seine waren.",
    opener: "Die Entscheidung war falsch. Damit verlieren wir Deals, und das weißt du auch.",
  },
  {
    nr: 38, category: "E", title: "Persönliche Kritik erhalten", employee: "sophie", persona: "kooperativ", level: 2,
    focus: ["zuhoeren", "souveraenitaet", "verantwortung"],
    teaser: "Gespräch mit Sophie Lang, UX-Design.",
    occasion:
      "Du leitest ein Produktteam aus Design und Entwicklung mit acht Personen. Sophie Lang hat dich um ein Gespräch gebeten und dazugeschrieben, sie wolle dir „ein ehrliches Feedback“ geben. Ihr habt 20 Minuten.",
    background: [
      "Sophie Lang ist 31 Jahre alt und seit vier Jahren UX-Designerin im Team. Sie genießt hohes Vertrauen bei Kolleginnen und Kollegen und wird oft um Rat gefragt.",
      "Sophie hat dir gegenüber bisher selten Kritik geäußert. Ihr habt ein gutes, kollegiales Verhältnis.",
      "Du leitest das Team seit eineinhalb Jahren. Im letzten Quartal stand das Team unter hohem Termindruck wegen eines großen Kundenprojekts.",
    ],
    topics: [
      {
        title: "Die letzten Wochen aus deiner Sicht",
        text: "Du weißt nicht genau, worum es gehen wird. Beim Nachdenken fallen dir einige Dinge ein: In den letzten drei Retrospektiven wurden kaum Gegenvorschläge gemacht, obwohl es früher lebhafte Diskussionen gab. Unter Zeitdruck hast du zwei größere Entscheidungen, die Priorisierung des Release-Umfangs und die Verschiebung eines Features, kurzfristig selbst getroffen und im Meeting nur noch bekanntgegeben. Bei einer Designbesprechung hast du einen Entwurf von Sophie vor dem Kunden selbst umgezeichnet, um Zeit zu sparen.",
      },
    ],
    expected:
      "Die Kritik wird offen angenommen, es wird nachgefragt statt gerechtfertigt, und die Offenheit wird gewürdigt. Es wird konkret vereinbart, was sich ändert, und wie das Team künftig Rückmeldung geben kann, ohne dass Sophie als Überbringerin exponiert wird.",
    hidden:
      "Sophie spricht für mehrere im Team, die sich nicht trauen, es selbst zu sagen. Das Team empfindet, dass du Entscheidungen vorwegnimmst und Beiträge übergehst. Wenn du dich rechtfertigst, zieht Sophie sich zurück und sagt „war nur ein Gedanke“.",
    opener: "Danke, dass du dir Zeit nimmst. Ich würde dir gern etwas Ehrliches sagen, auch wenn es mir nicht leichtfällt.",
  },
  {
    nr: 39, category: "E", title: "Fachkompetenz wird infrage gestellt", employee: "thomas", persona: "experte", level: 3,
    focus: ["souveraenitaet", "verantwortung", "struktur"],
    teaser: "Gespräch mit Thomas Neumann, IT-Architektur.",
    occasion:
      "Du leitest die IT-Entwicklung eines Versicherers mit 14 Personen. Nach der gestrigen Architekturrunde hast du Thomas Neumann zu einem Gespräch von 20 Minuten eingeladen.",
    background: [
      "Thomas Neumann ist 49 Jahre alt und seit 15 Jahren IT-Architekt. Fachlich ist er in vielen Details deutlich tiefer drin als du.",
      "Du kommst aus dem Projektmanagement und leitest den Bereich seit einem Jahr. Deine Stärken liegen in Planung, Priorisierung und der Abstimmung mit den Fachbereichen.",
      "Architekturentscheidungen werden in einer wöchentlichen Runde vorbereitet; die Priorisierung zwischen konkurrierenden Vorhaben liegt bei dir.",
    ],
    topics: [
      {
        title: "Die Architekturrunde",
        text: "In der gestrigen Runde ging es um die Frage, ob zuerst die Erneuerung der Schadensdatenbank oder die neue Schnittstelle für Vergleichsportale umgesetzt wird. Du hast dich für die Schnittstelle entschieden, weil der Vertrieb sie für das Neugeschäft dringend braucht.\n\nThomas sagte daraufhin vor allen sieben Anwesenden: „Du kannst die technischen Konsequenzen dieser Entscheidung gar nicht beurteilen.“ Zwei Kollegen nickten. Du hast die Runde beendet und gesagt, ihr würdet das bilateral klären.\n\nThomas hatte vor der Runde eine Mail mit technischen Argumenten für die Datenbank geschickt, die du nur überflogen hattest.",
      },
    ],
    expected:
      "Die eigene Rolle wird klar und ohne Kränkung gemacht, fachliche Grenzen werden ehrlich anerkannt. Der Ton in der Runde wird angesprochen, Thomas' Argumente werden ernsthaft geprüft, und es wird vereinbart, wie seine Expertise künftig in Entscheidungen einfließt.",
    hidden:
      "Thomas hat in seiner Mail auf ein Risiko hingewiesen: Die alte Datenbank wird vom Hersteller in acht Monaten nicht mehr unterstützt. Er fühlt sich bei Architekturfragen übergangen und will eigentlich mehr Mitsprache, nicht die Entscheidung selbst.",
    opener: "Mal ehrlich: Du kannst technisch nicht beurteilen, was wir hier machen. Das habe ich gestern gemeint, und das meine ich auch heute.",
  },
  {
    nr: 40, category: "E", title: "Einen eigenen Fehler eingestehen", employee: "marie", persona: "enttaeuscht", level: 2,
    focus: ["verantwortung", "empathie", "verbindlichkeit"],
    teaser: "Gespräch mit Marie Schulz, Projektkoordination.",
    occasion:
      "Du leitest die Projektkoordination eines Ingenieurbüros. Marie Schulz steht in deiner Tür und bittet um ein kurzes Gespräch. Du hast 20 Minuten bis zu deinem nächsten Termin.",
    background: [
      "Marie Schulz ist 27 Jahre alt und seit zwei Jahren im Büro, seit einigen Monaten als Projektkoordinatorin. Sie plant langfristig, ist sehr verlässlich und hat in den letzten Wochen viele Überstunden gemacht.",
      "Urlaubsanträge werden im Büro auf Papier bei der Führungskraft abgegeben, die sie unterschreibt und an die Personalabteilung weiterleitet.",
      "Vor sechs Wochen, in einer hektischen Woche, hat Marie dir ihren Urlaubsantrag für drei Wochen im Frühjahr gegeben.",
    ],
    topics: [
      {
        title: "Der Urlaubsantrag",
        text: "Die Personalabteilung hat Marie heute mitgeteilt, dass kein Antrag eingegangen ist. Im gewünschten Zeitraum haben inzwischen zwei Kollegen Urlaub genehmigt bekommen. Laut Bürorichtlinie dürfen höchstens zwei Personen aus der Projektkoordination gleichzeitig abwesend sein.\n\nBeim Blick in deine Ablage findest du den Antrag, unterschrieben, aber nie weitergeleitet.\n\nDu weißt, dass einer der beiden Kollegen seinen Urlaub flexibel planen kann; der andere hat eine Hochzeit im Ausland. Über Ausnahmen von der Richtlinie entscheidet die Büroleitung.",
      },
    ],
    expected:
      "Der Fehler wird klar und ohne Ausreden eingestanden. Es wird konkret gehandelt, um den Schaden zu begrenzen, mit verbindlicher Zusage, wer was bis wann klärt, ohne den Kollegen über ihre Köpfe hinweg etwas zuzumuten.",
    hidden:
      "Marie hat die Reise ihren Eltern zum 30. Hochzeitstag geschenkt und bereits gebucht. Sie ist wütend, aber vor allem enttäuscht, weil sie sich auf dich verlassen hat. Ausreden machen es schlimmer.",
    opener: "Hast du kurz Zeit? Die Personalabteilung sagt, mein Urlaubsantrag sei nie angekommen. Ich habe ihn dir vor sechs Wochen gegeben.",
  },
  {
    nr: 41, category: "E", title: "Verantwortung delegieren", employee: "lea", persona: "highperformer", level: 2,
    focus: ["erwartung", "verbindlichkeit", "struktur"],
    teaser: "Gespräch mit Lea Hoffmann, Marketing.",
    occasion:
      "Du leitest das Marketing eines Haushaltsgeräteherstellers. Heute führst du ein Übergabegespräch mit Lea Hoffmann. Ihr habt 20 Minuten.",
    background: [
      "Lea Hoffmann ist 29 Jahre alt und seit drei Jahren Marketing Managerin. Sie ist eigenständig, ehrgeizig und hat im letzten Jahr mehrere Kampagnen selbst verantwortet.",
      "Die Quartalsplanung aller Kampagnen hast du bisher selbst gemacht. Durch neue Aufgaben in der Bereichsleitung hast du dafür künftig keine Zeit mehr.",
      "Im letzten Herbst hast du Lea die Planung einer einzelnen Kampagne übertragen. Ihren Entwurf hast du anschließend an vielen Stellen überarbeitet, ohne das vorher mit ihr zu besprechen.",
    ],
    topics: [
      {
        title: "Die Quartalsplanung",
        text: "Ab dem nächsten Quartal soll Lea die gesamte Kampagnenplanung verantworten. Das Budget liegt bei 180.000 Euro pro Quartal. Die Geschäftsführung erwartet den Plan für das nächste Quartal in vier Wochen.\n\nDie Planung berührt die Interessen von vier Produktmanagern, die jeweils mehr Budget für ihre Produkte wollen. Bisher hast du diese Konflikte selbst entschieden. Über Ausgaben über 20.000 Euro für einzelne Maßnahmen entscheidet laut Richtlinie die Bereichsleitung, also du.",
      },
    ],
    expected:
      "Aufgabe, Ziel, Entscheidungsspielraum und Grenzen werden klar übergeben, ebenso Rückmeldepunkte und Unterstützung bei Konflikten mit den Produktmanagern. Das frühere Überarbeiten wird angesprochen, und es wird vereinbart, wie Rückmeldung künftig läuft, ohne alles zu kontrollieren oder alles offen zu lassen.",
    hidden:
      "Lea wünscht sich echte Entscheidungsfreiheit und hat Sorge, dass du am Ende doch wieder alles änderst, wie im Herbst. Sie fragt das direkt.",
    opener: "Gern, ich freue mich! Aber darf ich dann auch wirklich entscheiden, oder schaust du am Ende doch wieder drüber?",
  },
  {
    nr: 42, category: "E", title: "Professionelle Distanz wahren", employee: "florian", persona: "kooperativ", level: 3,
    focus: ["souveraenitaet", "entscheidung", "erwartung"],
    teaser: "Gespräch mit Florian Richter, Key Account Management.",
    occasion:
      "Du leitest das Key Account Management eines Industriezulieferers. Florian Richter hat dich eben in der Kaffeeküche angesprochen und ist dir ins Büro gefolgt. Ihr habt etwa 20 Minuten.",
    background: [
      "Florian Richter ist 41 Jahre alt und Key Account Manager. Ihr seid seit vielen Jahren privat befreundet; vor deiner Beförderung wart ihr Kollegen.",
      "Im Team gilt eine Regel für Brückentage: Anträge werden nach Eingangsreihenfolge berücksichtigt, und es dürfen höchstens zwei der sechs Key Account Manager gleichzeitig fehlen.",
      "Seit deiner Beförderung achtet das Team sehr genau darauf, ob du Florian bevorzugst. Ein Kollege hat vor kurzem halb im Scherz gesagt, Florian habe „ja jetzt einen direkten Draht“.",
    ],
    topics: [
      {
        title: "Der Brückentag",
        text: "Für den Brückentag nach Himmelfahrt haben zwei Kolleginnen bereits vor drei Wochen Urlaub beantragt und genehmigt bekommen. Florian hat noch keinen Antrag gestellt.\n\nAm Brückentag ist ein Kundentermin mit einem Großkunden geplant, den einer der Anwesenden übernehmen muss. Florian betreut diesen Kunden nicht.",
      },
    ],
    expected:
      "Es wird freundlich, aber klar geblieben, die Regel wird fair angewendet. Mögliche Alternativen werden ehrlich geprüft (z. B. Tausch mit Einverständnis der Kolleginnen), ohne Sonderbehandlung, und die Freundschaft wird gewürdigt, ohne dass sie die Rolle bestimmt.",
    hidden:
      "Florian hat an dem Tag die Taufe seiner Nichte, bei der er Pate ist. Er dachte, unter Freunden sei das kein Problem, und ist gekränkt, wenn er formal abgewiesen wird. Bei echtem Interesse erzählt er den Anlass.",
    opener: "Komm, unter uns: Du trägst mich für den Brückentag ein, oder? Wir kennen uns ja lange genug.",
  },
];
