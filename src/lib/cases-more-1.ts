// Additional context for the long-form briefings (Nr. 01–25): more background and observations,
// still neutral. Merged into the cases in cases.ts.
export type CaseExtra = { background?: string[]; facts?: string[]; after?: string };

export const EXTRA_1: Record<number, CaseExtra> = {
  1: {
    background: [
      "In den Monaten nach der Besetzung hat Jonas weiterhin zuverlässig geliefert. In der letzten Mitarbeiterbefragung, die anonym ausgewertet wird, hat dein Team bei der Frage „Ich sehe für mich eine Perspektive im Unternehmen“ deutlich schlechter abgeschnitten als im Vorjahr.",
    ],
    after:
      "Der neue Technical Lead hat dir vor zwei Wochen gesagt, Jonas sei „fachlich der Wichtigste im Team“, halte sich in Abstimmungen mit ihm aber auffällig zurück. Er hat dich gefragt, ob es zwischen ihm und Jonas „ein Problem“ gebe. Du hast geantwortet, das wisse du nicht.\n\nIm Kalender von Jonas ist für den Freitag der nächsten Woche ein ganztägiger Termin mit dem Titel „Urlaub“ eingetragen, der erst gestern hinzugekommen ist.",
  },
  2: {
    background: [
      "Leas Kampagnen für die Kaffeemaschinen haben im letzten Jahr die Absatzziele übertroffen; der Vertriebsleiter hat sie dafür in einer Mail an den gesamten Bereich gelobt. Für die zusätzlichen Produktlinien hat Lea im ersten Monat einen eigenen Jahresplan erstellt, den du ohne Änderungen übernommen hast.",
    ],
    after:
      "Im letzten Teammeeting hat Lea beiläufig gefragt, nach welchen Kriterien eigentlich Einstufungen vergeben werden. Du hast auf die Personalabteilung verwiesen.\n\nDie Kollegin in Elternzeit kehrt voraussichtlich in acht Monaten zurück, zunächst in Teilzeit mit 60 %. Ob sie ihre bisherigen Produktlinien vollständig zurückübernimmt, ist nicht entschieden.",
  },
  3: {
    background: [
      "Vor zwei Jahren hat Petra in einer Phase mit Lieferengpässen über Wochen täglich mit Lieferanten telefoniert und so einen Produktionsstopp verhindert. Damals gab es eine kleine Prämie und ein Dankeschön der Geschäftsführung. Petra hat dir später erzählt, ihr sei die persönliche Anerkennung wichtiger gewesen als das Geld.",
    ],
    after:
      "Jana, die in der Runde gelobt wurde, hat dich gestern gefragt, ob sie Petra etwas getan habe. Sie wirkte verunsichert. Für nächsten Monat ist ein Workshop mit dem Bereichsleiter geplant, in dem die Erfahrungen aus dem Projekt für künftige Lieferantenwechsel aufbereitet werden sollen. Wer ihn vorbereitet, ist noch offen.",
  },
  4: {
    background: [
      "Kunden loben Tims Präsentationen. Im letzten Projekt hat er einen Workshop mit 20 Teilnehmenden souverän moderiert, als der Projektleiter kurzfristig ausfiel. Gleichzeitig hat er in der Zeiterfassung im letzten Quartal zweimal interne Termine kurzfristig abgesagt, um sich auf Kundentermine zu konzentrieren, darunter ein Mentoring-Gespräch mit einer neuen Kollegin.",
    ],
    after:
      "Zwei erfahrene Kollegen im Team haben sich im letzten Jahr ebenfalls für das Nachwuchsprogramm interessiert. Einer davon hat bereits zwei Teilprojekte geleitet.\n\nDie Kollegin, deren Workshop-Ablauf Tim umgestellt hat, arbeitet im nächsten Projekt wieder mit ihm zusammen. Sie hat dich gefragt, ob die Rollen dort „klar geregelt“ werden.",
  },
  6: {
    background: [
      "Marie hat in ihrer Zeit als Assistenz die Ablagestruktur des Büros neu aufgebaut, die heute alle nutzen. Auftraggeber schätzen, dass sie Rückfragen schnell beantwortet. In ihrer Probezeitbeurteilung hast du geschrieben: „Sehr zuverlässig, sollte lernen, Aufgaben abzugeben.“",
    ],
    facts: [
      "Ben hat dich letzte Woche gefragt, ob er „irgendwo mithelfen“ könne. Er sei mit seinen Aufgaben gut im Plan.",
      "Die Schule ist das Projekt mit dem engsten Zeitplan. Die Ausschreibung muss in zwei Wochen veröffentlicht werden, sonst verschiebt sich der Baubeginn um ein halbes Jahr.",
    ],
    after:
      "In der Teambesprechung vor drei Wochen hattest du Marie gefragt, ob sie mit drei Projekten klarkomme. Sie hatte gesagt: „Klar, ist halt gerade viel.“ Du hast das nicht weiter verfolgt.",
  },
  7: {
    background: [
      "Lukas, der das Projekt bekommen hat, ist seit drei Jahren im Team und hat vergleichbare Migrationen noch nicht geleitet. Er hat aber den Kunden in der Vergangenheit bei zwei Störungen sehr gut betreut. Kerem hat im letzten Jahr eine interne Migration fast allein umgesetzt, die reibungslos verlief.",
    ],
    after:
      "Nach der Ankündigung im Chat haben zwei Teammitglieder Kerem eine private Nachricht geschrieben. Einer davon hat dich gefragt, ob „das mit den Projekten jetzt immer so läuft“.\n\nFür das Migrationsprojekt wird ein zweiter Engineer gebraucht, der Lukas für einige Wochen unterstützt. Diese Besetzung ist noch offen.",
  },
  8: {
    background: [
      "Nina hat sich vor einem Jahr freiwillig für eine Schulung zum neuen Tarifsystem gemeldet und sie mit sehr gutem Ergebnis abgeschlossen. Kolleginnen fragen sie seitdem oft bei Tariffragen um Rat, was sie gern beantwortet, aber nur, wenn sie direkt gefragt wird.",
    ],
    after:
      "Die Schichtleitung hat dir gesagt, Nina sei „pflegeleicht“ und mache „nie Ärger“. Eine Kollegin meinte dagegen, Nina wisse oft die Lösung für ein Problem, sage es aber erst, wenn jemand frage.\n\nIm nächsten Quartal soll im Team eine Ansprechperson für das Thema Tarifwechsel benannt werden, die neue Kolleginnen schult und Verbesserungen sammelt.",
  },
  9: {
    background: [
      "Anna arbeitet seit vier Jahren mit denselben Aufgaben und Abläufen. Im letzten Jahr hat sie zwei Prozessverbesserungen im Monatsabschluss eingeführt, die das Team pro Monat etwa einen Tag Arbeit sparen. Ihre Kolleginnen schätzen sie als geduldige Ansprechpartnerin.",
    ],
    after:
      "Der Vertriebsleiter hat dir erzählt, Anna habe ihm bei einer Großkundenkalkulation vor drei Monaten „mehr geholfen als jeder Berater“. Er hat nicht gewusst, ob er sie öfter fragen dürfe.\n\nIn der Personalplanung für das nächste Jahr ist keine zusätzliche Stelle im Controlling vorgesehen. Eine Kollegin im Team kehrt in vier Monaten aus der Elternzeit zurück und hat angekündigt, wieder Vollzeit zu arbeiten.",
  },
  10: {
    background: [
      "Als ihr noch Kollegen wart, habt ihr euch oft gemeinsam über Entscheidungen der damaligen Teamleitung beschwert. Florian hat damals häufiger gesagt, „wenn einer von uns das macht, wird alles anders“. Am Abend deiner Beförderung hat er dir per Nachricht gratuliert, danach hat er das Thema nicht mehr angesprochen.",
    ],
    after:
      "Zwei Kolleginnen haben dich in deiner ersten Woche gefragt, ob sich „jetzt was ändert“. Eine hat angedeutet, dass das Team genau beobachte, wie du mit Florian umgehst.\n\nNächsten Monat steht die Jahresplanung mit den Großkunden an. Florian ist für drei der fünf wichtigsten Termine zuständig, und du musst die Konditionen freigeben.",
  },
  11: {
    background: [
      "Sophie und Lukas haben sich in der Vergangenheit auch privat gut verstanden und waren regelmäßig zusammen beim Mittagessen. Lukas ist für seine direkte Art bekannt; Sophie hat dir einmal gesagt, sie schätze seine Ehrlichkeit.",
    ],
    after:
      "Der Kunde, der beim Review anwesend war, hat am Tag danach eine Mail geschickt und gefragt, ob „die Designfrage“ inzwischen geklärt sei. Du hast darauf noch nicht geantwortet.\n\nLukas hat dich gestern im Flur gefragt, ob Sophie „noch sauer“ sei. Er sagte, er habe im Review „nur die Wahrheit“ gesagt.",
  },
  12: {
    background: [
      "Lukas arbeitet oft bis spät abends und schickt Analysen gelegentlich nach 22 Uhr. In seinem letzten Jahresgespräch hat er gesagt, er wolle „endlich auch bei strategischen Fragen gehört werden“. Seine Präsentation im Vorstand war die erste Gelegenheit dazu.",
      "Amara, die er im Meeting unterbrochen hat, ist seit drei Monaten im Team und kommt aus der Unternehmensberatung.",
    ],
    after:
      "Nach dem Meeting letzte Woche hat Amara dir eine Nachricht geschickt: „Ist das hier normal?“ Du hast noch nicht geantwortet.\n\nIn zwei Wochen beginnt ein Projekt, in dem Lukas und Amara gemeinsam ein neues Prognosemodell entwickeln sollen.",
  },
  13: {
    background: [
      "Daniel hat in den letzten Jahren zwei jüngere Kollegen informell eingearbeitet, die heute erfolgreich verkaufen. Beide sprechen positiv über ihn. Gleichzeitig hat ein dritter Kollege, der von ihm eingearbeitet wurde, das Team nach einem Jahr verlassen und im Austrittsgespräch „fehlenden Raum für eigene Ideen“ genannt.",
    ],
    after:
      "Die Geschäftsführung hat dich gebeten, bis Monatsende einen Mentor für die neuen Kolleginnen zu benennen. Sie hat Daniel ausdrücklich ins Gespräch gebracht.\n\nIn der letzten Teamrunde hast du einen Punkt zur Messeplanung vertagt, nachdem Daniel und eine Kollegin unterschiedlicher Meinung waren. Daniel hat die Messe danach mit der Marketingabteilung direkt abgestimmt.",
  },
  15: {
    background: [
      "Thomas hat in der Vergangenheit mehrfach Recht behalten, wenn er vor technischen Risiken gewarnt hat. Bei einem früheren Projekt, gegen das er sich ausgesprochen hatte, kam es zu einem längeren Ausfall. Damals wurde er im Nachhinein nicht gefragt, was er anders gemacht hätte.",
    ],
    facts: [
      "Der Projektleiter der Migration hat dir gesagt, ohne Thomas' Wissen rechne er mit „mindestens drei Monaten Verzug“.",
      "Ein jüngerer Architekt hat angeboten, Thomas teilweise zu vertreten, kennt die Abrechnungsplattform aber nur oberflächlich.",
    ],
    after:
      "Ein Teil von Thomas' aktueller Auslastung entfällt auf ein Dokumentationsprojekt, das keine feste Frist hat. Ob es verschoben werden kann, liegt in deiner Entscheidung.",
  },
  16: {
    background: [
      "Yasmins Team hat in den letzten Jahren die besten Zufriedenheitswerte im Service erzielt. Mehrere Mitarbeitende haben in der Vergangenheit gesagt, sie seien wegen Yasmin im Unternehmen geblieben.",
    ],
    after:
      "Die Bereichsleitung hat dich gebeten, bis Ende des Monats für die neue zentrale Einsatzplanung eine Person vorzuschlagen, die die Schichtplanung aus allen Teams übernimmt. Yasmin hätte die Erfahrung dafür; die Stelle wäre allerdings ohne Personalverantwortung.\n\nHeute Morgen hat dich eine Mitarbeiterin aus Yasmins Team gefragt, ob Yasmin „jetzt degradiert“ werde.",
  },
  17: {
    background: [
      "In seinen bisherigen Projekten hat Felix Termine meist gehalten, oft mit großem persönlichen Einsatz am Ende. Bei einem früheren Projekt hast du ihn öffentlich gelobt, weil er „trotz aller Widrigkeiten“ geliefert habe.",
    ],
    after:
      "Die Fachabteilung des Kunden hat dir eine Liste ihrer Lieferungen geschickt. Daraus geht hervor, dass zwei von fünf Anforderungspaketen tatsächlich verspätet kamen, die anderen drei pünktlich.\n\nDie Bank erwartet bis Ende der Woche einen neuen, belastbaren Zeitplan. Die Geschäftsführung hat gefragt, ob das Projekt „in den richtigen Händen“ sei.",
  },
  18: {
    background: [
      "Nina hat vor einem Jahr einen Kurs zur Abrechnungsprüfung gemacht und ist im Team diejenige, die komplexe Rechnungsreklamationen bearbeitet. Diese Fälle würden nach allem, was du weißt, auch bei einer Auslagerung im Haus bleiben.",
    ],
    after:
      "Zwei Kolleginnen aus dem Team haben in den letzten Tagen Urlaubstage storniert, die sie im Herbst nehmen wollten. Eine hat ihre Weiterbildung abgesagt, „weil man ja nicht weiß, was kommt“.\n\nDer Betriebsrat hat dich gestern gebeten, im Team keine Aussagen zu machen, die als Zusage verstanden werden könnten.",
  },
  19: {
    background: [
      "Der Vertriebsleiter ist seit einem Jahr im Unternehmen und kommt von einem Wettbewerber, bei dem Budgets dezentral vergeben wurden. Er hat in mehreren Runden gesagt, der Freigabeprozess sei „ein Bürokratiemonster“.",
    ],
    after:
      "Anna hat vor einem halben Jahr eine Vorlage für Budgetanträge erstellt, die alle nötigen Angaben abfragt. Der Vertrieb nutzt sie nach deiner Beobachtung bei etwa der Hälfte der Anträge.\n\nDie Controllerin, die krankgeschrieben war, ist inzwischen zurück. Das Controlling ist mit vier Personen besetzt, der Vertriebsinnendienst mit sieben.",
  },
  20: {
    background: [
      "Im HR-Team gibt es zwei Kolleginnen, die seit über zehn Jahren zusammenarbeiten und die meisten informellen Absprachen treffen. Eine von ihnen hatte sich auf Amaras Stelle beworben und wurde nicht genommen.",
    ],
    after:
      "Die Führungskraft eines Bereichs, den Amara betreut, hat dir letzte Woche gesagt, Amara sei „die beste HR-Ansprechpartnerin, die wir je hatten“.\n\nIm nächsten Monat steht der jährliche Teamtag an, den traditionell die beiden langjährigen Kolleginnen organisieren.",
  },
  21: {
    background: [
      "Bevor er bei dir angefangen hat, hat Tim ein duales Studium mit sehr gutem Abschluss gemacht. In den ersten sechs Monaten waren seine Berichte fehlerfrei; die Probleme begannen nach deiner Beobachtung vor etwa drei Monaten.",
    ],
    after:
      "Marc, der die Berichte prüft, hat dich gestern gefragt, wie lange er das noch machen soll. Er hat selbst eine Deadline in einem anderen Projekt.\n\nDie Personalabteilung hat dir geraten, das heutige Gespräch zu protokollieren, falls weitere Schritte nötig werden.",
  },
  22: {
    background: [
      "Der andere Projektleiter, in dessen Projekt Felix' Entwickler ausgeholfen haben, ist seit Jahren im Unternehmen und gut mit der Geschäftsführung vernetzt. Sein Projekt wurde rechtzeitig abgeschlossen; er hat sich bei dir per Mail für die „unkomplizierte Hilfe“ bedankt.",
    ],
    after:
      "Der Versicherer hat in einem früheren Gespräch erwähnt, dass für den Go-live vor allem die Schadensmeldung online wichtig sei, weil dazu eine Marketingkampagne geplant ist. Andere Funktionen wie das Dokumentenarchiv seien „schön, aber nicht dringend“.\n\nFelix hat für das morgige Kundengespräch noch keine Unterlagen vorbereitet.",
  },
  23: {
    background: [
      "Der Produktmanager, der die Änderung angefordert hat, steht selbst unter Druck, weil die Rabattaktion mit großem Werbebudget beworben wurde. Er hat dich heute Morgen per Mail gefragt, „wer jetzt dafür geradesteht“.",
    ],
    after:
      "In den letzten sechs Monaten wurde die Review-Regel nach einer Auswertung der Protokolle viermal umgangen, jeweils bei Änderungen am Abend. Dreimal blieb das folgenlos. Einen Bereitschaftsdienst für Reviews außerhalb der Kernzeit gibt es nicht.\n\nKerem hat sich heute Morgen um 6 Uhr per Mail bei allen Beteiligten entschuldigt.",
  },
  24: {
    background: [
      "In den letzten drei Jahren hast du Lukas Aufgaben meist sehr genau vorgegeben, weil das schnell ging und er so zuverlässig geliefert hat. Bei Fragen konnte er jederzeit zu dir kommen, was er oft getan hat.",
    ],
    after:
      "Das Protokoll mit den Wünschen des Vorstands umfasst eine halbe Seite und enthält sechs Kennzahlen, ohne Prioritäten. Zwei der Wünsche widersprechen sich teilweise.\n\nEine Kollegin aus dem Team hat erzählt, Lukas habe ihr vor einer Woche „einen Entwurf, der eigentlich schon ganz gut aussieht“ gezeigt.",
  },
  25: {
    background: [
      "Daniel hat in den vergangenen Jahren mehrere Initiativen der Zentrale offen kritisiert und dabei oft Recht behalten. Im Team gilt er als jemand, der sagt, was andere denken. Die CRM-Einführung wurde von der Geschäftsführung gegen anfängliche Widerstände im Vertrieb durchgesetzt.",
    ],
    after:
      "Die IT hat vor kurzem eine App freigegeben, mit der Termine nach dem Kundenbesuch per Sprachnotiz erfasst werden können. Sie wird im Team bisher kaum genutzt.\n\nDie Geschäftsführung hat angekündigt, die Bonusregelung ab dem nächsten Jahr an die Vollständigkeit der CRM-Daten zu koppeln. Das ist dem Team noch nicht bekannt.",
  },
};
