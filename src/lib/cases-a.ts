import type { CaseInput } from "./cases";

// A — Mitarbeiterführung (Nr. 05 lives in cases-pilot.ts)
export const CASES_A: CaseInput[] = [
  {
    nr: 1, category: "A", title: "Ein Mitarbeiter möchte kündigen", employee: "jonas", persona: "highperformer", level: 2,
    focus: ["zuhoeren", "empathie", "loesung"],
    teaser: "Gespräch mit Jonas Weber, Softwareentwicklung.",
    occasion:
      "Du leitest ein Entwicklungsteam von neun Personen bei einem Softwareanbieter für Logistikunternehmen. Jonas Weber hat dich gestern am späten Nachmittag per Chat gefragt, ob ihr heute „kurz unter vier Augen“ sprechen könnt. Ein Thema hat er nicht genannt. Du hast euch einen Besprechungsraum für 20 Minuten gebucht.",
    background: [
      "Jonas Weber ist 34 Jahre alt und seit sechs Jahren im Unternehmen. Er kam als Werkstudent, wurde direkt übernommen und gehört heute zu den erfahrensten Entwicklern im Team. Viele Kernkomponenten der Plattform stammen von ihm. Bei kritischen Releases war er bisher derjenige, der abends noch die letzten Fehler gefunden hat, ohne dass man ihn darum bitten musste.",
      "Jonas arbeitet neue Kolleginnen und Kollegen gern ein und ist im Team geschätzt. In Planungsrunden hat er früher oft die Richtung vorgegeben und Architekturvorschläge eingebracht. Im letzten Jahresgespräch hat er gesagt, er wünsche sich „mehr Gestaltungsspielraum“ und wolle „nicht in fünf Jahren noch Tickets abarbeiten“. Konkrete Vereinbarungen habt ihr damals nicht getroffen.",
      "Vor vier Monaten wurde die neu geschaffene Rolle des Technical Lead für die Plattform extern besetzt. Die Entscheidung fiel auf Bereichsebene; du warst an den Auswahlgesprächen beteiligt. Jonas hatte sich nicht beworben, und ihr habt darüber nicht gesprochen.",
    ],
    topics: [
      {
        title: "Veränderungen in den letzten Monaten",
        text: "Seit einigen Wochen wirkt Jonas zurückhaltender. In den letzten beiden Sprint-Planungen hat er kaum eigene Vorschläge gemacht und Aufgaben eher zugewiesen bekommen, als sie sich selbst zu nehmen. Den Architektur-Workshop, den der neue Technical Lead organisiert hat, hat er kurzfristig abgesagt.\n\nZwei Kollegen haben dir unabhängig voneinander erzählt, Jonas führe „wohl Gespräche mit anderen Firmen“. Einer meinte, Jonas habe sich im Kalender mehrfach mittags für „Privattermine“ geblockt. Du hast das bisher nicht angesprochen.",
      },
      {
        title: "Rahmen und Möglichkeiten",
        text: "Jonas' Gehalt liegt im oberen Drittel des internen Bandes für seine Stufe. Gehaltsanpassungen sind erst wieder zur nächsten Runde im März möglich; über Sonderzahlungen entscheidet die Bereichsleitung.\n\nIm nächsten Quartal startet ein neues Projekt zur Erneuerung der Schnittstellenarchitektur. Die fachliche Leitung dieses Projekts ist noch nicht vergeben. Eine Beförderung in eine neue Stufe ist in diesem Jahr nicht mehr vorgesehen.",
      },
    ],
    decided: "Gehaltsanpassungen sind erst zur nächsten Runde im März möglich.",
    expected:
      "Die eigentlichen Gründe werden mit offenen Fragen erkundet, bevor Angebote gemacht werden. Die extern besetzte Rolle und das fehlende Gespräch darüber werden als möglicher Auslöser erkannt und ehrlich angesprochen. Realistische Perspektiven werden aufgezeigt, ohne Unhaltbares zu versprechen; es gibt einen verbindlichen nächsten Schritt mit Termin.",
    hidden:
      "Jonas hat ein schriftliches Angebot einer anderen Firma mit rund 15 % mehr Gehalt und einer Rolle als Lead Developer. Er würde eigentlich lieber bleiben. Am meisten hat ihn getroffen, dass die Technical-Lead-Rolle extern besetzt wurde, ohne dass jemand vorher mit ihm gesprochen hat. Er muss sich bis Ende nächster Woche entscheiden.",
    opener: "Danke, dass du dir Zeit nimmst. Ich mache es kurz: Ich habe ein Angebot von einer anderen Firma vorliegen.",
  },
  {
    nr: 2, category: "A", title: "Ein Mitarbeiter fordert mehr Gehalt", employee: "lea", persona: "gerecht", level: 2,
    focus: ["erwartung", "entscheidung", "souveraenitaet"],
    teaser: "Gespräch mit Lea Hoffmann, Marketing.",
    occasion:
      "Du leitest das Marketing eines Herstellers von Haushaltsgeräten mit einem Team von sechs Personen. Lea Hoffmann hat dir vor zwei Tagen eine Kalendereinladung mit dem Titel „Vergütung“ geschickt. Weitere Informationen enthielt die Einladung nicht. Ihr habt 20 Minuten.",
    background: [
      "Lea Hoffmann ist 29 Jahre alt und seit drei Jahren Marketing Managerin. Sie verantwortet die Kampagnen für die Produktlinien Kaffee und Küche, arbeitet strukturiert und liefert zuverlässig. Im Team gilt sie als jemand, der Dinge offen anspricht und sich für Kolleginnen einsetzt.",
      "Vor einem halben Jahr ist eine Kollegin in Elternzeit gegangen. Lea hat seitdem zusätzlich die Produktlinien Reinigung und Klima übernommen. Du hast das im Teammeeting damals erwähnt und dich bedankt. Eine formale Änderung ihrer Stellenbeschreibung oder Einstufung ist nicht erfolgt.",
      "Euer Verhältnis ist gut und direkt. Lea hat in der Vergangenheit schon mehrfach nach Kriterien für Entscheidungen gefragt, etwa bei der Verteilung von Messeeinsätzen.",
    ],
    topics: [
      {
        title: "Vergütung und Arbeitsumfang",
        text: "Leas Gehalt liegt in der Mitte des Bandes für ihre Stufe. Die jährliche Gehaltsrunde ist vor sechs Wochen abgeschlossen worden. Lea hat dabei eine Erhöhung von 2,5 % erhalten, wie die meisten im Team.\n\nDie Personalabteilung hat dir bestätigt, dass eine Höhergruppierung möglich ist, wenn sich die Aufgaben dauerhaft verändern. Dafür müsste die Stellenbeschreibung angepasst und von der Bereichsleitung freigegeben werden. Unterjährige Gehaltsanpassungen gibt es grundsätzlich nicht.\n\nIn den letzten Wochen ist dir aufgefallen, dass Lea Rückfragen der Produktmanager zu den zusätzlichen Produktlinien langsamer beantwortet als früher. Zwei Kampagnenbriefings kamen jeweils einige Tage später als geplant.",
      },
      {
        title: "Gerüchte im Team",
        text: "Beim Mittagessen hast du vor kurzem mitbekommen, dass im Team über Gehälter gesprochen wurde. Ein Kollege aus dem Produktmarketing, der vor einem Jahr eingestellt wurde, soll „deutlich mehr“ verdienen. Du weißt, dass sein Gehalt tatsächlich höher ist; er wurde mit mehr Berufserfahrung und auf einer anderen Stufe eingestellt.",
      },
    ],
    decided: "Das Budget für Gehaltsanpassungen in diesem Jahr ist vergeben. Die nächste Runde ist im März.",
    expected:
      "Das Anliegen wird ernst genommen und das eigentliche Motiv (Fairness, Anerkennung der Zusatzaufgaben) erfragt. Kriterien und Prozess werden transparent gemacht, die Rahmenbedingung wird klar vertreten, ohne Gehaltsdetails anderer preiszugeben. Es wird ein konkreter Weg vereinbart, etwa zur Anpassung der Stellenbeschreibung und Klärung der Arbeitslast, mit Terminen.",
    hidden:
      "Lea hat erfahren, dass der neue Kollege rund 8.000 Euro im Jahr mehr verdient. Sie fühlt sich vor allem unfair behandelt, weil sie zwei zusätzliche Produktlinien betreut und nie formal anerkannt wurde. Wenn sie merkt, dass sie hingehalten wird, wird sie deutlich und fragt, ob Leistung hier überhaupt zählt.",
    opener: "Ich möchte über mein Gehalt sprechen. Ich mache seit einem halben Jahr deutlich mehr als vorher, und ehrlich gesagt finde ich das nicht mehr fair.",
  },
  {
    nr: 3, category: "A", title: "Ein Mitarbeiter fühlt sich nicht wertgeschätzt", employee: "petra", persona: "enttaeuscht", level: 2,
    focus: ["empathie", "zuhoeren", "verantwortung"],
    teaser: "Gespräch mit Petra Schmitt, Einkauf.",
    occasion:
      "Du leitest den Einkauf eines Maschinenbauunternehmens mit acht Mitarbeitenden. Du hast Petra Schmitt heute Morgen gefragt, ob sie am Nachmittag 20 Minuten Zeit für ein Gespräch hat. Ein Thema hast du nicht genannt.",
    background: [
      "Petra Schmitt ist 54 Jahre alt und seit 25 Jahren im Einkauf. Sie kennt fast jeden Lieferanten persönlich und hat in Lieferengpässen schon oft Lösungen gefunden, bevor andere das Problem überhaupt bemerkt haben. Neue Kollegen fragen sie bei kniffligen Bestellungen um Rat.",
      "Petra arbeitet still und gründlich. In Meetings äußert sie sich selten ungefragt, ist aber zur Stelle, wenn es eng wird. Bisher hast du sie als freundlich, verlässlich und gut gelaunt erlebt.",
      "In den letzten zwölf Monaten hat der Einkauf seine Hauptlieferanten für Normteile umgestellt. Das Projekt lief über ein halbes Jahr und wurde vor drei Wochen erfolgreich abgeschlossen. Die Einsparungen liegen über Plan.",
    ],
    topics: [
      {
        title: "Die Quartalsrunde",
        text: "Vor zwei Wochen hast du in der Quartalsrunde des Bereichs die Ergebnisse der Lieferantenumstellung präsentiert. Du hast dich dabei bei Jana bedankt, einer jüngeren Kollegin, die die Abschlusspräsentation vorbereitet und die Zahlen zusammengestellt hatte. Weitere Namen hast du nicht genannt. Der Bereichsleiter hat Jana anschließend vor allen gelobt.\n\nPetra hat die Runde als Erste verlassen. Seitdem kommt sie nicht mehr zum gemeinsamen Mittagessen des Teams, das sie früher meist organisiert hat. Auf Nachrichten antwortet sie knapp. Gestern hat sie eine Bitte von Jana um Unterstützung mit dem Hinweis abgelehnt, sie habe „genug eigene Arbeit“.\n\nEine Kollegin hat dir gestern im Vorbeigehen gesagt: „Die Umstellung hat doch eigentlich Petra gemacht.“",
      },
      {
        title: "Das Projekt im Rückblick",
        text: "Beim Durchsehen der Projektunterlagen für das Gespräch ist dir aufgefallen, dass die meisten Lieferantenverhandlungen und Rahmenverträge von Petra geführt wurden. In den Protokollen taucht sie bei fast allen Terminen auf. Die Projektleitung lag formal bei dir. Du warst während der heißen Phase für sechs Wochen mit einem anderen Thema beschäftigt und hast das Tagesgeschäft im Projekt kaum verfolgt.",
      },
    ],
    expected:
      "Das eigene Versäumnis wird klar und ohne Ausreden eingeräumt. Die Enttäuschung wird anerkannt, Petras Beitrag konkret gewürdigt. Es wird vereinbart, wie die Anerkennung nachgeholt und Beiträge künftig sichtbar gemacht werden, auch gegenüber dem Bereichsleiter.",
    hidden:
      "Petra hat die Umstellung fast allein gestemmt, oft mit Überstunden. Sie fragt sich, ob ihre Arbeit nach 25 Jahren überhaupt noch gesehen wird, und hat zum ersten Mal überlegt, in Altersteilzeit zu gehen. Sie spricht das Thema nicht von sich aus an.",
    opener: "Du wolltest mich sprechen? Wenn es um die offenen Bestellungen geht, die laufen alle.",
  },
  {
    nr: 4, category: "A", title: "Ein Mitarbeiter möchte Führungskraft werden", employee: "tim", persona: "highperformer", level: 1,
    focus: ["erwartung", "loesung", "verbindlichkeit"],
    teaser: "Gespräch mit Tim Hartmann, Beratung.",
    occasion:
      "Du leitest ein Team von elf Beraterinnen und Beratern in einer mittelgroßen Unternehmensberatung. Tim Hartmann hat dich um ein Entwicklungsgespräch gebeten. Ihr habt 20 Minuten.",
    background: [
      "Tim Hartmann ist 26 Jahre alt und seit einem Jahr als Junior Consultant im Team. Er ist schnell, motiviert und bei Kunden beliebt. Präsentationen übernimmt er gern, und neue Themen packt er oft als Erster an.",
      "Fachlich hat er sich im ersten Jahr gut entwickelt. Sein letztes Feedback aus dem Projekt war überwiegend positiv. Der Projektleiter schrieb, Tim sei „sehr engagiert, manchmal etwas ungeduldig“.",
      "Tim hat in den letzten Monaten zweimal beiläufig gefragt, „wann man hier eigentlich Teamleiter werden kann“. Du hast beide Male geantwortet, dass ihr darüber in Ruhe sprechen solltet.",
    ],
    topics: [
      {
        title: "Erfahrungen aus dem aktuellen Projekt",
        text: "Im laufenden Kundenprojekt hat Tim zweimal Absprachen mit Kollegen kurzfristig geändert, ohne sie vorher einzubeziehen. Einmal hat er einen Workshop-Ablauf umgestellt, den eine Kollegin vorbereitet hatte, weil er „eine bessere Idee“ hatte. Die Kollegin hat sich danach bei dir beschwert.\n\nEin Projekt eigenverantwortlich geleitet hat Tim noch nicht. Disziplinarische Führungserfahrung hat er nicht.",
      },
      {
        title: "Möglichkeiten im Haus",
        text: "Eine Teamleitungsstelle ist derzeit nicht offen und auch für das nächste Jahr nicht geplant. Es gibt ein internes Nachwuchsprogramm für künftige Führungskräfte, für das die Bewerbung im Frühjahr startet. Voraussetzung ist, dass man mindestens ein Projekt oder Teilprojekt eigenverantwortlich geleitet hat.\n\nIm nächsten Quartal beginnt ein kleineres internes Projekt zur Verbesserung der Wissensdatenbank mit drei Beteiligten. Die Leitung ist noch nicht vergeben.",
      },
    ],
    expected:
      "Die Ambition wird anerkannt, Anforderungen an Führung werden ehrlich benannt, einschließlich der beobachteten Situationen im Projekt. Es wird ein konkreter Entwicklungsschritt (z. B. Leitung des internen Projekts, Nachwuchsprogramm) mit Zeitpunkt und Überprüfung vereinbart.",
    hidden:
      "Tim hat ein Gespräch mit einer anderen Beratung geführt, die ihm in einem Jahr eine Teamleitung in Aussicht stellt. Er wäre lieber hier weitergekommen. Kritik nimmt er an, wenn sie konkret und fair ist; pauschale Vertröstungen machen ihn ungeduldig.",
    opener: "Ich will Teamleiter werden. Ich glaube, ich bin bereit dafür, und ich würde gern wissen, wie du das siehst.",
  },
  {
    nr: 6, category: "A", title: "Ein Mitarbeiter fühlt sich überfordert", employee: "marie", persona: "ueberfordert", level: 2,
    focus: ["empathie", "loesung", "entscheidung"],
    teaser: "Gespräch mit Marie Schulz, Projektkoordination.",
    occasion:
      "Du leitest die Projektkoordination eines Ingenieurbüros mit fünf Mitarbeitenden. Nach dem wöchentlichen Projekt-Jour-fixe hast du Marie Schulz gebeten, noch kurz dazubleiben. Ihr habt etwa 20 Minuten.",
    background: [
      "Marie Schulz ist 27 Jahre alt und seit zwei Jahren im Büro. Vor vier Monaten hat sie von der Assistenz in die Projektkoordination gewechselt und vor kurzem die Probezeit in der neuen Rolle beendet. Sie ist gewissenhaft, sehr gut organisiert und bei Auftraggebern beliebt.",
      "Marie sagt selten Nein. Als ein Kollege vor sechs Wochen kurzfristig ausgeschieden ist, hat sie sein Projekt, die Sanierung eines Schulgebäudes, „übergangsweise“ übernommen. Seitdem koordiniert sie drei Projekte gleichzeitig. Eine Rückübergabe war für „in ein paar Wochen“ geplant; einen Termin dafür gibt es nicht.",
      "Seit drei Wochen ist ein neuer Kollege, Ben, im Team. Er ist erfahren und hat derzeit noch Kapazität.",
    ],
    topics: [
      {
        title: "Die letzten Wochen",
        text: "Im Projektbericht dieser Woche stehen zwei Meilensteine, die um einige Tage verfehlt wurden: die Ausschreibungsunterlagen für die Schule und die Terminplanung für ein Bürogebäude. Beides lag in Maries Verantwortung.\n\nIn den Zeiterfassungen der letzten drei Wochen hat Marie mehrere Abende bis nach 21 Uhr gearbeitet. Ein Auftraggeber hat dir gestern gemailt, der letzte Statusbericht sei „etwas dünn“ gewesen. Im Jour fixe eben hat Marie auf deine Frage nach dem Stand der Schule kurz gestockt und dann gesagt, sie „schaue das gleich nach“.",
      },
    ],
    expected:
      "Die Situation wird verstanden, ohne Marie zu beschämen oder ihr die Schuld zuzuschieben. Es wird Sicherheit vermittelt und priorisiert, und eine konkrete Entlastung (z. B. Übergabe eines Projekts an Ben) wird tatsächlich entschieden, mit klaren nächsten Schritten.",
    hidden:
      "Marie hat Angst, als nicht belastbar zu gelten, so kurz nach der Probezeit. Sie würde das dritte Projekt nie von sich aus abgeben wollen und sagt zunächst, es gehe schon. Sie schläft seit Wochen schlecht.",
    opener: "Ich weiß, die Meilensteine … Ich bin gerade einfach an allem gleichzeitig dran.",
  },
  {
    nr: 7, category: "A", title: "Ein Mitarbeiter empfindet Entscheidungen als ungerecht", employee: "kerem", persona: "gerecht", level: 3,
    focus: ["entscheidung", "erwartung", "konflikt"],
    teaser: "Gespräch mit Kerem Aydın, DevOps.",
    occasion:
      "Du leitest das Infrastrukturteam eines Onlinehändlers mit sieben Personen. Kerem Aydın hat dich heute Vormittag direkt nach einer Ankündigung im Teamchat angeschrieben und um ein Gespräch gebeten. Ihr trefft euch jetzt für 20 Minuten.",
    background: [
      "Kerem Aydın ist 35 Jahre alt und seit fünf Jahren DevOps Engineer im Team. Er hat die Cloud-Infrastruktur maßgeblich aufgebaut und ist bei Störungen meist der Erste, der reagiert. Er gilt als sehr zuverlässig.",
      "Kerem achtet stark auf Fairness und Transparenz. In Retrospektiven fragt er häufig nach, warum Entscheidungen so getroffen wurden, und er reagiert empfindlich, wenn Absprachen nicht eingehalten werden.",
      "Im letzten Jahresgespräch hat Kerem gesagt, er wolle sich stärker in Richtung Cloud-Architektur entwickeln und bei größeren Migrationsprojekten dabei sein. Du hast geantwortet, das sei „auf jeden Fall eine gute Richtung“.",
    ],
    topics: [
      {
        title: "Die Projektvergabe",
        text: "Gestern hast du entschieden, dass Lukas das neue Migrationsprojekt für einen der größten Kunden übernimmt. Ausschlaggebend war, dass Lukas diesen Kunden bereits seit zwei Jahren betreut und dessen Systeme kennt. Der Kunde hatte ausdrücklich um eine Person gebeten, „die uns kennt“.\n\nDu wolltest mit Kerem persönlich sprechen, bevor das Team informiert wird. Weil du heute Morgen in einem Termin warst, hat der Projektleiter die Besetzung bereits im Teamchat angekündigt.",
      },
      {
        title: "Weitere Projekte",
        text: "Für das zweite Halbjahr ist eine weitere Migration für einen kleineren Kunden geplant, deren Besetzung noch offen ist. Außerdem soll das Team eine interne Arbeitsgruppe zur Cloud-Architektur aufsetzen.",
      },
    ],
    decided: "Die Projektvergabe an Lukas bleibt bestehen.",
    expected:
      "Die Entscheidung wird transparent begründet und klar vertreten. Der Fehler in der Art der Kommunikation wird eingeräumt, die Enttäuschung anerkannt. Es wird eine faire, konkrete Perspektive vereinbart, ohne die Entscheidung aufzuweichen.",
    hidden:
      "Kerem hat die Aussage aus dem Jahresgespräch als Zusage für das nächste große Cloud-Projekt verstanden. Er fühlt sich übergangen und vor dem Team bloßgestellt. Wenn er merkt, dass die Kriterien fair waren und ernsthaft über seine Entwicklung gesprochen wird, lenkt er ein.",
    opener: "Warum bekommt der Kollege immer die besseren Projekte? Und warum muss ich das im Chat lesen?",
  },
  {
    nr: 8, category: "A", title: "Ein Mitarbeiter zeigt keine Eigeninitiative", employee: "nina", persona: "passiv", level: 1,
    focus: ["erwartung", "zuhoeren", "verbindlichkeit"],
    teaser: "Gespräch mit Nina Wolf, Kundenservice.",
    occasion:
      "Du leitest den Kundenservice eines Energieversorgers mit zwölf Mitarbeitenden. Mit allen im Team führst du zweimal im Jahr ein Feedbackgespräch. Heute ist Nina Wolf an der Reihe. Welche Themen du ansprechen möchtest, weiß sie nicht. Ihr habt 20 Minuten.",
    background: [
      "Nina Wolf ist 28 Jahre alt und seit zwei Jahren im Team. Kundinnen und Kunden schätzen ihre Freundlichkeit, und ihre Bearbeitungsqualität ist gut. Sie hat wenige Beschwerden und hält die Bearbeitungszeiten ein.",
      "Im Team ist Nina beliebt, aber eher still. In Teamrunden spricht sie selten. Aufgaben, die ihr zugewiesen werden, erledigt sie zuverlässig und sorgfältig.",
      "Ihr hattet bisher nur wenige Gespräche unter vier Augen. Das letzte Feedbackgespräch vor einem halben Jahr verlief kurz und ohne besondere Themen.",
    ],
    topics: [
      {
        title: "Arbeitsweise im Alltag",
        text: "Vor drei Wochen ist das Ticketsystem für 40 Minuten ausgefallen. Nina hat in dieser Zeit weiter Anrufe angenommen und Notizen auf Papier gemacht, aber niemanden informiert. Ein Kollege bemerkte den Ausfall erst, als er aus der Pause kam.\n\nIm Teamboard gibt es eine Spalte für Verbesserungsideen. Nina hat dort in zwei Jahren keinen Eintrag gemacht. Die Auswertung der Kundenanfragen zeigt, dass bestimmte Fragen zur Jahresabrechnung bei ihr besonders häufig ankommen. Eine Kollegin hat dafür vor kurzem eine Textvorlage erstellt, die das Team jetzt nutzt.\n\nAufgaben im Teamboard, die niemandem zugewiesen sind, hat Nina seit Monaten nicht selbst übernommen. Sie wartet in der Regel, bis du oder die Schichtleitung sie ihr zuteilen.",
      },
    ],
    expected:
      "Die Beobachtungen werden konkret und ohne Vorwurf beschrieben, die Gründe für die Zurückhaltung werden verstanden. Erwartungen an Eigeninitiative werden klar formuliert und mit kleinen, überprüfbaren ersten Schritten und Rückendeckung vereinbart.",
    hidden:
      "Nina hat in ihrem früheren Job Ärger bekommen, als sie eigenständig eine Kulanzentscheidung getroffen hat, und wurde vor dem Team kritisiert. Seitdem ist sie vorsichtig und wartet lieber auf Anweisungen. Sie erzählt das nur, wenn sie spürt, dass es sicher ist.",
    opener: "Hallo. Du wolltest mich sprechen? Habe ich irgendwas falsch gemacht?",
  },
  {
    nr: 9, category: "A", title: "Ein Mitarbeiter braucht Entwicklungsperspektiven", employee: "anna", persona: "kooperativ", level: 1,
    focus: ["zuhoeren", "loesung", "verbindlichkeit"],
    teaser: "Gespräch mit Anna Becker, Controlling.",
    occasion:
      "Du leitest das Controlling eines Handelsunternehmens mit vier Mitarbeitenden. Im Jahresgespräch vor zwei Wochen hat Anna Becker ein Thema angedeutet, für das die Zeit nicht mehr reichte. Ihr habt dafür heute einen Folgetermin von 20 Minuten vereinbart.",
    background: [
      "Anna Becker ist 36 Jahre alt und seit sieben Jahren Controllerin. Die Monatsabschlüsse laufen bei ihr reibungslos, und ihre Auswertungen sind bei der Geschäftsführung geschätzt. Sie ist genau, zuverlässig und arbeitet sehr selbstständig.",
      "Am Ende des Jahresgesprächs sagte Anna, sie wolle „irgendwie weiterkommen“ und frage sich, „ob das hier noch alles ist“. Als du nachfragen wolltest, war die Zeit um.",
      "Anna hat in den letzten Jahren alle angebotenen Fachschulungen besucht. Gelegentlich unterstützt sie den Vertrieb bei Kalkulationen für Großkunden, was sie nach eigener Aussage „gern macht“.",
    ],
    topics: [
      {
        title: "Möglichkeiten im Unternehmen",
        text: "Der Vertriebsleiter hat dir vor einer Woche erzählt, dass er sich eine feste Ansprechperson im Controlling wünscht, die seine Regionalleiter bei Kalkulationen und Planung begleitet. Eine eigene Stelle dafür gibt es nicht, aber er würde „sofort jemanden nehmen, der das zu 30 % macht“.\n\nFür Weiterbildungen steht pro Person ein Budget von 2.000 Euro im Jahr zur Verfügung, das Anna in diesem Jahr noch nicht genutzt hat. Eine Führungsstelle im Finanzbereich ist derzeit nicht frei; die Leitung der Buchhaltung geht in zwei Jahren in den Ruhestand.\n\nDas Controlling ist mit vier Personen knapp besetzt. Wenn Anna Aufgaben abgibt, müssten diese im Team verteilt werden.",
      },
    ],
    expected:
      "Durch offene Fragen wird herausgefunden, was Anna wirklich will, bevor Lösungen angeboten werden. Realistische Optionen werden besprochen, einschließlich der Auswirkungen auf das Team, und ein konkreter Entwicklungsschritt mit Termin wird vereinbart.",
    hidden:
      "Anna interessiert sich für Business Partnering und möchte näher an die operativen Bereiche. Sie traut sich nicht, das zu fordern, weil sie weiß, wie knapp das Team besetzt ist. Eine Führungsrolle interessiert sie derzeit weniger.",
    opener: "Danke, dass wir das nachholen. Ich bin gern hier, wirklich. Aber ich frage mich langsam, ob ich in fünf Jahren noch dasselbe mache.",
  },
  {
    nr: 10, category: "A", title: "Vom Kollegen zur Führungskraft", employee: "florian", persona: "skeptiker", level: 3,
    focus: ["souveraenitaet", "erwartung", "konflikt"],
    teaser: "Gespräch mit Florian Richter, Key Account Management.",
    occasion:
      "Du leitest seit vier Wochen das Key Account Management eines Industriezulieferers mit sechs Personen. Vorher warst du selbst Key Account Manager in diesem Team. Du hast Florian Richter für heute zu einem Gespräch von 20 Minuten eingeladen, ohne ein Thema zu nennen.",
    background: [
      "Florian Richter ist 41 Jahre alt und seit elf Jahren im Unternehmen. Er betreut drei der fünf größten Kunden und ist dort hoch angesehen. Im Team hat er informell großes Gewicht; viele fragen ihn zuerst, wenn es schwierig wird.",
      "Florian und du habt fünf Jahre lang Schreibtisch an Schreibtisch gearbeitet. Ihr seid privat befreundet, eure Familien kennen sich, und ihr spielt gelegentlich zusammen Tennis.",
      "Die Stelle der Teamleitung war intern ausgeschrieben. Wer sich außer dir beworben hat, weißt du nicht offiziell.",
    ],
    topics: [
      {
        title: "Die ersten vier Wochen",
        text: "In der ersten Teamrunde, die du geleitet hast, hat Florian deine Vorstellung der neuen Quartalsziele mit „Jawohl, Chef“ kommentiert. Einige haben gelacht. Seitdem kommentiert er deine Ansagen im Meeting häufiger ironisch.\n\nZwei Kundenberichte, die alle Key Account Manager bis Monatsende abgeben sollten, hat Florian nicht geliefert. Auf deine Erinnerung per Mail hat er nicht reagiert.\n\nVon deinem Vorgänger, der jetzt im Vertrieb Ausland arbeitet, weißt du, dass Florian ihn letzte Woche angerufen hat, um eine Preisfreigabe für einen Kunden zu klären. Die Freigabe liegt inzwischen in deiner Verantwortung.",
      },
    ],
    expected:
      "Die neue Rolle wird klar und respektvoll eingenommen, die Beziehung wird anerkannt, ohne dass sie die Rolle verwässert. Beobachtungen werden konkret benannt, verbindliche Erwartungen (Berichte, Freigaben, Umgang im Meeting) formuliert und Spielregeln vereinbart.",
    hidden:
      "Florian hatte sich selbst auf die Stelle beworben und fühlt sich übergangen, auch weil er länger im Unternehmen ist. Er hat das nie erwähnt. Wenn du die Freundschaft über die Rolle stellst, testet er weiter die Grenzen; bei klarer, fairer Haltung öffnet er sich.",
    opener: "Na, Chef? Muss ich jetzt einen Termin bei dir buchen, wenn ich was will?",
  },
];
