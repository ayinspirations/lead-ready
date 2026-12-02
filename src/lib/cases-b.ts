import type { CaseInput } from "./cases";

// B — Konfliktmanagement (Nr. 14 lives in cases-pilot.ts)
export const CASES_B: CaseInput[] = [
  {
    nr: 11, category: "B", title: "Zwei Mitarbeiter haben einen persönlichen Konflikt", employee: "sophie", persona: "verletzt", level: 2,
    focus: ["zuhoeren", "konflikt", "loesung"],
    teaser: "Gespräch mit Sophie Lang, UX-Design.",
    occasion:
      "Du leitest ein Produktteam aus Design und Entwicklung mit acht Personen bei einem Anbieter von Buchungssoftware. Du hast Sophie Lang für heute zu einem Einzelgespräch von 20 Minuten eingeladen. Mit dem Entwickler Lukas Brandt sprichst du morgen separat. Beiden hast du kein Thema genannt.",
    background: [
      "Sophie Lang ist 31 Jahre alt und seit vier Jahren UX-Designerin im Team. Kunden schätzen ihre Entwürfe, und sie hat das aktuelle Designsystem der Produkte aufgebaut. Sie arbeitet sorgfältig und nimmt Rückmeldungen zu ihrer Arbeit sehr ernst.",
      "Mit Lukas Brandt, einem Entwickler im Team, hat Sophie bisher eng und gut zusammengearbeitet. Die beiden haben gemeinsam die neue Buchungsstrecke entwickelt, die beim Kunden sehr gut ankam.",
      "Im Team herrscht normalerweise ein lockerer, direkter Umgangston. Konflikte wurden bisher meist untereinander geklärt.",
    ],
    topics: [
      {
        title: "Die Zusammenarbeit seit dem Sprint-Review",
        text: "Vor drei Wochen fand ein Sprint-Review statt, an dem auch zwei Vertreter eines Kunden teilnahmen. Du warst an diesem Tag auf einer Konferenz und hast das Review nicht miterlebt.\n\nSeitdem sprechen Sophie und Lukas in Meetings nicht mehr direkt miteinander. Abstimmungen laufen nur noch schriftlich über das Ticketsystem, meist mit dir in Kopie. Ein Feature hat sich um eine Woche verzögert, weil Rückfragen von Lukas zu Designdetails mehrere Tage unbeantwortet blieben. In der letzten Retrospektive saß Sophie mit verschränkten Armen da und sagte nichts.\n\nEin anderer Entwickler hat dir erzählt, im Review sei es „ziemlich unangenehm“ geworden. Mehr wollte er nicht sagen.",
      },
      {
        title: "Die nächsten Monate",
        text: "Im kommenden Quartal steht die Überarbeitung der mobilen App an. Sophie und Lukas sind die einzigen im Team mit Erfahrung in diesem Teil des Produkts und werden eng zusammenarbeiten müssen.",
      },
    ],
    expected:
      "Sophies Sicht wird verstanden, ohne Partei zu ergreifen oder vorschnell zu urteilen. Die Auswirkungen auf die Arbeit werden klar benannt, die Erwartung an professionelle Zusammenarbeit formuliert, und es wird ein nächster Schritt zur Klärung vereinbart, etwa ein moderiertes Gespräch.",
    hidden:
      "Lukas hat im Review vor dem Kunden gesagt, Sophies Entwürfe seien „so nicht umsetzbar, eigentlich unbrauchbar“. Sophie fühlt sich bloßgestellt und hat seitdem schlecht geschlafen. Sie möchte eigentlich weiter mit Lukas arbeiten, aber nicht ohne eine Entschuldigung.",
    opener: "Hallo. Geht es um das Projekt? Ich weiß, dass die Abstimmung gerade etwas hakt.",
  },
  {
    nr: 12, category: "B", title: "Ein Mitarbeiter verhält sich respektlos", employee: "lukas", persona: "defensiv", level: 3,
    focus: ["konflikt", "erwartung", "souveraenitaet"],
    teaser: "Gespräch mit Lukas Brandt, Datenanalyse.",
    occasion:
      "Du leitest das Analytics-Team einer Versicherung mit sieben Personen. Du hast Lukas Brandt heute für 20 Minuten eingeladen, ohne ihm vorher ein Thema zu nennen.",
    background: [
      "Lukas Brandt ist 30 Jahre alt und seit drei Jahren Data Analyst. Fachlich ist er sehr stark; seine Modelle zur Schadensprognose werden im ganzen Haus genutzt. Andere Abteilungen fragen gezielt nach ihm.",
      "Im Ton kann Lukas scharf sein, vor allem wenn er unter Zeitdruck steht. Bisher hast du das als Eigenart hingenommen, weil die Ergebnisse stimmten.",
      "Vor drei Wochen hat Lukas seine Analyse zur Tarifentwicklung im Vorstand präsentiert. Die Präsentation lief nach allem, was du gehört hast, nicht gut; der Finanzvorstand hat mehrere Annahmen deutlich infrage gestellt.",
    ],
    topics: [
      {
        title: "Situationen aus den letzten Wochen",
        text: "Im Teammeeting letzte Woche stellte eine neue Kollegin, Amara, einen Vorschlag zur Datenbereinigung vor. Lukas unterbrach sie nach wenigen Sätzen mit: „Das versteht doch jeder, können wir weitermachen?“ Amara brach ihren Beitrag ab.\n\nZwei Tage später fiel er in einer Abstimmung mit dem Produktmanagement einer Kollegin zweimal ins Wort. Als sie ihn darauf hinwies, sagte er: „Wenn du schneller auf den Punkt kommst, muss ich dich nicht unterbrechen.“\n\nGestern kam eine Kollegin aus dem Team zu dir und sagte, sie wolle nicht mehr mit Lukas in Meetings sitzen. Sie bat ausdrücklich darum, nicht namentlich genannt zu werden.",
      },
    ],
    expected:
      "Das Verhalten wird konkret und ohne persönliche Abwertung benannt, die Wirkung auf andere beschrieben und eine klare Grenze gesetzt, ohne die anonyme Kollegin preiszugeben. Hintergründe werden erfragt, und eine verbindliche Verhaltensänderung mit Nachverfolgung wird vereinbart.",
    hidden:
      "Lukas steht seit der Vorstandspräsentation unter Druck und hat Angst, seinen Ruf zu verlieren. Er merkt nicht, wie er auf andere wirkt. Wenn er sich angegriffen fühlt, rechtfertigt er sich; wenn konkrete Situationen ruhig beschrieben werden, wird er nachdenklich.",
    opener: "Hi. Geht's um die Tarifanalyse? Da arbeite ich gerade die Rückmeldungen ein.",
  },
  {
    nr: 13, category: "B", title: "Ein dominanter Mitarbeiter beeinflusst das Team", employee: "daniel", persona: "dominant", level: 3,
    focus: ["konflikt", "souveraenitaet", "entscheidung"],
    teaser: "Gespräch mit Daniel Okafor, Vertrieb.",
    occasion:
      "Du leitest den Vertrieb Süd eines Herstellers von Medizintechnik mit acht Vertriebsmitarbeitenden. Du hast Daniel Okafor für heute zu einem Gespräch von 20 Minuten eingeladen. Daniel kennt das Thema nicht.",
    background: [
      "Daniel Okafor ist 38 Jahre alt und seit neun Jahren im Vertrieb. Er hat seit Jahren die besten Zahlen in der Region und betreut die größten Klinikkunden. Seine Erfahrung ist für das Team wertvoll.",
      "In Teamrunden ist Daniel präsent, schnell und überzeugend. Er spricht gern als Erster und vertritt seine Meinung mit Nachdruck.",
      "Du leitest das Team seit einem Jahr. Die Teamrunden laufen bei dir eher offen; du lässt gern erst alle zu Wort kommen, bevor entschieden wird.",
    ],
    topics: [
      {
        title: "Die Teamrunden",
        text: "In den letzten drei Teamrunden wurden ausschließlich Vorschläge beschlossen, die Daniel eingebracht hatte. Bei der Planung der Messepräsenz hat er einen Vorschlag einer jüngeren Kollegin mit „Haben wir vor fünf Jahren probiert, bringt nichts“ beendet, bevor sie ihn zu Ende erklären konnte.\n\nZwei jüngere Kollegen haben dich unabhängig voneinander in den letzten Wochen angesprochen. Einer sagte, er bringe in den Runden nichts mehr ein, „weil eh Daniel entscheidet“. Eine Kollegin hat ihre Idee für eine Kundenveranstaltung nach dem letzten Meeting nur noch per Mail an dich geschickt.",
      },
      {
        title: "Daniels Rolle",
        text: "Die Geschäftsführung hat angeregt, ein Mentoring für neue Vertriebsmitarbeitende einzuführen. Daniel wäre fachlich der naheliegende Mentor. Zwei neue Kolleginnen beginnen im nächsten Monat.",
      },
    ],
    expected:
      "Die Wirkung des Verhaltens wird konkret benannt, die Stärken werden anerkannt. Klare Erwartungen an seine Rolle in den Runden werden gesetzt, die Entscheidungsverantwortung bleibt erkennbar bei der Führungskraft, und eventuell wird die Mentorenrolle an Bedingungen geknüpft.",
    hidden:
      "Daniel glaubt, er müsse das Team führen, weil die Führungskraft in den Runden zu wenig Richtung gibt. Er sieht sich als den, der Ergebnisse sichert. Klarheit respektiert er; Unsicherheit nutzt er aus.",
    opener: "Ich weiß schon, worum es geht. Irgendwer muss ja in den Meetings mal Entscheidungen herbeiführen.",
  },
  {
    nr: 15, category: "B", title: "Ein Mitarbeiter verweigert die Zusammenarbeit", employee: "thomas", persona: "experte", level: 3,
    focus: ["konflikt", "erwartung", "entscheidung"],
    teaser: "Gespräch mit Thomas Neumann, IT-Architektur.",
    occasion:
      "Du leitest die IT-Architektur eines Energieversorgers mit fünf Architektinnen und Architekten. Thomas Neumann hat deine Anfrage per Mail abgelehnt. Du hast ihn daraufhin für heute zu einem Gespräch von 20 Minuten gebeten.",
    background: [
      "Thomas Neumann ist 49 Jahre alt und seit 15 Jahren im Unternehmen. Er kennt die gewachsene Systemlandschaft wie kein anderer und hat viele der heutigen Schnittstellen selbst entworfen.",
      "Thomas arbeitet am liebsten allein und konzentriert. Mit Kritik an Entscheidungen hält er nicht hinter dem Berg, auch nicht gegenüber der Bereichsleitung.",
      "Vor zwei Monaten wurde entschieden, die Abrechnungsplattform auf eine neue Cloud-Architektur zu migrieren. Thomas hat in der Entscheidungsrunde gegen diese Architektur argumentiert und wurde überstimmt.",
    ],
    topics: [
      {
        title: "Die Anfrage",
        text: "Für die Migration wurde ein eigenes Team aus vier Entwicklern zusammengestellt, die die alte Plattform kaum kennen. Du hast Thomas gebeten, das Team fachlich zu begleiten, etwa vier Stunden pro Woche für drei Monate.\n\nThomas hat per Mail geantwortet: „Keine Kapazität. Bitte jemand anderen fragen.“ Laut Ressourcenplanung ist er derzeit zu etwa 80 % ausgelastet. Das Migrationsteam hat in der letzten Woche zweimal an Stellen festgesteckt, die nur Thomas schnell hätte erklären können. Der Projektleiter hat dich gestern gefragt, ob „das mit Thomas jetzt klappt“.",
      },
    ],
    decided: "Die Migration und ihre Zielarchitektur sind entschieden.",
    expected:
      "Die Gründe für die Ablehnung werden verstanden, die Bedenken zur Architektur gehört, ohne die Entscheidung neu aufzurollen. Die Erwartung wird klar formuliert, und es wird eine tragfähige, konkrete Form der Unterstützung vereinbart.",
    hidden:
      "Thomas hält die Architekturentscheidung für falsch und will nicht mit einem Projekt in Verbindung gebracht werden, von dem er glaubt, dass es scheitert. Er hat Daten zu Risiken, die er bisher niemandem gezeigt hat.",
    opener: "Wenn es um die Migration geht: Dafür bin ich nicht zuständig. Die sollen sich jemand anderen suchen.",
  },
  {
    nr: 16, category: "B", title: "Das Vertrauen ist beschädigt", employee: "yasmin", persona: "enttaeuscht", level: 4,
    focus: ["verantwortung", "empathie", "verbindlichkeit"],
    teaser: "Gespräch mit Yasmin Haddad, Kundenservice.",
    occasion:
      "Du leitest den Kundenservice eines Telekommunikationsanbieters mit drei Teams. Yasmin Haddad hat dich direkt nach der Veröffentlichung der neuen Organisationsstruktur um ein Gespräch gebeten. Ihr trefft euch jetzt für 20 Minuten.",
    background: [
      "Yasmin Haddad ist 34 Jahre alt und seit sechs Jahren Teamkoordinatorin im Service. Sie ist loyal und hat ihr Team durch mehrere schwierige Phasen gebracht, unter anderem durch eine Systemumstellung mit monatelangen Überstunden.",
      "Vor drei Monaten, als die ersten Gerüchte über eine Umstrukturierung aufkamen, hat Yasmin dich direkt gefragt, ob ihre Stelle betroffen sei. Du hast damals gesagt: „Mach dir keine Sorgen, deine Rolle ist nicht betroffen.“ Das entsprach dem Stand, den du damals hattest.",
      "Euer Verhältnis war bisher sehr vertrauensvoll. Yasmin hat dir oft Stimmungen aus dem Team gespiegelt, die du sonst nicht mitbekommen hättest.",
    ],
    topics: [
      {
        title: "Die neue Struktur",
        text: "Gestern wurde das neue Organigramm im Intranet veröffentlicht. Yasmins Aufgabenbereich wurde halbiert: Die Schichtplanung und die Koordination des zweiten Teams wandern in eine neue zentrale Einsatzplanung. Ihr Gehalt bleibt unverändert.\n\nDie Entscheidung wurde vor drei Wochen von der Bereichsleitung getroffen. Du warst in die letzte Runde eingebunden und hast dich für eine andere Lösung eingesetzt, konntest dich aber nicht durchsetzen. Du hattest vor, mit Yasmin vor der Veröffentlichung zu sprechen; der Termin dafür war für morgen geplant. Die Veröffentlichung kam einen Tag früher als angekündigt.",
      },
    ],
    decided: "Die neue Organisationsstruktur gilt ab dem nächsten Quartal.",
    expected:
      "Verantwortung wird übernommen, ohne sich hinter der Bereichsleitung zu verstecken. Es wird ehrlich erklärt, was passiert ist, die Enttäuschung anerkannt, nur Haltbares zugesagt und ein konkreter Weg zu wiederaufgebautem Vertrauen vereinbart.",
    hidden:
      "Yasmin hat das Organigramm von einer Kollegin aus ihrem Team gezeigt bekommen, bevor sie selbst davon wusste. Sie überlegt, sich auf eine Stelle in einem anderen Bereich zu bewerben. Sie will vor allem wissen, ob sie sich auf ihre Führungskraft noch verlassen kann.",
    opener: "Ich frage mich ehrlich, was deine Zusagen eigentlich wert sind.",
  },
  {
    nr: 17, category: "B", title: "Ein Mitarbeiter schiebt die Schuld auf andere", employee: "felix", persona: "defensiv", level: 3,
    focus: ["konflikt", "verantwortung", "erwartung"],
    teaser: "Gespräch mit Felix Zimmermann, Projektleitung.",
    occasion:
      "Du leitest das Projektmanagement eines IT-Dienstleisters mit sechs Projektleitenden. Nach dem gestrigen Statustermin hast du Felix Zimmermann für heute zu einem Gespräch von 20 Minuten eingeladen.",
    background: [
      "Felix Zimmermann ist 31 Jahre alt und seit vier Jahren Projektleiter. Er ist engagiert, beim Kunden gut vernetzt und hat mehrere kleinere Projekte erfolgreich abgeschlossen.",
      "Das aktuelle Projekt, ein Kundenportal für eine Bank, ist sein bisher größtes. Es hat ein Budget von rund 400.000 Euro und war ein wichtiger Neukundenauftrag.",
      "Probleme spricht Felix in der Regel erst an, wenn sie sich nicht mehr verbergen lassen. In Statusberichten formuliert er vorsichtig.",
    ],
    topics: [
      {
        title: "Der Projektstand",
        text: "Das Projekt ist inzwischen drei Wochen hinter Plan. In den letzten drei Statusterminen hat Felix die Ursachen jeweils bei anderen gesehen: einmal bei der IT des Kunden, einmal bei der internen Testabteilung, gestern bei der Fachabteilung, die Anforderungen zu spät geliefert habe.\n\nIm Risikoregister standen alle Punkte bis vor zwei Wochen auf Grün. Die IT-Leitung des Kunden hat dir gestern am Telefon gesagt, man habe „von den Problemen auch erst letzte Woche erfahren“. Die interne Testabteilung sagt, sie habe die Testversion erst mit zehn Tagen Verspätung bekommen.\n\nIn deinem Postfach hast du eine Mail eines Entwicklers aus dem Projekt gefunden, der vor sechs Wochen an Felix geschrieben hatte: „Mit dem aktuellen Stand der Anforderungen schaffen wir den Termin nicht.“ Felix hatte darauf nicht geantwortet.",
      },
    ],
    expected:
      "Die Fakten werden sachlich gespiegelt, Felix' eigener Anteil (späte Eskalation, Risikoregister) wird geklärt, ohne ihn bloßzustellen. Es werden Maßnahmen in seiner Verantwortung und Regeln für die künftige Risikomeldung mit Terminen vereinbart.",
    hidden:
      "Felix hat die Risiken früh gesehen, aber nicht eskaliert, weil er nicht als unfähig dastehen wollte. Er hat Angst, dass das Projekt ihm weggenommen wird.",
    opener: "Ich weiß, der Status gestern war nicht schön. Aber das Problem liegt nicht bei mir. Die anderen Abteilungen blockieren uns ständig.",
  },
  {
    nr: 18, category: "B", title: "Gerüchte sorgen für Unruhe", employee: "nina", persona: "konfliktscheu", level: 2,
    focus: ["zuhoeren", "empathie", "souveraenitaet"],
    teaser: "Gespräch mit Nina Wolf, Kundenservice.",
    occasion:
      "Du leitest den Kundenservice eines Energieversorgers mit zwölf Mitarbeitenden. Nach der heutigen Teamrunde hat dich Nina Wolf leise gefragt, ob sie kurz mit dir sprechen kann. Ihr setzt euch für 20 Minuten zusammen.",
    background: [
      "Nina Wolf ist 28 Jahre alt und seit zwei Jahren im Team. Sie ist freundlich, gewissenhaft und eher zurückhaltend. Konflikten geht sie aus dem Weg.",
      "Seit einigen Tagen wirkt Nina angespannt. In der Teamrunde heute hat sie kaum etwas gesagt und mehrfach auf ihr Handy geschaut.",
      "Die Stimmung im Team ist seit etwa einer Woche gedrückt. In der Kaffeeküche wird auffällig leise gesprochen, sobald du dazukommst.",
    ],
    topics: [
      {
        title: "Was du weißt",
        text: "Die Geschäftsführung prüft seit einigen Wochen, Teile des Kundenservice an einen externen Dienstleister zu vergeben. Du bist in diese Gespräche eingebunden und hast eine Vertraulichkeitsvereinbarung unterschrieben. Eine Entscheidung gibt es noch nicht; sie soll in etwa sechs Wochen fallen. Denkbar ist auch, dass nur die Nachtschicht oder Spitzenzeiten ausgelagert werden.\n\nDie Geschäftsführung plant, die Mitarbeitenden nach der Entscheidung in einer Betriebsversammlung zu informieren. Der Betriebsrat ist informiert.",
      },
    ],
    expected:
      "Die Sorge wird ernst genommen und zugehört. Es wird ehrlich gesagt, was gesagt werden darf und was nicht, ohne Vertrauliches preiszugeben, ohne zu lügen und ohne Falsches zu versprechen. Es wird vereinbart, wie und wann informiert wird und an wen Nina sich wenden kann.",
    hidden:
      "Nina hat von einer Freundin in der Personalabteilung gehört, der Service werde „komplett nach Polen verlagert“. Sie hat Angst, die Freundin zu verraten, und deutet ihre Quelle nur an. Sie hat gerade einen Kredit für ein Auto aufgenommen.",
    opener: "Entschuldige, dass ich dich so überfalle. Stimmt es, was man so hört? Alle reden davon, nur wir wissen offiziell nichts.",
  },
  {
    nr: 19, category: "B", title: "Zwei Abteilungen blockieren sich", employee: "anna", persona: "gerecht", level: 4,
    focus: ["loesung", "konflikt", "struktur"],
    teaser: "Gespräch mit Anna Becker, Controlling.",
    occasion:
      "Du bist Bereichsleitung für Finanzen und Vertriebsunterstützung eines Großhändlers. Controlling und Vertriebsinnendienst berichten beide an dich. Du hast Anna Becker als erfahrenste Controllerin zu einem Klärungsgespräch von 20 Minuten eingeladen. Mit der Vertriebsseite sprichst du morgen.",
    background: [
      "Anna Becker ist 36 Jahre alt und seit sieben Jahren im Controlling. Sie ist für ihre Genauigkeit bekannt und bearbeitet unter anderem die Budgetfreigaben für Vertriebsaktionen.",
      "Zwischen Controlling und Vertrieb gibt es seit Monaten Spannungen. Beide Seiten beschweren sich in Meetings übereinander, oft in Abwesenheit der anderen.",
      "Der Freigabeprozess für Vertriebsbudgets wurde vor einem Jahr eingeführt, nachdem zwei Aktionen ihr Budget deutlich überschritten hatten. Seitdem müssen Anträge mit Kalkulation beim Controlling eingereicht werden.",
    ],
    topics: [
      {
        title: "Die Eskalation",
        text: "Der Vertriebsleiter hat letzte Woche bei dir eskaliert. Budgetfreigaben dauerten inzwischen bis zu drei Wochen; zwei Kundenaktionen mussten deshalb verschoben werden, eine davon für einen der größten Kunden. In seiner Mail schreibt er, das Controlling „blockiert systematisch“.\n\nAus dem Ticketsystem hast du dir die Freigaben der letzten drei Monate angesehen. Von 34 Anträgen wurden 19 mindestens einmal mit Rückfragen zurückgeschickt. Bei elf davon dauerte es mehr als eine Woche, bis der Vertrieb auf die Rückfrage antwortete. Gleichzeitig lagen sieben vollständige Anträge mehr als fünf Tage im Controlling, ohne bearbeitet zu werden. In dieser Zeit war eine Controllerin krankgeschrieben.",
      },
      {
        title: "Ziele der Bereiche",
        text: "Der Vertrieb wird am Umsatz gemessen, das Controlling an der Einhaltung der Budgets. Ein gemeinsames Ziel gibt es nicht. Die Geschäftsführung erwartet bis Monatsende einen Vorschlag, wie der Prozess schneller werden kann, ohne die Kostenkontrolle aufzugeben.",
      },
    ],
    expected:
      "Annas Sicht wird verstanden, ohne die Daten einseitig zu interpretieren; beide Anteile werden sachlich benannt. Gemeinsame Ziele werden herausgearbeitet, und es wird ein konkreter Prozessvorschlag mit Verantwortlichen und Terminen vereinbart, den Anna mitgestalten kann.",
    hidden:
      "Anna fühlt sich vom Vertrieb seit Monaten als Bremse dargestellt. Sie hat selbst Ideen für ein Ampelsystem mit Pauschalfreigaben für kleine Beträge, traut sich aber nicht, sie vorzuschlagen, weil sie befürchtet, als nachgiebig zu gelten.",
    opener: "Ich weiß, was die erzählen. Aber wir blockieren nicht, wir machen unseren Job.",
  },
  {
    nr: 20, category: "B", title: "Ein Mitarbeiter wird ausgegrenzt", employee: "amara", persona: "verletzt", level: 2,
    focus: ["empathie", "zuhoeren", "verantwortung"],
    teaser: "Gespräch mit Amara Diallo, Personal.",
    occasion:
      "Du leitest das HR-Team eines Logistikunternehmens mit sieben Personen. Amara Diallo ist seit drei Monaten im Team. Heute steht das Gespräch zum Ende ihrer Einarbeitung an; sie erwartet ein normales Feedbackgespräch. Ihr habt 20 Minuten.",
    background: [
      "Amara Diallo ist 30 Jahre alt und kam als HR Business Partnerin aus einem Konzern. Sie arbeitet sich schnell ein, ist fachlich überzeugend und bei den Führungskräften ihrer Bereiche bereits gut angesehen.",
      "Das HR-Team besteht überwiegend aus Kolleginnen und Kollegen, die seit vielen Jahren zusammenarbeiten. Es gibt eingespielte Gruppen, die viel informell abstimmen, etwa beim Mittagessen.",
      "Fachlich gibt es zu Amaras Einarbeitung nur Positives. Ihr Projekt zur Neugestaltung der Mitarbeitergespräche ist gut angelaufen.",
    ],
    topics: [
      {
        title: "Beobachtungen im Team",
        text: "Dir ist in den letzten Wochen einiges aufgefallen. Die Mittagsrunde des Teams geht meist gemeinsam los, ohne dass jemand Amara fragt. Für ihr Projekt fand letzte Woche eine Abstimmung zwischen zwei Kolleginnen statt, die ein Thema aus Amaras Verantwortungsbereich betraf; Amara war nicht eingeladen. Im Teamchat bleiben ihre Fragen auffällig oft unbeantwortet, während andere Nachrichten schnell Reaktionen bekommen.\n\nAmara selbst hat dir gegenüber nichts angesprochen. Im letzten Jour fixe hat sie gesagt, es laufe „alles gut“.",
      },
    ],
    expected:
      "Die Beobachtungen werden behutsam angesprochen, ohne Amara als Problem darzustellen. Ihre Erfahrung wird verstanden, die eigene Verantwortung als Führungskraft für das Teamklima wird wahrgenommen, und es werden konkrete Schritte vereinbart, die nicht allein bei Amara liegen.",
    hidden:
      "Amara hat zwei Situationen erlebt, in denen sie bewusst übergangen wurde, und einmal eine abfällige Bemerkung über ihren „Konzernstil“ gehört. Sie will nicht als empfindlich gelten und zögert, Namen zu nennen.",
    opener: "Hallo! Ich hab mir schon ein paar Punkte zum Projekt notiert. Oder wolltest du erst was anderes besprechen?",
  },
];
