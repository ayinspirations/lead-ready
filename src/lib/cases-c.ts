import type { CaseInput } from "./cases";

// C — Leistungsmanagement (Nr. 27 lives in cases-pilot.ts)
export const CASES_C: CaseInput[] = [
  {
    nr: 21, category: "C", title: "Wiederholt unzureichende Leistung", employee: "tim", persona: "defensiv", level: 3,
    focus: ["erwartung", "konflikt", "verbindlichkeit"],
    teaser: "Gespräch mit Tim Hartmann, Beratung.",
    occasion:
      "Du leitest ein Beratungsteam mit elf Personen. Vor sechs Wochen hast du mit Tim Hartmann über die Qualität seiner Kundenberichte gesprochen. Heute ist das vereinbarte Folgegespräch von 20 Minuten. Tim weiß, dass es um seine Berichte geht.",
    background: [
      "Tim Hartmann ist 26 Jahre alt und seit einem Jahr Junior Consultant. Er startete motiviert, war schnell beim Kunden präsent und ist dort persönlich beliebt.",
      "Im ersten Gespräch vor sechs Wochen hast du ihm drei fehlerhafte Berichte gezeigt. Tim hat sich entschuldigt, gesagt, er habe „zu viel gleichzeitig“ gehabt, und zugesagt, künftig sorgfältiger zu prüfen. Ihr habt vereinbart, dass er jeden Bericht vor dem Versand mit einer Checkliste prüft.",
      "Tim arbeitet in einem Projekt für einen Versicherungskunden, für den er wöchentliche Auswertungen erstellt.",
    ],
    topics: [
      {
        title: "Die letzten sechs Wochen",
        text: "Seit dem ersten Gespräch hat Tim sechs Berichte an den Kunden geschickt. In vier davon waren Zahlen falsch übertragen, in einem stimmte eine Summe nicht. Die Checkliste wurde laut Projektablage bei keinem der Berichte ausgefüllt.\n\nVor zehn Tagen hat sich der Abteilungsleiter des Kunden schriftlich beschwert und gefragt, ob man sich auf die Auswertungen „überhaupt noch verlassen kann“. Ein Kollege aus dem Projekt, Marc, prüft Tims Berichte seitdem vor dem Versand. Marc hat dir gesagt, das koste ihn jede Woche etwa zwei Stunden.\n\nTim kommt seit einigen Wochen oft erst gegen zehn Uhr ins Büro und verlässt es pünktlich. Im Teamkalender hat er donnerstags nachmittags regelmäßig „privat“ eingetragen.",
      },
      {
        title: "Konsequenzen",
        text: "Der Kunde hat signalisiert, dass er bei weiteren Fehlern eine andere Besetzung erwartet. Wenn sich nichts ändert, kann Tim nicht mehr eigenständig an Kunden berichten. Eine formale Abmahnung wäre nach Rücksprache mit der Personalabteilung möglich, ist aber noch nicht vorbereitet.",
      },
    ],
    expected:
      "Die Situation wird konkret und mit Bezug auf die Vereinbarung benannt, die Ursachen werden erfragt, bevor geurteilt wird. Erwartungen und mögliche Konsequenzen werden klar und ruhig formuliert, und es wird ein Plan mit Kontrollterminen vereinbart, der auch das zugrunde liegende Problem berücksichtigt.",
    hidden:
      "Tim schreibt nebenberuflich seine Masterarbeit, Abgabe in sechs Wochen, und schläft kaum. Er hat das niemandem gesagt, weil er Angst hatte, dass das als mangelndes Engagement gilt. Zunächst rechtfertigt er sich mit Arbeitslast.",
    opener: "Ich weiß, es geht um die Berichte. Ich mache ja mein Bestes, mehr kann ich nicht tun.",
  },
  {
    nr: 22, category: "C", title: "Ein wichtiges Projekt verzögert sich", employee: "felix", persona: "ueberfordert", level: 2,
    focus: ["struktur", "loesung", "entscheidung"],
    teaser: "Gespräch mit Felix Zimmermann, Projektleitung.",
    occasion:
      "Du leitest das Projektmanagement eines IT-Dienstleisters. Felix Zimmermann hat dich heute Morgen gebeten, „kurz über das Portal“ zu sprechen. Ihr habt 20 Minuten vor deinem nächsten Termin.",
    background: [
      "Felix Zimmermann ist 31 Jahre alt und seit vier Jahren Projektleiter. Er leitet das Kundenportal für einen Versicherer, sein bisher größtes Projekt mit sechs Entwicklern.",
      "Bislang hat Felix verlässlich geliefert. Er ist beim Kunden geschätzt, kooperativ und arbeitet viel.",
      "Der Go-live des Portals ist für in drei Wochen vertraglich zugesagt. Bei Verzug sieht der Vertrag eine Vertragsstrafe von 2 % pro Woche vor.",
    ],
    topics: [
      {
        title: "Der Projektstatus",
        text: "Der letzte schriftliche Statusbericht von Felix ist zwei Wochen alt und zeigt alle Arbeitspakete auf Grün. Im Ticketsystem siehst du, dass in den letzten zwei Wochen deutlich weniger Aufgaben abgeschlossen wurden als geplant.\n\nAus der Ressourcenplanung weißt du, dass zwei Entwickler aus Felix' Team in den letzten vier Wochen teilweise im Projekt eines anderen Projektleiters ausgeholfen haben, das ebenfalls unter Druck stand. Ob Felix dem zugestimmt hat, weißt du nicht.\n\nDer Kunde hat für morgen um eine Abstimmung zum Go-live gebeten.",
      },
      {
        title: "Spielräume",
        text: "Für die verbleibenden drei Wochen stehen grundsätzlich mehrere Wege offen: ein reduzierter Funktionsumfang zum Go-live mit Nachlieferung, zusätzliche Kapazität aus einem anderen Team oder eine Verschiebung mit dem Kunden. Ein externer Entwickler, der das System kennt, wäre ab nächster Woche verfügbar.",
      },
    ],
    expected:
      "Die Lage wird schnell und strukturiert geklärt, auch die Ursache für den späten Hinweis. Optionen werden bewertet, eine Entscheidung wird getroffen oder ein klarer Entscheidungsweg festgelegt, mit Verantwortlichkeiten für das Kundengespräch morgen.",
    hidden:
      "Felix hat dem Abzug der Entwickler nie zugestimmt, sich aber auch nicht gewehrt, weil er den anderen Projektleiter nicht verärgern wollte. Er sieht selbst, dass ein reduzierter Funktionsumfang machbar wäre, traut sich aber nicht, es vorzuschlagen.",
    opener: "Danke, dass du so schnell Zeit hast. Ganz ehrlich, so wie es aussieht, schaffen wir den Termin nicht.",
  },
  {
    nr: 23, category: "C", title: "Ein schwerwiegender Fehler", employee: "kerem", persona: "verletzt", level: 3,
    focus: ["souveraenitaet", "loesung", "verantwortung"],
    teaser: "Gespräch mit Kerem Aydın, DevOps.",
    occasion:
      "Du leitest das Infrastrukturteam eines Onlinehändlers. Gestern Abend war der Onlineshop vier Stunden nicht erreichbar. Du hast Kerem Aydın heute Morgen um ein Gespräch von 20 Minuten gebeten.",
    background: [
      "Kerem Aydın ist 35 Jahre alt und seit fünf Jahren DevOps Engineer. Er hat in dieser Zeit keinen größeren Fehler verursacht und ist bei Störungen oft der, der sie löst.",
      "Kerem ist sehr gewissenhaft und nimmt Fehler persönlich. Nach kleineren Pannen hat er sich in der Vergangenheit oft mehrfach entschuldigt.",
      "Im Team gilt seit zwei Jahren die Regel, dass jede Änderung an der Produktivumgebung vor dem Deployment von einer zweiten Person geprüft werden muss.",
    ],
    topics: [
      {
        title: "Der Ausfall",
        text: "Gestern gegen 18 Uhr hat Kerem eine Konfigurationsänderung ausgerollt. Kurz danach war der Onlineshop nicht mehr erreichbar. Die Wiederherstellung dauerte bis 22 Uhr; Kerem und zwei Kollegen haben bis Mitternacht gearbeitet.\n\nIm Protokoll ist kein Review für diese Änderung dokumentiert. Der Produktmanager hatte die Änderung am Nachmittag als „dringend für die Rabattaktion morgen“ angefordert. Der Kollege, der normalerweise die Reviews macht, war zu diesem Zeitpunkt bereits im Feierabend.\n\nDer Umsatzausfall wird gerade beziffert, die erste Schätzung liegt bei rund 60.000 Euro. Die Geschäftsführung hat heute Morgen um einen Bericht zu Ursachen und Maßnahmen bis Freitag gebeten.",
      },
    ],
    expected:
      "Der Vorfall wird ruhig aufgearbeitet, ohne zu beschämen oder zu verharmlosen. Ursachen werden gemeinsam geklärt, auch der Druck von außen; die Bedeutung der Review-Regel bleibt klar. Es werden konkrete Maßnahmen gegen Wiederholung und die Zuständigkeit für den Bericht vereinbart.",
    hidden:
      "Der Produktmanager hat Kerem am Telefon gedrängt, die Änderung „jetzt sofort“ auszurollen, und gesagt, er übernehme die Verantwortung. Kerem schämt sich und hat Angst, dass ihm das als grobe Fahrlässigkeit ausgelegt wird.",
    opener: "Ich weiß, es war mein Fehler. Ich habe die ganze Nacht nicht geschlafen.",
  },
  {
    nr: 24, category: "C", title: "Ein Mitarbeiter übernimmt keine Verantwortung", employee: "lukas", persona: "passiv", level: 3,
    focus: ["erwartung", "verantwortung", "verbindlichkeit"],
    teaser: "Gespräch mit Lukas Brandt, Datenanalyse.",
    occasion:
      "Du leitest das Analytics-Team einer Versicherung. Du hast Lukas Brandt für heute zu einem Gespräch von 20 Minuten über das Reporting-Projekt eingeladen.",
    background: [
      "Lukas Brandt ist 30 Jahre alt und seit drei Jahren Data Analyst. Fachlich ist er sehr gut. Bisher hat er vor allem Analysen für andere erstellt, deren Fragestellung klar vorgegeben war.",
      "Vor sechs Wochen hast du ihm das neue Management-Dashboard für den Vorstand übertragen. Es ist seine erste Aufgabe, bei der er Inhalt, Aufbau und Abstimmung selbst verantwortet. Ihr habt vereinbart, dass das Dashboard vor zwei Wochen fertig sein sollte.",
      "In der Auftaktbesprechung hast du ihm gesagt, er habe „freie Hand“, und auf die Wünsche des Vorstands aus einem kurzen Protokoll verwiesen.",
    ],
    topics: [
      {
        title: "Der Stand des Dashboards",
        text: "Ein fertiges Dashboard liegt nicht vor. In den letzten drei Wochen hat Lukas dir elf Nachrichten mit Detailfragen geschickt, etwa zur Farbe von Diagrammen, zur Reihenfolge von Kennzahlen und zur Frage, ob Vorjahreswerte angezeigt werden sollen. Du hast die meisten kurz beantwortet.\n\nEinen Zwischenstand hat Lukas dir bisher nicht gezeigt. Auf deine Nachfrage letzte Woche sagte er, er wolle erst zeigen, „wenn es wirklich passt“.\n\nDer Vorstand hat das Dashboard für seine nächste Sitzung in zehn Tagen auf die Tagesordnung gesetzt. Die Assistenz des Vorstands hat gestern nachgefragt, ob eine Vorabversion möglich ist.",
      },
    ],
    expected:
      "Es wird geklärt, was Verantwortung bei dieser Aufgabe konkret bedeutet, Hindernisse und Unsicherheiten werden verstanden, auch der eigene Anteil an der unklaren Auftragsklärung. Verantwortung wird mit Entscheidungsspielraum und verbindlichen Zwischenschritten übergeben.",
    hidden:
      "Lukas ist unsicher, welche Kennzahlen der Vorstand wirklich will, und hat Angst, nach der misslungenen Präsentation vor einigen Monaten wieder zu scheitern. Er hat einen weitgehend fertigen Entwurf, den er niemandem zeigt.",
    opener: "Ich wollte halt sicher sein, dass es so passt, bevor ich weitermache.",
  },
  {
    nr: 25, category: "C", title: "Vereinbarungen werden nicht eingehalten", employee: "daniel", persona: "dominant", level: 3,
    focus: ["erwartung", "konflikt", "verbindlichkeit"],
    teaser: "Gespräch mit Daniel Okafor, Vertrieb.",
    occasion:
      "Du leitest den Vertrieb Süd eines Medizintechnikherstellers. Nach dem Monatsabschluss hast du Daniel Okafor zu einem Gespräch von 20 Minuten eingeladen. Ein Thema hast du nicht genannt.",
    background: [
      "Daniel Okafor ist 38 Jahre alt und seit neun Jahren im Vertrieb, mit den besten Umsatzzahlen der Region. Er ist selbstbewusst und gewohnt, an seinen Ergebnissen gemessen zu werden.",
      "Seit Jahresbeginn müssen alle Vertriebsmitarbeitenden ihre Kundentermine und Verkaufschancen im CRM pflegen. Die Daten sind Grundlage für die Absatzplanung, nach der die Produktion ihre Kapazitäten plant.",
      "Vor sechs Wochen hast du mit Daniel über fehlende Einträge gesprochen. Er hat zugesagt, seine Kunden bis Monatsende vollständig zu erfassen.",
    ],
    topics: [
      {
        title: "Die Vereinbarung",
        text: "Zum Monatsende waren von Daniels 42 Kunden 9 im CRM gepflegt. Für die anderen fehlen Termine und Verkaufschancen. Es ist das zweite Mal, dass die vereinbarte Frist verstrichen ist.\n\nDie Produktionsplanung hat dich gestern angerufen: Für zwei Gerätetypen sei die Prognose aus der Region Süd „nicht brauchbar“, weil große Teile fehlen. Die anderen sieben im Team haben ihre Daten weitgehend vollständig.\n\nEin jüngerer Kollege hat in der letzten Teamrunde gefragt, warum er das CRM pflegen müsse, „wenn Daniel es auch nicht macht“.",
      },
    ],
    expected:
      "Der wiederholte Bruch der Vereinbarung wird klar angesprochen, ohne dass Umsatzstärke als Gegenargument verfängt. Gründe werden gehört, Konsequenzen und die Wirkung auf Team und Produktion benannt, und eine neue, überprüfbare Vereinbarung mit Zwischenstand wird getroffen.",
    hidden:
      "Daniel hält das CRM für Zeitverschwendung und die Eingabemasken für umständlich. Er hat das nie offen gesagt. Mit einer Assistenz oder einer schnelleren Eingabe per App wäre er bereit, die Daten zu pflegen.",
    opener: "Hi. Wenn es um die Zahlen geht: Monat lief gut, wie immer.",
  },
  {
    nr: 26, category: "C", title: "Ein Kunde ist unzufrieden", employee: "florian", persona: "defensiv", level: 2,
    focus: ["loesung", "zuhoeren", "verantwortung"],
    teaser: "Gespräch mit Florian Richter, Key Account Management.",
    occasion:
      "Du leitest das Key Account Management eines Industriezulieferers. Du hast Florian Richter heute Vormittag kurzfristig um ein Gespräch von 20 Minuten gebeten.",
    background: [
      "Florian Richter ist 41 Jahre alt und seit elf Jahren Key Account Manager. Er betreut die wichtigsten Kunden und hat zu vielen Einkaufsleitern seit Jahren ein enges Verhältnis.",
      "Seit der Umstrukturierung vor einem halben Jahr betreut Florian 14 statt bisher 7 Kunden, weil eine Stelle nicht nachbesetzt wurde.",
      "Florian beschwert sich selten. In Teamrunden sagt er meist, es sei „viel, aber machbar“.",
    ],
    topics: [
      {
        title: "Die Beschwerde",
        text: "Der Einkaufsleiter des größten Kunden hat sich gestern direkt bei der Geschäftsführung beschwert. In seiner Mail schreibt er, Anfragen blieben „regelmäßig über eine Woche liegen“, und ein Angebot für ein Projekt im Wert von rund 300.000 Euro sei erst nach Ablauf der Frist eingegangen. Er überlege, einen zweiten Lieferanten aufzubauen.\n\nIm System siehst du, dass in den letzten acht Wochen drei Anfragen dieses Kunden länger als sieben Tage unbeantwortet waren. Florian hat dich vor zwei Monaten in einer Mail gebeten, ihm für zwei kleinere Kunden Unterstützung zu geben. Du hattest geantwortet, du würdest „schauen, was geht“.\n\nDie Geschäftsführung will bis Freitag wissen, was unternommen wird.",
      },
    ],
    expected:
      "Der Sachverhalt wird geklärt, Florian wird eingebunden, ohne bloßgestellt zu werden, und der eigene Anteil (unbeantwortete Bitte um Unterstützung) wird anerkannt. Es wird ein konkreter Plan zur Rückgewinnung des Kunden und zur Entlastung vereinbart.",
    hidden:
      "Florian ist frustriert, weil er zweimal um Unterstützung gebeten hat, die nie kam. Er ist erschöpft und hat Angst, nach elf Jahren als der Schuldige dazustehen.",
    opener: "Ich nehme an, es geht um die Mail an die Geschäftsführung. Der Kunde ist jetzt richtig sauer. Aber ich kann mich nicht zerteilen.",
  },
  {
    nr: 28, category: "C", title: "Zielvorgaben gelten als unrealistisch", employee: "lea", persona: "skeptiker", level: 3,
    focus: ["entscheidung", "erwartung", "loesung"],
    teaser: "Gespräch mit Lea Hoffmann, Marketing.",
    occasion:
      "Du leitest das Marketing eines Haushaltsgeräteherstellers. Heute führst du mit Lea Hoffmann das Gespräch zur Zielvereinbarung für das neue Jahr. Ihr habt 20 Minuten.",
    background: [
      "Lea Hoffmann ist 29 Jahre alt und seit drei Jahren Marketing Managerin. Sie ist analytisch, meinungsstark und hat ihre Ziele bisher jedes Jahr erreicht.",
      "Lea verantwortet die Gewinnung von Interessenten für die Fachhandelspartner. Im letzten Jahr hat sie 4.200 qualifizierte Kontakte erzielt, bei einem Ziel von 4.000.",
      "In Zielgesprächen fragt Lea erfahrungsgemäß sehr genau nach, wie Ziele zustande kommen.",
    ],
    topics: [
      {
        title: "Das neue Ziel",
        text: "Die Geschäftsführung hat für das neue Jahr ein Ziel von 5.500 qualifizierten Kontakten festgelegt, rund 30 % mehr als im Vorjahr. Das Marketingbudget bleibt unverändert. Die größte Fachmesse, über die Lea im letzten Jahr rund 900 Kontakte gewonnen hat, findet im neuen Jahr nicht statt.\n\nLea wurde vor der Festlegung nicht gefragt. Du selbst hast in der Planungsrunde auf die fehlende Messe hingewiesen; die Geschäftsführung hat geantwortet, man erwarte „neue Ideen“.\n\nFür Weiterbildung und Tests neuer Kanäle gibt es einen kleinen Innovationstopf von 15.000 Euro, über den du entscheiden kannst.",
      },
    ],
    decided: "Das Jahresziel von 5.500 Kontakten ist von der Geschäftsführung festgelegt.",
    expected:
      "Die Bedenken werden ernst genommen und die Daten gehört, das Ziel wird dennoch loyal vertreten. Gemeinsam wird ein realistischer Weg mit Zwischenzielen und konkretem Unterstützungsbedarf erarbeitet; was nicht beeinflussbar ist, wird klar benannt.",
    hidden:
      "Lea hat eine Auswertung, die zeigt, dass ohne Messe realistisch 4.500 Kontakte erreichbar sind. Sie hat aber auch Ideen für zwei neue Kanäle, die sie nur nennt, wenn sie sich ernst genommen fühlt.",
    opener: "Ich habe das Ziel gesehen. Ganz ehrlich: Das ist Fantasie. Das funktioniert in der Praxis nicht.",
  },
];
