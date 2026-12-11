const story = {
  "title": "Die leere Schulbank",
  "subtitle": "Lotte und Ruth unter der Diktatur",
  "period": "Berlin · 1933–1939",
  "role": "Berlin · 1933–1939 · Eine spielbare historische Erzählung",
  "intro": "In Lottes Schulheft steht ein Satz, den Ruth ihr erklärt hat. Dann bleibt Ruths Bank leer. Als Lotte ihrer Freundin das Heft bringt, merkt sie, wie wenig Ruths Leben in die neuen Reden über „die Jugend“ passt. Bis zum Abschied soll Ruth selbst entscheiden, was von ihr erzählt wird.",
  "images": [
    "Schülerinnen und Schüler in einem Klassenzimmer.",
    "Jugendliche auf einem Sportplatz.",
    "Ein Geschäft in einer Berliner Straße.",
    "Eine Familie hört in der Küche Radio.",
    "Jugendliche vor einem ehemaligen Vereinsraum.",
    "Mädchen beim Geräteraum am Sportplatz.",
    "Zwei Schwestern betrachten ein altes Foto.",
    "Das Geschäft einer Berliner Familie.",
    "Zwei Freundinnen arbeiten am Ladentisch.",
    "Ein handgefertigter Kragen bei der Anprobe.",
    "Lotte bringt Ruth das Schulheft.",
    "Zwei Freundinnen lesen nebeneinander.",
    "Eine Verwandte sammelt persönliche Dinge im beschädigten Laden.",
    "Zwei Freundinnen nehmen am Bahnsteig Abschied."
  ],
  "sources": [
    [
      "United States Holocaust Memorial Museum",
      "Holocaust-Enzyklopädie · Kindertransporte",
      "https://encyclopedia.ushmm.org/content/de/article/kindertransport-1938-1940",
      ""
    ],
    [
      "Deutsches Historisches Museum",
      "LeMO · NS-Regime",
      "https://www.dhm.de/lemo/kapitel/ns-regime",
      ""
    ]
  ],
  "scenes": {
    "start-0": {
      "chapter": 1,
      "place": "Die leere Bank",
      "title": "Nach Schulschluss zu Ruth gehen",
      "art": 0,
      "text": "Im Laden sortiert Ruth Garn. Sie hat die Hausaufgaben verpasst und will selbst entscheiden, was die Klasse erfährt.",
      "note": "Der organisierte Boykott jüdischer Geschäfte am 1. April 1933 gehörte zu den frühen Verfolgungsmaßnahmen des NS-Regimes.",
      "choices": [
        {
          "label": "Ihr dein Heft geben",
          "result": "Ruth schreibt die Aufgaben ab und fragt nach dem nächsten Schultag.",
          "target": "weg-1"
        },
        {
          "label": "Ihr zuhören",
          "result": "Sie bittet dich, in der Klasse keine Gerüchte über ihre Familie zu verbreiten.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start-1": {
      "chapter": 1,
      "place": "Die leere Bank",
      "title": "Die Lehrerin nach dem Platz fragen",
      "art": 0,
      "text": "Die Lehrerin antwortet ausweichend. Auf dem Pult liegt ein Stapel neuer Rundschreiben.",
      "note": "Der organisierte Boykott jüdischer Geschäfte am 1. April 1933 gehörte zu den frühen Verfolgungsmaßnahmen des NS-Regimes.",
      "choices": [
        {
          "label": "Nach den Aufgaben für Ruth fragen",
          "result": "Du kannst deiner Freundin den Stoff bringen, ohne für sie zu sprechen.",
          "target": "weg-1"
        },
        {
          "label": "Die Antwort ins eigene Heft schreiben",
          "result": "Dein Eintrag hält fest, dass die Erwachsenen die leere Bank bemerkten.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start": {
      "chapter": 1,
      "place": "Berlin",
      "title": "Die leere Bank",
      "art": 10,
      "text": "Berlin, Frühjahr 1933. Du heißt Lotte und bist zwölf. Neben dir bleibt ein Platz frei. Deine Freundin Ruth ist jüdisch. Vor dem Laden ihrer Eltern wurden Kunden eingeschüchtert. Die Lehrerin beginnt den Unterricht, als sei nichts geschehen.",
      "note": "Der organisierte Boykott jüdischer Geschäfte am 1. April 1933 gehörte zu den frühen Verfolgungsmaßnahmen des NS-Regimes.",
      "choices": [
        {
          "label": "Nach Schulschluss zu Ruth gehen",
          "result": "",
          "target": "start-0",
          "immediate": true
        },
        {
          "label": "Die Lehrerin nach dem Platz fragen",
          "result": "",
          "target": "start-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-1-0": {
      "chapter": 2,
      "place": "Der Text im Lesebuch",
      "title": "Die Ausgaben nebeneinanderlegen",
      "art": 0,
      "text": "Das Erscheinungsjahr ist verschieden. Ein Blick allein erklärt noch nicht, warum genau dieser Text entfiel.",
      "note": "Die nationalsozialistische Schulpolitik veränderte Lehrmittel, Lehrpersonal und Unterrichtsinhalte. Ausgrenzung reichte tief in den Schulalltag.",
      "choices": [
        {
          "label": "Die Unterschiede notieren",
          "result": "Du kannst beschreiben, was sich geändert hat, und die Ursache als offene Frage stehen lassen.",
          "target": "weg-2"
        },
        {
          "label": "Eine Lehrerin nach dem Wechsel fragen",
          "result": "Ihre knappe Antwort zeigt, wie eng der Raum für solche Fragen geworden ist.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1-1": {
      "chapter": 2,
      "place": "Der Text im Lesebuch",
      "title": "Ruth ihr altes Heft bringen",
      "art": 0,
      "text": "Sie interessiert sich vor allem für die Zeichnung. Du kennst inzwischen die meisten Geschichten auswendig.",
      "note": "Die nationalsozialistische Schulpolitik veränderte Lehrmittel, Lehrpersonal und Unterrichtsinhalte. Ausgrenzung reichte tief in den Schulalltag.",
      "choices": [
        {
          "label": "Eine Geschichte gemeinsam nacherzählen",
          "result": "Ruth entscheidet, welches Ende ihr in Erinnerung bleibt.",
          "target": "weg-2"
        },
        {
          "label": "Die Ausgabe datieren",
          "result": "Ihr könnt später unterscheiden, welches Buch ihr in welchem Jahr verwendet habt.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1": {
      "chapter": 2,
      "place": "Berlin",
      "title": "Der Text im Lesebuch",
      "art": 0,
      "text": "Am Ende des Schuljahrs bringt die Lehrerin ein anderes Lesebuch. Eine kleine Geschichte fehlt. Im alten Exemplar hat Ruth am Rand eine Blume gezeichnet. Du fragst dich, wer entscheidet, was auf der nächsten Seite steht.",
      "note": "Die nationalsozialistische Schulpolitik veränderte Lehrmittel, Lehrpersonal und Unterrichtsinhalte. Ausgrenzung reichte tief in den Schulalltag.",
      "choices": [
        {
          "label": "Die Ausgaben nebeneinanderlegen",
          "result": "",
          "target": "weg-1-0",
          "immediate": true
        },
        {
          "label": "Ruth ihr altes Heft bringen",
          "result": "",
          "target": "weg-1-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-2-0": {
      "chapter": 3,
      "place": "Der freie Nachmittag",
      "title": "Beim Sportplatz nachfragen",
      "art": 1,
      "text": "Eine Gruppenführerin verspricht Ausflüge. Als du Ruth nennst, sagt sie, die Liste sei schon entschieden.",
      "note": "Die Gleichschaltung schränkte unabhängige Jugendverbände ein. Ausgrenzung jüdischer Jugendlicher gehörte zur rassistischen Politik.",
      "choices": [
        {
          "label": "Die Regeln nachlesen",
          "result": "In den nächsten Jahren beobachtest du, was hinter den sportlichen Angeboten steht.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        },
        {
          "label": "Mit deiner Schwester über den Druck reden",
          "result": "Sie begleitet dich zum nächsten Gespräch über die Mitgliedschaft.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        }
      ],
      "recalls": {}
    },
    "weg-2-1": {
      "chapter": 3,
      "place": "Der freie Nachmittag",
      "title": "Bei Ruth im Laden bleiben",
      "art": 1,
      "text": "Ruth braucht Hilfe beim Sortieren der Bestellungen. Ihre Eltern überlegen, wie lange sie den Laden noch halten können.",
      "note": "Die Gleichschaltung schränkte unabhängige Jugendverbände ein. Ausgrenzung jüdischer Jugendlicher gehörte zur rassistischen Politik.",
      "choices": [
        {
          "label": "Die Bestellkarten ordnen",
          "result": "Du erlebst die nächsten Jahre aus der Nähe ihrer Werkbank.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        },
        {
          "label": "Ruth bei den Hausaufgaben begleiten",
          "result": "Ihr vereinbart einen festen Nachmittag, solange es möglich bleibt.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        }
      ],
      "recalls": {}
    },
    "weg-2": {
      "chapter": 3,
      "place": "Berlin",
      "title": "Der freie Nachmittag",
      "art": 1,
      "text": "1934. Das alte Jugendheim öffnet nur noch unregelmäßig. Im Verein sollen die Aktivitäten an die nationalsozialistischen Jugendorganisationen angepasst werden. Ruth darf bei vielen Angeboten nicht mehr mitmachen. Deine Schwester näht gerade dein altes Sportzeug aus.",
      "note": "Die Gleichschaltung schränkte unabhängige Jugendverbände ein. Ausgrenzung jüdischer Jugendlicher gehörte zur rassistischen Politik.",
      "choices": [
        {
          "label": "Beim Sportplatz nachfragen",
          "result": "",
          "target": "weg-2-0",
          "immediate": true
        },
        {
          "label": "Bei Ruth im Laden bleiben",
          "result": "",
          "target": "weg-2-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-3-0": {
      "chapter": 12,
      "place": "Das Mannschaftsfoto",
      "title": "Die Bildunterschrift lesen",
      "art": 1,
      "text": "Dort steht, die ganze Klasse sei dabei. Du kannst im eigenen Heft genauer festhalten, wen du gesehen hast.",
      "note": "Sport, Lager und Gemeinschaftserlebnisse dienten in HJ und BDM auch Erziehung, Kontrolle und Propaganda.",
      "choices": [
        {
          "label": "Die fehlenden Plätze beschreiben",
          "result": "Deine Notiz erzählt etwas, das auf dem Foto unsichtbar bleibt.",
          "target": "weg-4"
        },
        {
          "label": "Den Ablauf festhalten",
          "result": "Du erinnerst dich später daran, wie lange für das angeblich spontane Bild geprobt wurde.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3-1": {
      "chapter": 12,
      "place": "Das Mannschaftsfoto",
      "title": "Die Schwester auf dem Heimweg fragen",
      "art": 1,
      "text": "Sie war vor 1933 in einem anderen Verein. Ihr Foto von damals zeigt auch Ruth.",
      "note": "Sport, Lager und Gemeinschaftserlebnisse dienten in HJ und BDM auch Erziehung, Kontrolle und Propaganda.",
      "choices": [
        {
          "label": "Die Bilder nebeneinanderlegen",
          "result": "Der Vergleich macht den Ausschluss sichtbar.",
          "target": "weg-4"
        },
        {
          "label": "Die Schwester erzählen lassen",
          "result": "Du erfährst, welche Treffen sie durch die Gleichschaltung verloren hat.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3": {
      "chapter": 12,
      "place": "Berlin",
      "title": "Das Mannschaftsfoto",
      "art": 1,
      "text": "1935 soll ein neues Mannschaftsfoto entstehen. Seit der Suche nach Ruths altem Bild siehst du genauer hin, wer sich überhaupt vor die Kamera stellen darf. Eine Bildunterschrift ist schon vorbereitet. Auf ihr steht nichts über die Mädchen, die fehlen.",
      "note": "Sport, Lager und Gemeinschaftserlebnisse dienten in HJ und BDM auch Erziehung, Kontrolle und Propaganda.",
      "choices": [
        {
          "label": "Die Bildunterschrift lesen",
          "result": "",
          "target": "weg-3-0",
          "immediate": true
        },
        {
          "label": "Die Schwester auf dem Heimweg fragen",
          "result": "",
          "target": "weg-3-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Das Original bleibt dort, wo Ruth selbst danach greifen kann.",
        "bogen-0-10:1": "Zu deiner eigenen Erinnerung kommt ein zweiter, von Ruth erlaubter Ort für das Bild."
      },
      "previousText": "1935. Auf dem Sportplatz soll ein Foto entstehen. Die Kinder müssen warten, bis die Aufstellung stimmt. In der Zeitung wird das Bild später wie ein fröhlicher freiwilliger Nachmittag aussehen."
    },
    "weg-4-0": {
      "chapter": 13,
      "place": "Ein Brief nach Hause",
      "title": "Den Wortlaut mitbringen",
      "art": 1,
      "text": "Vater liest langsam und legt das Blatt neben den Wochenplan. Er möchte unterscheiden, was gefordert und was tatsächlich durchgesetzt wird.",
      "note": "Das Gesetz vom Dezember 1936 beanspruchte die gesamte deutsche Jugend für die HJ. Die Jugenddienstpflicht wurde 1939 näher geregelt.",
      "choices": [
        {
          "label": "Die Daten notieren",
          "result": "In deinem Heft bleiben Gesetz und spätere Vorschrift unterscheidbar.",
          "target": "weg-5"
        },
        {
          "label": "Den Wochenplan vergleichen",
          "result": "Du siehst, wie wenig freie Zeit nach Schule und Diensten bleibt.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4-1": {
      "chapter": 13,
      "place": "Ein Brief nach Hause",
      "title": "Die Mutter vom Nachmittag erzählen lassen",
      "art": 1,
      "text": "Sie merkt den Druck daran, dass Nachbarn nach jeder Abwesenheit fragen.",
      "note": "Das Gesetz vom Dezember 1936 beanspruchte die gesamte deutsche Jugend für die HJ. Die Jugenddienstpflicht wurde 1939 näher geregelt.",
      "choices": [
        {
          "label": "Ihre Beobachtung aufschreiben",
          "result": "Dein Heft bewahrt ein Beispiel für alltäglichen sozialen Zwang.",
          "target": "weg-5"
        },
        {
          "label": "Mit ihr den nächsten Nachmittag planen",
          "result": "Ein Besuch bei der Großmutter wird zwischen die Termine geschoben.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4": {
      "chapter": 13,
      "place": "Berlin",
      "title": "Ein Brief nach Hause",
      "art": 1,
      "text": "Ein Gesetz von 1936 beansprucht nun die Jugend für den Staat. An der Geschichte eures Vereins kannst du deinem Vater erklären, was das schon vor der vollständigen Dienstpflicht im Alltag bedeutete. Vater fragt nach dem Unterschied zwischen dem neuen Gesetz und dem Druck, den deine Schwester längst auf dem Sportplatz spürt.",
      "note": "Das Gesetz vom Dezember 1936 beanspruchte die gesamte deutsche Jugend für die HJ. Die Jugenddienstpflicht wurde 1939 näher geregelt.",
      "choices": [
        {
          "label": "Den Wortlaut mitbringen",
          "result": "",
          "target": "weg-4-0",
          "immediate": true
        },
        {
          "label": "Die Mutter vom Nachmittag erzählen lassen",
          "result": "",
          "target": "weg-4-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "1936. Im Gruppenraum wird das neue Gesetz über die Hitlerjugend vorgelesen. Vater fragt, ob jetzt schon alle Kinder zum Dienst gezwungen seien. Der gedruckte Text und die Drohungen im Raum klingen unterschiedlich."
    },
    "weg-5-0": {
      "chapter": 14,
      "place": "Die fremde Stimme im Radio",
      "title": "Mit dem Bruder über die Sendung sprechen",
      "art": 3,
      "text": "Er erinnert sich vor allem an die Musik. Du fragst nach den Menschen, deren Stimme fehlte.",
      "note": "Volksempfänger, Presse und öffentliche Veranstaltungen verbreiteten staatlich gelenkte Botschaften. Empfang und Wirkung waren nicht bei allen Menschen gleich.",
      "choices": [
        {
          "label": "Eine Frage im Heft festhalten",
          "result": "Später kannst du nachlesen, was die Sendung ausgelassen hat.",
          "target": "weg-9"
        },
        {
          "label": "Die Ankündigung mit der Schule vergleichen",
          "result": "Die Lehrerin bestätigt nur die Unterrichtszeit, keine der großen Behauptungen.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5-1": {
      "chapter": 14,
      "place": "Die fremde Stimme im Radio",
      "title": "Bei der Großmutter zuhören",
      "art": 3,
      "text": "Sie erzählt von einer Jugendgruppe, die vor 1933 selbst entschieden hat, wohin sie wanderte.",
      "note": "Volksempfänger, Presse und öffentliche Veranstaltungen verbreiteten staatlich gelenkte Botschaften. Empfang und Wirkung waren nicht bei allen Menschen gleich.",
      "choices": [
        {
          "label": "Nach einem alten Programm fragen",
          "result": "Ein vergilbtes Blatt zeigt Ziele, die heute niemand mehr wählen darf.",
          "target": "weg-9"
        },
        {
          "label": "Ihre Erinnerung datieren",
          "result": "Aus einer vagen Geschichte wird ein bestimmter Sonntag vor der Diktatur.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5": {
      "chapter": 14,
      "place": "Berlin",
      "title": "Die fremde Stimme im Radio",
      "art": 3,
      "text": "Im Radio beschreibt ein Funktionär eine angeblich glückliche Jugend. Du kennst ein Bild und eine fehlende Freundin, von denen seine Stimme nichts sagt. Dein Bruder merkt sich die Musik. Du hörst neben dem Lied die Behauptung, alle Jugendlichen hätten denselben Platz.",
      "note": "Volksempfänger, Presse und öffentliche Veranstaltungen verbreiteten staatlich gelenkte Botschaften. Empfang und Wirkung waren nicht bei allen Menschen gleich.",
      "choices": [
        {
          "label": "Mit dem Bruder über die Sendung sprechen",
          "result": "",
          "target": "weg-5-0",
          "immediate": true
        },
        {
          "label": "Bei der Großmutter zuhören",
          "result": "",
          "target": "weg-5-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-3-0:0": "Deine Notiz erzählt etwas, das auf dem Foto unsichtbar bleibt.",
        "weg-3-0:1": "Du erinnerst dich später daran, wie lange für das angeblich spontane Bild geprobt wurde.",
        "weg-3-1:0": "Der Vergleich macht den Ausschluss sichtbar.",
        "weg-3-1:1": "Du erfährst, welche Treffen sie durch die Gleichschaltung verloren hat."
      },
      "previousText": "1937. Nach einer Veranstaltung spricht im Radio ein Funktionär über das Glück der Jugend. Dein Bruder möchte hören, ob die Schule morgen früher endet. Zwischen der Ansprache und eurem Alltag klafft eine Lücke."
    },
    "weg-6-0": {
      "chapter": 12,
      "place": "Das verlorene Geschäft",
      "title": "Die angefangene Arbeit ansehen",
      "art": 2,
      "text": "Ein bestickter Kragen liegt fast fertig auf dem Tisch. Die Kundin hat ihn nie abgeholt.",
      "note": "Die Nürnberger Gesetze von 1935 entzogen jüdischen Menschen Rechte. Wirtschaftliche Verdrängung ging mit sozialer Isolation einher.",
      "choices": [
        {
          "label": "Ruth beim Auftrennen helfen",
          "result": "Aus dem alten Stück wird Material für einen anderen Auftrag.",
          "target": "weg-7"
        },
        {
          "label": "Das fertige Stück verwahren",
          "result": "Ruth behält eine Probe ihrer eigenen Arbeit.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6-1": {
      "chapter": 12,
      "place": "Das verlorene Geschäft",
      "title": "Die freie Stunde zum Lernen nutzen",
      "art": 2,
      "text": "Ruth will rechnen üben. Als Erwachsene möchte sie über ihr eigenes Geld bestimmen können.",
      "note": "Die Nürnberger Gesetze von 1935 entzogen jüdischen Menschen Rechte. Wirtschaftliche Verdrängung ging mit sozialer Isolation einher.",
      "choices": [
        {
          "label": "Mit ihren eigenen Zahlen rechnen",
          "result": "Ihr Heft zeigt, wie viel Arbeit in einem kleinen Auftrag steckt.",
          "target": "weg-7"
        },
        {
          "label": "Zusammen einen Brief formulieren",
          "result": "Ruth bittet eine Verwandte selbst um eine Einschätzung der Lage.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6": {
      "chapter": 12,
      "place": "Berlin",
      "title": "Das verlorene Geschäft",
      "art": 2,
      "text": "Der Kragen war erst eine Bestellung. 1935 verlieren Ruths Eltern weitere Kunden. Jetzt zeigt sich, wie aus einzelnen abgesagten Aufträgen eine Gefahr für die ganze Familie wird. Ein langjähriger Kunde möchte nicht mehr auf einer Rechnung des Ladens erscheinen. Auf dem Tisch liegt sein bestellter Stoff.",
      "note": "Die Nürnberger Gesetze von 1935 entzogen jüdischen Menschen Rechte. Wirtschaftliche Verdrängung ging mit sozialer Isolation einher.",
      "choices": [
        {
          "label": "Die angefangene Arbeit ansehen",
          "result": "",
          "target": "weg-6-0",
          "immediate": true
        },
        {
          "label": "Die freie Stunde zum Lernen nutzen",
          "result": "",
          "target": "weg-6-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Später kann sie erklären, was sie selbst daran geschaffen hat.",
        "bogen-1-10:1": "Wenn Ruth nach dem Stück fragt, wirst du wissen, welchen Schrank sie meint."
      },
      "previousText": "Herbst 1935. Ruths Vater hält ein Rundschreiben in der Hand. Ein langjähriger Kunde will nicht mehr auf der Rechnung erscheinen. Ruth zählt, wie viel Garn schon bezahlt ist und nun liegen bleibt."
    },
    "weg-7-0": {
      "chapter": 13,
      "place": "Ein Sommer mit Fahnen",
      "title": "Ruth durch die Straße begleiten",
      "art": 2,
      "text": "Ein Besucher fragt, ob das Viertel immer so festlich aussieht. Ruth möchte selbst antworten.",
      "note": "Das Regime inszenierte die Spiele als weltoffen. Sichtbare Zeichen der Ausgrenzung wurden zeitweise zurückgenommen, die Verfolgung blieb bestehen.",
      "choices": [
        {
          "label": "Ihr Raum lassen",
          "result": "Sie nennt eine konkrete Veränderung an ihrem eigenen Laden.",
          "target": "weg-8"
        },
        {
          "label": "Später die Veränderung festhalten",
          "result": "In eurem Heft bekommt die leere Stelle an der Wand einen Zusammenhang.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7-1": {
      "chapter": 13,
      "place": "Ein Sommer mit Fahnen",
      "title": "Im Laden bei den Bestellungen helfen",
      "art": 2,
      "text": "Durch die Menge vor dem Fenster kommen nur wenige Menschen herein. Ruth braucht Ruhe zum Arbeiten.",
      "note": "Das Regime inszenierte die Spiele als weltoffen. Sichtbare Zeichen der Ausgrenzung wurden zeitweise zurückgenommen, die Verfolgung blieb bestehen.",
      "choices": [
        {
          "label": "Den Nachmittag für ihre Arbeit freihalten",
          "result": "Sie beendet ein Stück, das sie einer Verwandten schenken möchte.",
          "target": "weg-8"
        },
        {
          "label": "Die Einnahmen gemeinsam zählen",
          "result": "Auf dem Papier passt der Festschmuck draußen kaum zur Lage der Familie.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7": {
      "chapter": 13,
      "place": "Berlin",
      "title": "Ein Sommer mit Fahnen",
      "art": 2,
      "text": "1936 stehen mehr Besucher als sonst vor dem Laden. Die Athleten der Olympischen Spiele sind überall im Gespräch. An Ruths tatsächlichen Möglichkeiten, eine eigene Bestellung zu bekommen, ändert der Fahnenschmuck wenig. Ein Besucher hält den Straßenschmuck für den gewöhnlichen Alltag. Ruth zeigt dir, wo vor kurzem noch ein antisemitisches Schild hing.",
      "note": "Das Regime inszenierte die Spiele als weltoffen. Sichtbare Zeichen der Ausgrenzung wurden zeitweise zurückgenommen, die Verfolgung blieb bestehen.",
      "choices": [
        {
          "label": "Ruth durch die Straße begleiten",
          "result": "",
          "target": "weg-7-0",
          "immediate": true
        },
        {
          "label": "Im Laden bei den Bestellungen helfen",
          "result": "",
          "target": "weg-7-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "1936. Während der Olympischen Spiele sehen Besucher ein geschmücktes Berlin. Ruth zeigt auf die Lücke, wo vorher ein antisemitisches Schild hing. Für ihre Familie sind die Verbote weiter wirksam."
    },
    "weg-8-0": {
      "chapter": 14,
      "place": "Ein Foto für die Verwandten",
      "title": "Ruth die Bilder aussuchen lassen",
      "art": 2,
      "text": "Auf dem schönsten Foto fehlt ihr kleiner Bruder. Auf dem anderen sehen alle etwas verwackelt aus.",
      "note": "Emigration war mit Visabestimmungen, Geld, Verlust des Besitzes und Trennungen verbunden. Sie stand nicht allen offen.",
      "choices": [
        {
          "label": "Den Bruder einen Gruß schreiben lassen",
          "result": "Die Tante bekommt ein Bild und seine eigene Handschrift.",
          "target": "weg-9"
        },
        {
          "label": "Das vollständige Familienbild nehmen",
          "result": "Ruth will, dass alle als Familie zu sehen sind.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8-1": {
      "chapter": 14,
      "place": "Ein Foto für die Verwandten",
      "title": "Mit der Mutter über die Adresse reden",
      "art": 2,
      "text": "Die Mutter hat den letzten Brief der Tante aufbewahrt. Der Straßenname ist schwer lesbar.",
      "note": "Emigration war mit Visabestimmungen, Geld, Verlust des Besitzes und Trennungen verbunden. Sie stand nicht allen offen.",
      "choices": [
        {
          "label": "Die Adresse gemeinsam entziffern",
          "result": "Der Umschlag wird in Ruths eigener Schrift fertig.",
          "target": "weg-9"
        },
        {
          "label": "Den Familienbrief dazulegen",
          "result": "Die Tante erhält Nachrichten von mehreren Generationen.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8": {
      "chapter": 14,
      "place": "Berlin",
      "title": "Ein Foto für die Verwandten",
      "art": 2,
      "text": "Die Tante im Ausland soll Ruth und ihre Arbeit auf einem Foto sehen können. Ein Bild wird wichtig, weil ein persönlicher Besuch immer schwerer vorstellbar ist. Für die Tante im Ausland sucht Ruth ein Bild der ganzen Familie. Das Atelier nimmt die Bestellung nicht mehr an.",
      "note": "Emigration war mit Visabestimmungen, Geld, Verlust des Besitzes und Trennungen verbunden. Sie stand nicht allen offen.",
      "choices": [
        {
          "label": "Ruth die Bilder aussuchen lassen",
          "result": "",
          "target": "weg-8-0",
          "immediate": true
        },
        {
          "label": "Mit der Mutter über die Adresse reden",
          "result": "",
          "target": "weg-8-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-6-0:0": "Aus dem alten Stück wird Material für einen anderen Auftrag.",
        "weg-6-0:1": "Ruth behält eine Probe ihrer eigenen Arbeit.",
        "weg-6-1:0": "Ihr Heft zeigt, wie viel Arbeit in einem kleinen Auftrag steckt.",
        "weg-6-1:1": "Ruth bittet eine Verwandte selbst um eine Einschätzung der Lage."
      },
      "previousText": "1937. Ruth möchte ihrer Tante im Ausland ein Familienfoto schicken. Im Atelier darf ihre Familie keinen Termin mehr bekommen. In eurer Küche liegt noch ein älteres Bild."
    },
    "weg-9-0": {
      "chapter": 15,
      "place": "Nach dem 9. November",
      "title": "Mit einer erwachsenen Verwandten nach den Sachen sehen",
      "art": 2,
      "text": "Im Raum liegt Glas. Ruths Tante kennt den Schrank und entscheidet, was mitgenommen werden kann.",
      "note": "Beim Novemberpogrom wurden Synagogen, Geschäfte und Wohnungen angegriffen. Jüdische Menschen wurden misshandelt, ermordet und massenhaft verschleppt. Die Gewalt war organisiert.",
      "choices": [
        {
          "label": "Das Heft zurückbringen",
          "result": "Ruth schlägt die Seite auf, auf der ihr zuletzt gerechnet habt.",
          "target": "weg-10"
        },
        {
          "label": "Die Tante die Stücke ordnen lassen",
          "result": "Ruth bekommt die Dinge zurück, die ihrer Familie besonders gehören.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9-1": {
      "chapter": 15,
      "place": "Nach dem 9. November",
      "title": "Bei Ruth bleiben",
      "art": 2,
      "text": "Sie möchte nicht immer wieder erzählen müssen, was geschehen ist. Auf dem Tisch liegt der Brief ihrer Verwandten.",
      "note": "Beim Novemberpogrom wurden Synagogen, Geschäfte und Wohnungen angegriffen. Jüdische Menschen wurden misshandelt, ermordet und massenhaft verschleppt. Die Gewalt war organisiert.",
      "choices": [
        {
          "label": "Mit ihr einen Gruß schreiben",
          "result": "Die Verwandten erfahren von Ruth selbst, wie es ihr geht.",
          "target": "weg-10"
        },
        {
          "label": "Eine Weile gemeinsam lesen",
          "result": "Für einen Nachmittag bestimmt Ruth selbst, womit sie sich beschäftigt.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9": {
      "chapter": 15,
      "place": "Berlin",
      "title": "Nach dem 9. November",
      "art": 12,
      "text": "Die Gewalt im November 1938 erreicht die Straße, in der du Ruths Schulheft abgegeben hast. Jetzt bittet sie dich um Dinge, die zu ihrem eigenen Leben gehören. Die Tante lebt in der Nähe. Bei ihr ist Ruth erreichbar und kann dir selbst sagen, was im beschädigten Laden liegt.",
      "note": "Beim Novemberpogrom wurden Synagogen, Geschäfte und Wohnungen angegriffen. Jüdische Menschen wurden misshandelt, ermordet und massenhaft verschleppt. Die Gewalt war organisiert.",
      "choices": [
        {
          "label": "Mit einer erwachsenen Verwandten nach den Sachen sehen",
          "result": "",
          "target": "weg-9-0",
          "immediate": true
        },
        {
          "label": "Bei Ruth bleiben",
          "result": "",
          "target": "weg-9-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Du hast die Regeln auf dem Sportplatz gelesen. Nun siehst du an einer konkreten Familie, wie weit die staatlich organisierte Verfolgung über ausgeschlossene Freizeit hinausgeht.",
        "weg-2-0:1": "Deine Schwester weiß, was es heißt, sich früheren Freundinnen nicht mehr öffentlich anschließen zu dürfen. Sie versteht, warum Ruth jetzt selbst entscheiden soll, wer zu ihr kommt.",
        "weg-2-1:0": "Vom Ordnen der Bestellkarten kennst du den Schrank im Laden. Ruths Tante kennt die Familie und entscheidet mit Ruth über ihre Sachen.",
        "weg-2-1:1": "Du erkennst Ruths Rechenheft an der geknickten Ecke. Sie konnte dir beim gemeinsamen Lernen vieles erklären, das heute niemand stellvertretend für sie erzählen kann."
      },
      "previousText": "1938. Als du zu Ruths Straße kommst, ist das Fenster eingeschlagen. Erwachsene stehen herum. Ruth ist bei ihrer Tante im selben Viertel. Sie bittet um ihr Rechenheft und den Kragen aus der Werkstatt."
    },
    "weg-10-0": {
      "chapter": 16,
      "place": "Eine Schulmappe bleibt zu Hause",
      "title": "Ruth nach ihrem Lernwunsch fragen",
      "art": 0,
      "text": "Sie möchte Englisch üben. Eine Verwandte hat ein kleines Wörterbuch geschickt.",
      "note": "Am 15. November 1938 schloss ein Erlass jüdische Schülerinnen und Schüler aus öffentlichen Schulen aus. Bildungsmöglichkeiten wurden stark eingeschränkt.",
      "choices": [
        {
          "label": "Alltagswörter zusammen lesen",
          "result": "Ruth sucht selbst aus, welche Wörter sie zuerst braucht.",
          "target": "weg-11"
        },
        {
          "label": "Ihr ein leeres Vokabelheft geben",
          "result": "Sie kann unabhängig von deinen Besuchen weiterlernen.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-1": {
      "chapter": 16,
      "place": "Eine Schulmappe bleibt zu Hause",
      "title": "Mit Ruths Tante das Material ordnen",
      "art": 0,
      "text": "In der Mappe liegen Zeugnisse, ein Foto und ungeordnete Schulblätter. Platz für ein ganzes Leben haben sie nicht.",
      "note": "Am 15. November 1938 schloss ein Erlass jüdische Schülerinnen und Schüler aus öffentlichen Schulen aus. Bildungsmöglichkeiten wurden stark eingeschränkt.",
      "choices": [
        {
          "label": "Die Zeugnisse beschriften",
          "result": "Ruth kann später nachweisen, welche Schule sie einmal besucht hat.",
          "target": "weg-11"
        },
        {
          "label": "Ruth die Auswahl lassen",
          "result": "Sie entscheidet selbst, welches Stück sie für ihre Erinnerung behält.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-spur": {
      "chapter": 16,
      "place": "Eine Schulmappe bleibt zu Hause",
      "title": "Die beiden alten Lesebücher vergleichen",
      "art": 0,
      "text": "Ruth erinnert sich an die fehlende Geschichte. Als du sie darauf ansprichst, möchte sie eine eigene Geschichte schreiben, die mit einer Rechnung im Laden beginnt. Du kannst helfen, aber die Worte gehören ihr.",
      "note": "Am 15. November 1938 schloss ein Erlass jüdische Schülerinnen und Schüler aus öffentlichen Schulen aus. Bildungsmöglichkeiten wurden stark eingeschränkt.",
      "choices": [
        {
          "label": "Ihr die Seiten binden",
          "result": "Ruth erhält ein kleines eigenes Heft für die Reisevorbereitung.",
          "target": "weg-11"
        },
        {
          "label": "Eine von ihr bestimmte Stelle abschreiben",
          "result": "Mit ihrer Erlaubnis bleibt ein Stück ihrer Erzählung auch bei dir.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10": {
      "chapter": 16,
      "place": "Berlin",
      "title": "Eine Schulmappe bleibt zu Hause",
      "art": 0,
      "text": "Als öffentliche Schulen für jüdische Kinder geschlossen werden, hat die leere Bank vom Beginn eine neue, staatlich erzwungene Bedeutung. Was Ruth als Nächstes lernt, will sie mitentscheiden. Auf dem Tisch liegen die Schulmappe und ein Wörterbuch. Ruth fragt dich nach einem Nachmittag zum Lernen.",
      "note": "Am 15. November 1938 schloss ein Erlass jüdische Schülerinnen und Schüler aus öffentlichen Schulen aus. Bildungsmöglichkeiten wurden stark eingeschränkt.",
      "choices": [
        {
          "label": "Ruth nach ihrem Lernwunsch fragen",
          "result": "",
          "target": "weg-10-0",
          "immediate": true
        },
        {
          "label": "Mit Ruths Tante das Material ordnen",
          "result": "",
          "target": "weg-10-1",
          "immediate": true
        },
        {
          "label": "Die beiden alten Lesebücher vergleichen",
          "result": "",
          "target": "weg-10-spur",
          "immediate": true,
          "requires": "weg-1-0"
        }
      ],
      "recalls": {},
      "previousText": "Nach dem Novemberpogrom dürfen jüdische Kinder keine öffentlichen deutschen Schulen mehr besuchen. Ruth nimmt ihre Mappe vom Haken. Sie möchte trotzdem lernen und sich auf die Zukunft vorbereiten."
    },
    "weg-11-0": {
      "chapter": 17,
      "place": "Der Abschied im Frühjahr",
      "title": "Ihr das alte Schulheft anbieten",
      "art": 13,
      "text": "Zwischen den Seiten liegt ein Zettel mit eurer ersten Rechenaufgabe. Ruth lächelt und faltet ihn klein.",
      "note": "Kindertransporte retteten nach dem Novemberpogrom vor allem jüdische Kinder. Die Trennung von Eltern war oft dauerhaft. Das spätere Schicksal dieser erfundenen Familie bleibt offen.",
      "choices": [
        {
          "label": "Ruth die Seite auswählen lassen",
          "result": "Nur die kleine Seite kommt mit. Das schwere Heft bleibt bei dir.",
          "target": "schluss-0"
        },
        {
          "label": "Die nächste freie Seite beschriften",
          "result": "Ihr schreibt beide denselben Tag auf, in zwei verschiedenen Heften.",
          "target": "schluss-0"
        }
      ],
      "recalls": {}
    },
    "weg-11-1": {
      "chapter": 17,
      "place": "Der Abschied im Frühjahr",
      "title": "Eine Adresse vereinbaren",
      "art": 13,
      "text": "Ruth kennt ihre endgültige Unterkunft noch nicht. Ihre Tante kann vorläufig Nachrichten entgegennehmen.",
      "note": "Kindertransporte retteten nach dem Novemberpogrom vor allem jüdische Kinder. Die Trennung von Eltern war oft dauerhaft. Das spätere Schicksal dieser erfundenen Familie bleibt offen.",
      "choices": [
        {
          "label": "Die Anschrift langsam wiederholen",
          "result": "Beide Familien besitzen dieselbe Abschrift.",
          "target": "schluss-1"
        },
        {
          "label": "Ruth einen ersten Brief mitgeben",
          "result": "Sie kann deine Worte lesen, wenn der Zug längst abgefahren ist.",
          "target": "schluss-1"
        }
      ],
      "recalls": {}
    },
    "weg-11": {
      "chapter": 17,
      "place": "Berlin",
      "title": "Der Abschied im Frühjahr",
      "art": 13,
      "text": "Ein Platz auf einem Kindertransport ist gefunden. Die Arbeit am Kragen, das alte Bild und ein Heft passen vielleicht in einen Koffer. Die Entscheidung darüber gehört Ruth. Am Fenster des Wagens bleibt gerade noch Zeit für eure letzte Abmachung.",
      "note": "Kindertransporte retteten nach dem Novemberpogrom vor allem jüdische Kinder. Die Trennung von Eltern war oft dauerhaft. Das spätere Schicksal dieser erfundenen Familie bleibt offen.",
      "choices": [
        {
          "label": "Ihr das alte Schulheft anbieten",
          "result": "",
          "target": "weg-11-0",
          "immediate": true
        },
        {
          "label": "Eine Adresse vereinbaren",
          "result": "",
          "target": "weg-11-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "In den nächsten Jahren beobachtest du, was hinter den sportlichen Angeboten steht.",
        "weg-2-0:1": "Sie begleitet dich zum nächsten Gespräch über die Mitgliedschaft.",
        "weg-2-1:0": "Du erlebst die nächsten Jahre aus der Nähe ihrer Werkbank.",
        "weg-2-1:1": "Ihr vereinbart einen festen Nachmittag, solange es möglich bleibt."
      },
      "previousText": "1939. Für Ruth ist ein Platz auf einem Kindertransport nach Großbritannien gefunden worden. Ihre Eltern bleiben zunächst zurück. Auf dem Bahnsteig ist ein Koffer pro Kind zu sehen. Ruth entscheidet, was sie von dir mitnimmt."
    },
    "bogen-0-0": {
      "chapter": 4,
      "art": 4,
      "note": "Die Gleichschaltung von Verbänden und der Ausschluss jüdischer Mitglieder verliefen örtlich und zeitlich unterschiedlich. Der beschriebene Verein ist fiktiv.",
      "place": "Berlin",
      "title": "Der verschwundene Vereinsstempel",
      "text": "Berlin 1934. An der alten Turnhalle ist das Schild abgeschraubt. Lotte hat Ruth versprochen, ein Foto der früheren Mädchenmannschaft wiederzufinden. Ruth steht darauf als Torhüterin. Das neue Gruppenbild soll so aussehen, als habe es diese Mannschaft nie gegeben.",
      "choices": [
        {
          "label": "Den früheren Gerätewart fragen",
          "result": "Er erinnert sich an eine Mappe im Schrank der Halle.",
          "target": "bogen-0-1"
        },
        {
          "label": "In den Unterlagen der Schwester suchen",
          "result": "Auf einer Einladung steht der Name der Fotografin.",
          "target": "bogen-0-1"
        }
      ],
      "recalls": {}
    },
    "bogen-0-1": {
      "chapter": 5,
      "art": 4,
      "note": "Die Gleichschaltung von Verbänden und der Ausschluss jüdischer Mitglieder verliefen örtlich und zeitlich unterschiedlich. Der beschriebene Verein ist fiktiv.",
      "place": "Berlin",
      "title": "Die Schlüssel der Halle",
      "text": "Der Gerätewart hat heute für eine Stunde Zutritt. Die Fotografin ist zur gleichen Zeit im Nachbarviertel erreichbar. In der Halle könntest du den Originalabzug finden. Im Atelier erfährst du vielleicht, wer außer euch eine Kopie besitzt. Ruth möchte selbst über ihr Bild bestimmen.",
      "choices": [
        {
          "label": "Den Gerätewart begleiten",
          "result": "Du nimmst die alte Vereinsmappe in Empfang.",
          "target": "bogen-0-2"
        },
        {
          "label": "Die Fotografin besuchen",
          "result": "Sie legt ihre frühere Kundenkartei auf die Werkbank.",
          "target": "bogen-0-5"
        }
      ],
      "recalls": {}
    },
    "bogen-0-2": {
      "chapter": 6,
      "art": 5,
      "note": "Die Gleichschaltung von Verbänden und der Ausschluss jüdischer Mitglieder verliefen örtlich und zeitlich unterschiedlich. Der beschriebene Verein ist fiktiv.",
      "place": "Berlin",
      "title": "Ein Schrank ohne Schild",
      "text": "Im Schrank riecht es nach Leder. Hinter den Bällen stecken Bögen mit Turnfolgen. Auf einem steht Ruths Name mit Bleistift. Der Gerätewart will alles in eine Kiste für die neue Gruppe legen. Ein Foto ist noch nicht zu sehen.",
      "choices": [
        {
          "label": "Die Mappe Blatt für Blatt durchgehen",
          "result": "Zwischen zwei Programmen findest du den Rand eines Fotos.",
          "target": "bogen-0-3"
        },
        {
          "label": "Nach dem ursprünglichen Album fragen",
          "result": "Der Gerätewart erinnert sich an ein lose eingelegtes Mannschaftsbild.",
          "target": "bogen-0-3"
        }
      ],
      "recalls": {}
    },
    "bogen-0-3": {
      "chapter": 7,
      "art": 6,
      "note": "Die Gleichschaltung von Verbänden und der Ausschluss jüdischer Mitglieder verliefen örtlich und zeitlich unterschiedlich. Der beschriebene Verein ist fiktiv.",
      "place": "Berlin",
      "title": "Der Name am Rand",
      "text": "Ruth trägt auf dem Bild die Schirmmütze schief. Unter den Mädchen stehen fünf Namen, zwei fehlen. Ein neues Etikett überdeckt den alten Vereinsnamen. Wer das Bild nur flüchtig ansieht, könnte es für eine Aufnahme der neuen Gruppe halten.",
      "choices": [
        {
          "label": "Die alte Beschriftung getrennt abschreiben",
          "result": "Die Herkunft des Bildes bleibt erhalten, ohne den Abzug zu beschädigen.",
          "target": "bogen-0-4"
        },
        {
          "label": "Den Gerätewart nach dem Jahr fragen",
          "result": "Er erinnert sich an den Wettkampf vor Auflösung der alten Gruppe.",
          "target": "bogen-0-4"
        }
      ],
      "recalls": {}
    },
    "bogen-0-4": {
      "chapter": 8,
      "art": 5,
      "note": "Die Gleichschaltung von Verbänden und der Ausschluss jüdischer Mitglieder verliefen örtlich und zeitlich unterschiedlich. Der beschriebene Verein ist fiktiv.",
      "place": "Berlin",
      "title": "Ein Bild für die Gruppe?",
      "text": "Eine Gruppenführerin bemerkt das Foto. Sie möchte es mit einem neuen Titel in den Raum hängen und fragt dich nach den Namen. Du kannst nicht für die Mädchen auf dem Bild zustimmen. Ruth weiß noch nichts von diesem Vorschlag.",
      "choices": [
        {
          "label": "Eine Entscheidung der Abgebildeten erbitten",
          "result": "Das Foto bleibt vorerst in der Mappe.",
          "target": "bogen-0-8"
        },
        {
          "label": "Nur auf die frühere Herkunft hinweisen",
          "result": "Die Gruppenführerin legt den Abzug beiseite, weil er nicht zu ihrem vorgesehenen Titel passt.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-5": {
      "chapter": 6,
      "art": 6,
      "note": "Ein Foto zeigt eine gewählte Aufstellung und einen Ausschnitt. Bildunterschrift, Entstehungsdatum und spätere Nutzung können seine Aussage verändern.",
      "place": "Berlin",
      "title": "Die Schachtel im Atelier",
      "text": "In der Kartei stehen Termine und Namen von Vereinen. Die Fotografin kann kein Negativ suchen, solange ihr der Monat fehlt. An deinem Vereinszettel ist der Rand eingerissen. Du erinnerst dich an eine Pflanze auf dem Gruppenbild, aber kaum an die Jahreszeit.",
      "choices": [
        {
          "label": "Den damaligen Spielplan heranziehen",
          "result": "Ein verlegtes Turnier erklärt den ungewöhnlichen Termin im Frühsommer.",
          "target": "bogen-0-6"
        },
        {
          "label": "Die Fotografin nach dem Aufnahmeort fragen",
          "result": "Sie erkennt die Backsteinwand eines bestimmten Schulhofs.",
          "target": "bogen-0-6"
        }
      ],
      "recalls": {}
    },
    "bogen-0-6": {
      "chapter": 7,
      "art": 6,
      "note": "Ein Foto zeigt eine gewählte Aufstellung und einen Ausschnitt. Bildunterschrift, Entstehungsdatum und spätere Nutzung können seine Aussage verändern.",
      "place": "Berlin",
      "title": "Der unverkleinerte Rand",
      "text": "Auf dem vollständigen Abzug steht links ein weiteres Mädchen, das auf dem gedruckten Vereinsblatt fehlt. Die Fotografin schnitt das Bild für das Format zu. An sich ist das alltäglich. Für Ruth verändert der Rand aber die Erinnerung an ihre Mannschaft.",
      "choices": [
        {
          "label": "Den ganzen Abzug bestellen",
          "result": "Ruth wird selbst entscheiden können, wie viel vom Bild sie zeigen möchte.",
          "target": "bogen-0-7"
        },
        {
          "label": "Die beiden Ausschnitte vergleichen",
          "result": "Die Fotografin erklärt, wo der Bildrand für das Vereinsblatt entstehen musste.",
          "target": "bogen-0-7"
        }
      ],
      "recalls": {}
    },
    "bogen-0-7": {
      "chapter": 8,
      "art": 6,
      "note": "Ein Foto zeigt eine gewählte Aufstellung und einen Ausschnitt. Bildunterschrift, Entstehungsdatum und spätere Nutzung können seine Aussage verändern.",
      "place": "Berlin",
      "title": "Wer den Abzug bezahlt",
      "text": "Für einen neuen Abzug braucht die Fotografin Papier und Geld. Lottes Taschengeld reicht knapp. Ein ehemaliges Vereinsmitglied würde gern bezahlen, möchte das Foto aber im neuen Vereinsraum aufhängen. Damit ginge die Entscheidung über das Bild aus Ruths Händen.",
      "choices": [
        {
          "label": "Den kleinen Abzug selbst bezahlen",
          "result": "Du kannst ihn Ruth bringen, ohne eine öffentliche Ausstellung versprochen zu haben.",
          "target": "bogen-0-8"
        },
        {
          "label": "Eine Ausleihe mit Rückgabezeit vereinbaren",
          "result": "Die Fotografin verleiht den vorhandenen Abzug, damit Ruth ihn zuerst sieht.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-8": {
      "chapter": 9,
      "art": 11,
      "note": "Die Gleichschaltung von Verbänden und der Ausschluss jüdischer Mitglieder verliefen örtlich und zeitlich unterschiedlich. Der beschriebene Verein ist fiktiv.",
      "place": "Berlin",
      "title": "Ruth sieht den Ball",
      "text": "Im Laden streicht Ruth mit dem Finger über den Ball im Foto. „Da hat Else mir gerade zugespielt.“ Du hattest das Mädchen am Rand nicht gekannt. Ruth spricht über ein Spiel und über eine Freundin; sie möchte nicht nur über Ausschluss befragt werden.",
      "choices": [
        {
          "label": "Ruths eigenen Bildtitel notieren",
          "result": "Unter der Aufnahme steht erstmals, woran die Torhüterin sich selbst erinnert.",
          "target": "bogen-0-9"
        },
        {
          "label": "Ihr Zeit mit dem Foto lassen",
          "result": "Du hörst die Geschichte erst, als Ruth von sich aus den nächsten Satz sagt.",
          "target": "bogen-0-9"
        }
      ],
      "recalls": {
        "bogen-0-4:0": "Das Foto bleibt vorerst in der Mappe.",
        "bogen-0-4:1": "Die Gruppenführerin legt den Abzug beiseite, weil er nicht zu ihrem vorgesehenen Titel passt.",
        "bogen-0-7:0": "Du kannst ihn Ruth bringen, ohne eine öffentliche Ausstellung versprochen zu haben.",
        "bogen-0-7:1": "Die Fotografin verleiht den vorhandenen Abzug, damit Ruth ihn zuerst sieht."
      }
    },
    "bogen-0-9": {
      "chapter": 10,
      "art": 6,
      "note": "Die Gleichschaltung von Verbänden und der Ausschluss jüdischer Mitglieder verliefen örtlich und zeitlich unterschiedlich. Der beschriebene Verein ist fiktiv.",
      "place": "Berlin",
      "title": "Das zweite Album",
      "text": "Die Schwester klebt neue Sportbilder ein. Zwischen ihren Bildern und Ruths Foto liegt gerade ein Jahr. Sie fragt, warum du das alte aufbewahrst. Du möchtest ihr die Veränderung zeigen, ohne Ruth eine Vorführung zuzumuten.",
      "choices": [
        {
          "label": "Die beiden Vereinsnamen vergleichen",
          "result": "Die Schwester sieht, dass dieselbe Halle zwei verschiedenen Organisationen diente.",
          "target": "bogen-0-10"
        },
        {
          "label": "Sie bitten, ihre eigene Erinnerung zu schreiben",
          "result": "Eine zweite Sicht bleibt erhalten. Ruths Worte werden nicht vereinnahmt.",
          "target": "bogen-0-10"
        }
      ],
      "recalls": {}
    },
    "bogen-0-10": {
      "chapter": 11,
      "art": 7,
      "note": "Die Gleichschaltung von Verbänden und der Ausschluss jüdischer Mitglieder verliefen örtlich und zeitlich unterschiedlich. Der beschriebene Verein ist fiktiv.",
      "place": "Berlin",
      "title": "Der Umschlag im Laden",
      "text": "Ruth faltet braunes Papier um das Foto. „Wenn ich irgendwann einen Koffer packe, will ich nicht erst suchen.“ Noch weiß niemand, was die nächsten Jahre bringen. Du kannst für diesen einen Umschlag eine Abmachung treffen.",
      "choices": [
        {
          "label": "Ruth den Umschlag lassen",
          "result": "Das Original bleibt dort, wo Ruth selbst danach greifen kann.",
          "target": "weg-3"
        },
        {
          "label": "Mit ihrer Erlaubnis eine Kopie im Schulheft aufbewahren",
          "result": "Zu deiner eigenen Erinnerung kommt ein zweiter, von Ruth erlaubter Ort für das Bild.",
          "target": "weg-3"
        }
      ],
      "recalls": {}
    },
    "ausklang-0": {
      "chapter": 18,
      "art": 13,
      "note": "Die Gleichschaltung von Verbänden und der Ausschluss jüdischer Mitglieder verliefen örtlich und zeitlich unterschiedlich. Der beschriebene Verein ist fiktiv.",
      "place": "Was Ruth mitnimmt",
      "title": "Der Name unter der Mannschaft",
      "text": "Am Bahnsteig fragt Ruth noch einmal nach dem Bild aus der Turnhalle. Auf ihm gehört sie ganz selbstverständlich zur Mannschaft. Auf dem heutigen Bahnsteig muss sie sich von den Eltern trennen. Die Aufnahme kann diese Geschichte tragen, solange Ruth selbst über den Bildtext bestimmt.",
      "choices": [
        {
          "label": "Ruth den Bildtext sprechen lassen",
          "result": "",
          "target": "epilog-0-0",
          "immediateEnd": true
        },
        {
          "label": "Den Umschlag ohne Beschriftung mitgeben",
          "result": "",
          "target": "epilog-0-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Das Original bleibt dort, wo Ruth selbst danach greifen kann.",
        "bogen-0-10:1": "Zu deiner eigenen Erinnerung kommt ein zweiter, von Ruth erlaubter Ort für das Bild."
      }
    },
    "ausklang-1": {
      "chapter": 18,
      "art": 13,
      "note": "Ein Foto zeigt eine gewählte Aufstellung und einen Ausschnitt. Bildunterschrift, Entstehungsdatum und spätere Nutzung können seine Aussage verändern.",
      "place": "Was Ruth mitnimmt",
      "title": "Der ganze Bildrand",
      "text": "Vor der Abfahrt öffnet Ruth den Umschlag mit dem Atelierbild. Gerade das Mädchen am Rand hatte auf der gekürzten Fassung gefehlt. Im Koffer ist wenig Platz. Die Entscheidung, was bleibt, liegt bei Ruth; du kannst ihr zwei echte Möglichkeiten anbieten.",
      "choices": [
        {
          "label": "Die kleine Kopie im Schulheft aufbewahren",
          "result": "",
          "target": "epilog-1-0",
          "immediateEnd": true
        },
        {
          "label": "Das vollständige Bild für ihren Koffer einschlagen",
          "result": "",
          "target": "epilog-1-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Das Original bleibt dort, wo Ruth selbst danach greifen kann.",
        "bogen-0-10:1": "Zu deiner eigenen Erinnerung kommt ein zweiter, von Ruth erlaubter Ort für das Bild."
      }
    },
    "bogen-1-0": {
      "chapter": 4,
      "art": 7,
      "note": "Jüdische Gewerbetreibende erlebten ab 1933 Boykotte, Diskriminierung und den Verlust von Kundschaft. Die Entrechtung verschärfte sich in den Folgejahren.",
      "place": "Berlin",
      "title": "Der Kragen im Schaufenster",
      "text": "Ruth zieht einen angefangenen Kragen aus der Schublade. Es ist ihre erste eigene Bestellung. Die Kundin hat den Abholtermin verstreichen lassen, seit Nachbarn vor dem Laden tuscheln. Ruth möchte herausfinden, ob sie den Auftrag noch fertigstellen soll. Sie bittet dich um Begleitung.",
      "choices": [
        {
          "label": "Das Bestellmaß ansehen",
          "result": "Im Saum steckt ein Zettel mit zwei verschiedenen Längen.",
          "target": "bogen-1-1"
        },
        {
          "label": "Ruth fragen, was ihr daran wichtig ist",
          "result": "Sie will selbst entscheiden können, ob sie ihre Arbeit verkauft oder behält.",
          "target": "bogen-1-1"
        }
      ],
      "recalls": {}
    },
    "bogen-1-1": {
      "chapter": 5,
      "art": 7,
      "note": "Jüdische Gewerbetreibende erlebten ab 1933 Boykotte, Diskriminierung und den Verlust von Kundschaft. Die Entrechtung verschärfte sich in den Folgejahren.",
      "place": "Berlin",
      "title": "Die ausbleibende Kundin",
      "text": "Ruth könnte die Kundin persönlich fragen. Ihre Tante bietet an, stattdessen einen kleinen Mustersatz aus dem Kragen zu machen und anderswo nach Arbeit zu suchen. Ruth schwankt zwischen dem offenen Anspruch und einer neuen Möglichkeit. Sie fragt, wobei du sie unterstützen kannst.",
      "choices": [
        {
          "label": "Mit Ruth nach der Kundin sehen",
          "result": "Ruth steckt ihren Bestellschein ein und geht selbst voraus.",
          "target": "bogen-1-2"
        },
        {
          "label": "Bei der Tante einen Mustersatz anlegen",
          "result": "Die Tante räumt den hellsten Platz am Fenster für die Näharbeit frei.",
          "target": "bogen-1-5"
        }
      ],
      "recalls": {}
    },
    "bogen-1-2": {
      "chapter": 6,
      "art": 9,
      "note": "Jüdische Gewerbetreibende erlebten ab 1933 Boykotte, Diskriminierung und den Verlust von Kundschaft. Die Entrechtung verschärfte sich in den Folgejahren.",
      "place": "Berlin",
      "title": "Die fremde Haustür",
      "text": "Die Kundin lässt euch im Flur warten. Eine Nachbarin hört mit. Ruth hält ihren Auftrag fest und möchte eine klare Antwort, ohne hier zum Gegenstand eines Hausgesprächs zu werden. Du stehst neben ihr, es ist ihre Verhandlung.",
      "choices": [
        {
          "label": "Ruth ein Gespräch ohne Zuhörer ermöglichen",
          "result": "Die Kundin kommt bis zur Treppe hinunter, wo Ruth ihre Frage selbst stellen kann.",
          "target": "bogen-1-3"
        },
        {
          "label": "Ruth beim vereinbarten Abholtag beistehen",
          "result": "Du bestätigst nur den Termin, bei dem du dabei warst.",
          "target": "bogen-1-3"
        }
      ],
      "recalls": {}
    },
    "bogen-1-3": {
      "chapter": 7,
      "art": 9,
      "note": "Jüdische Gewerbetreibende erlebten ab 1933 Boykotte, Diskriminierung und den Verlust von Kundschaft. Die Entrechtung verschärfte sich in den Folgejahren.",
      "place": "Berlin",
      "title": "Die stumme Anprobe",
      "text": "Die Kundin erklärt, der Kragen passe nicht mehr zum Kleid. Vor einem Monat war er genau dafür bestellt. Ruth zeigt ihr zwei angefangene Nähte. Eine Änderung wäre möglich, würde aber einen weiteren Arbeitstag kosten. Die Kundin bietet nur den alten Preis.",
      "choices": [
        {
          "label": "Ruth die Mehrarbeit ausrechnen helfen",
          "result": "Die Kundin sieht die zusätzliche Zeit und muss über einen neuen Auftrag entscheiden.",
          "target": "bogen-1-4"
        },
        {
          "label": "Eine klare Absage erbitten",
          "result": "Ruth gewinnt ihr Stück zurück, statt weiter für eine ungewisse Abholung zu arbeiten.",
          "target": "bogen-1-4"
        }
      ],
      "recalls": {}
    },
    "bogen-1-4": {
      "chapter": 8,
      "art": 8,
      "note": "Jüdische Gewerbetreibende erlebten ab 1933 Boykotte, Diskriminierung und den Verlust von Kundschaft. Die Entrechtung verschärfte sich in den Folgejahren.",
      "place": "Berlin",
      "title": "Die Münze auf dem Sims",
      "text": "Die Kundin legt schließlich eine kleine Münze für das Material hin. Das ist weniger als der Lohn, auf den Ruth gehofft hatte. Sie möchte ihre Arbeit trotzdem nicht verschenken. Draußen fragt sie dich, wie sie das zu Hause erklären soll.",
      "choices": [
        {
          "label": "Die geleisteten Stunden gemeinsam aufschreiben",
          "result": "Ruth kann ihren Eltern den Unterschied zwischen Material und Arbeit zeigen.",
          "target": "bogen-1-8"
        },
        {
          "label": "Ruth den Kragen mitnehmen lassen",
          "result": "Das Werkstück bleibt ein Beleg ihres Könnens für die nächste mögliche Kundschaft.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-5": {
      "chapter": 6,
      "art": 8,
      "note": "Ruth und ihre Werkstücke sind erfunden. Die Erzählung zeigt den wirtschaftlichen Druck und lässt der Figur ihre eigenen Interessen und Entscheidungen.",
      "place": "Berlin",
      "title": "Sechs kleine Stoffstücke",
      "text": "Die Tante legt sechs ungleiche Stoffstücke auf den Tisch. „Wer hier hereinkommt, soll sehen, was du kannst.“ Ein Mustersatz braucht saubere Beispiele. Ruths Material würde für einen großen Kragen oder mehrere kleine Proben reichen.",
      "choices": [
        {
          "label": "Je eine Naht auf eine Probe setzen",
          "result": "Aus einem Auftrag werden mehrere erkennbare Arbeitsgänge.",
          "target": "bogen-1-6"
        },
        {
          "label": "Einen vollständigen kleinen Kragen fertigen",
          "result": "Eine Kundin kann das fertige Stück später wirklich anprobieren.",
          "target": "bogen-1-6"
        }
      ],
      "recalls": {}
    },
    "bogen-1-6": {
      "chapter": 7,
      "art": 8,
      "note": "Ruth und ihre Werkstücke sind erfunden. Die Erzählung zeigt den wirtschaftlichen Druck und lässt der Figur ihre eigenen Interessen und Entscheidungen.",
      "place": "Berlin",
      "title": "Die Rechnung der Tante",
      "text": "Die Tante kennt eine Kundin außerhalb der Straße, doch die Fahrt kostet Geld. Wenn Ruth ihre Proben mitgibt, sieht sie die Reaktion nicht selbst. Wenn sie mitfährt, fehlt sie einen Nachmittag im Laden. Sie möchte auf dem Bestellschein ihren eigenen Namen lesen.",
      "choices": [
        {
          "label": "Ruth eine Fahrt ermöglichen",
          "result": "Du hilfst im Laden, während sie ihre eigene Arbeit vorstellt.",
          "target": "bogen-1-7"
        },
        {
          "label": "Die Stücke mit ihren Preisen kennzeichnen",
          "result": "Die Tante kann das vereinbarte Angebot weitergeben, ohne den Preis zu verändern.",
          "target": "bogen-1-7"
        }
      ],
      "recalls": {}
    },
    "bogen-1-7": {
      "chapter": 8,
      "art": 9,
      "note": "Ruth und ihre Werkstücke sind erfunden. Die Erzählung zeigt den wirtschaftlichen Druck und lässt der Figur ihre eigenen Interessen und Entscheidungen.",
      "place": "Berlin",
      "title": "Die Antwort auf dünnem Papier",
      "text": "Eine mögliche Kundin schreibt zurück. Sie nennt Ruths Arbeit „hübsche Kleinigkeiten“ und bietet kaum mehr als das Garn kostet. Die Tante will keinen Auftrag annehmen, der Ruth arm arbeitet. Ruth möchte aber eine Tür offenlassen.",
      "choices": [
        {
          "label": "Nur ein einzelnes bezahltes Probestück anbieten",
          "result": "Ruth bindet sich nicht an einen ganzen schlecht bezahlten Stapel.",
          "target": "bogen-1-8"
        },
        {
          "label": "Den tatsächlichen Aufwand dazuschreiben",
          "result": "Die Kundin erhält eine ruhige Rechnung und kann selbst darauf antworten.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-8": {
      "chapter": 9,
      "art": 11,
      "note": "Jüdische Gewerbetreibende erlebten ab 1933 Boykotte, Diskriminierung und den Verlust von Kundschaft. Die Entrechtung verschärfte sich in den Folgejahren.",
      "place": "Berlin",
      "title": "Ruths eigene Seite",
      "text": "Im Rechenheft zwischen euren Aufgaben steht nun eine kleine Kalkulation. Die letzte Zahl bleibt offen. Wie viel ihre Arbeit wert ist, lässt sich an den eingegangenen Münzen allein nicht ablesen. Ein Mitschüler möchte das Heft für die Schule ausleihen.",
      "choices": [
        {
          "label": "Ruth die Seite heraustrennen lassen",
          "result": "Sie entscheidet selbst, welche Zahlen privat bleiben.",
          "target": "bogen-1-9"
        },
        {
          "label": "Nur die Schulaufgaben abschreiben",
          "result": "Der Mitschüler erhält die Aufgabe; die Rechnung bleibt im Laden.",
          "target": "bogen-1-9"
        }
      ],
      "recalls": {
        "bogen-1-4:0": "Ruth kann ihren Eltern den Unterschied zwischen Material und Arbeit zeigen.",
        "bogen-1-4:1": "Das Werkstück bleibt ein Beleg ihres Könnens für die nächste mögliche Kundschaft.",
        "bogen-1-7:0": "Ruth bindet sich nicht an einen ganzen schlecht bezahlten Stapel.",
        "bogen-1-7:1": "Die Kundin erhält eine ruhige Rechnung und kann selbst darauf antworten."
      }
    },
    "bogen-1-9": {
      "chapter": 10,
      "art": 6,
      "note": "Jüdische Gewerbetreibende erlebten ab 1933 Boykotte, Diskriminierung und den Verlust von Kundschaft. Die Entrechtung verschärfte sich in den Folgejahren.",
      "place": "Berlin",
      "title": "Das Foto in der Schublade",
      "text": "Unter dem Heft kommt ein Bild aus der alten Schulzeit zum Vorschein. Ruth lacht über deinen zu großen Ranzen. An der Rückseite klebt eine Ecke vom Bestellzettel. Es ist eine seltene Aufnahme, auf der ihr beide einfach Schülerinnen seid.",
      "choices": [
        {
          "label": "Einen Satz von Ruth dazuschreiben",
          "result": "Ihre Stimme begleitet das Bild, wenn jemand es später wiederfindet.",
          "target": "bogen-1-10"
        },
        {
          "label": "Bild und Rechnung getrennt verpacken",
          "result": "Die Erinnerung an die Freundschaft bekommt ihren eigenen Platz.",
          "target": "bogen-1-10"
        }
      ],
      "recalls": {}
    },
    "bogen-1-10": {
      "chapter": 11,
      "art": 9,
      "note": "Jüdische Gewerbetreibende erlebten ab 1933 Boykotte, Diskriminierung und den Verlust von Kundschaft. Die Entrechtung verschärfte sich in den Folgejahren.",
      "place": "Berlin",
      "title": "Der Kragen ist fertig",
      "text": "Ruth hat das letzte lose Ende vernäht. Der Kragen ist ein kleines Stück Stoff, an dem tagelange Arbeit hängt. Er wird noch eine Rolle spielen, wenn es den Laden in seiner jetzigen Form nicht mehr gibt. Wem vertraut Ruth seine Geschichte an?",
      "choices": [
        {
          "label": "Ruths Beschreibung bei der Probe lassen",
          "result": "Später kann sie erklären, was sie selbst daran geschaffen hat.",
          "target": "weg-6"
        },
        {
          "label": "Mit ihr den Aufbewahrungsort merken",
          "result": "Wenn Ruth nach dem Stück fragt, wirst du wissen, welchen Schrank sie meint.",
          "target": "weg-6"
        }
      ],
      "recalls": {}
    },
    "ausklang-2": {
      "chapter": 18,
      "art": 13,
      "note": "Jüdische Gewerbetreibende erlebten ab 1933 Boykotte, Diskriminierung und den Verlust von Kundschaft. Die Entrechtung verschärfte sich in den Folgejahren.",
      "place": "Was Ruth mitnimmt",
      "title": "Die letzte Anprobe",
      "text": "Ruth trägt den Kragen nicht am Hals. Er liegt zwischen zwei Schulblättern im Koffer. Die nicht abgeholte Bestellung von damals ist zu etwas geworden, das niemand anders für sie bewerten darf. Vor der Abfahrt möchte sie noch einen Satz dazu sagen.",
      "choices": [
        {
          "label": "Ihre Worte auf einen kleinen Zettel schreiben",
          "result": "",
          "target": "epilog-2-0",
          "immediateEnd": true
        },
        {
          "label": "Ihr den Augenblick ohne Aufzeichnung lassen",
          "result": "",
          "target": "epilog-2-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Später kann sie erklären, was sie selbst daran geschaffen hat.",
        "bogen-1-10:1": "Wenn Ruth nach dem Stück fragt, wirst du wissen, welchen Schrank sie meint."
      }
    },
    "ausklang-3": {
      "chapter": 18,
      "art": 13,
      "note": "Ruth und ihre Werkstücke sind erfunden. Die Erzählung zeigt den wirtschaftlichen Druck und lässt der Figur ihre eigenen Interessen und Entscheidungen.",
      "place": "Was Ruth mitnimmt",
      "title": "Die Probe zwischen den Heften",
      "text": "Ruths Tante schiebt die kleine Musterkarte auf das Abteilfensterbrett. Die damalige Rechnung war eine Übung in Selbstständigkeit. Jetzt sind die Eltern vom Abschied betroffen und können die Reise nicht einfach mitmachen. Wie soll Lotte Ruths Arbeit in Erinnerung behalten?",
      "choices": [
        {
          "label": "Eine von Ruth freigegebene Probe in Berlin behalten",
          "result": "",
          "target": "epilog-3-0",
          "immediateEnd": true
        },
        {
          "label": "Alle Stücke Ruth mitgeben",
          "result": "",
          "target": "epilog-3-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Später kann sie erklären, was sie selbst daran geschaffen hat.",
        "bogen-1-10:1": "Wenn Ruth nach dem Stück fragt, wirst du wissen, welchen Schrank sie meint."
      }
    }
  },
  "endings": {
    "ende-0": {
      "title": "Zwei Klassenhefte",
      "text": "Was Lotte auf dem Sportplatz erlebte und was Ruth durch den Ausschluss verlor, steht nun in zwei Heften. Über Ruths weiteres Leben erzählt der Abschied noch nichts."
    },
    "ende-1": {
      "title": "Ein Brief über die Grenze",
      "text": "Die nächste Adresse ist ungewiss. Zwischen den offiziellen Bildern deiner Jugend und diesem persönlichen Abschied bleibt ein Unterschied, den du bezeugen kannst."
    },
    "ende-2": {
      "title": "Ruths eigene Seite",
      "text": "Zwischen Rechenaufgaben und Zeichnungen entscheidet Ruth selbst, welche Seite mitreist. In Berlin bleibt eine Freundin zurück, die mehr von ihr kennt als die Verfolgung."
    },
    "ende-3": {
      "title": "Die Anschrift der Tante",
      "text": "In der Werkstatt fehlt eine Stimme. Dass du noch eine Adresse besitzt, gibt euch eine Möglichkeit zum Schreiben. Es verspricht keine sichere Antwort."
    },
    "epilog-0-0": {
      "title": "Ruths Mannschaft",
      "text": "Im Umschlag steht ihr Satz über das Spiel. Im Abschied bleibt ein Stück ihrer eigenen Geschichte erhalten, dessen Sinn kein Funktionär festlegt."
    },
    "epilog-0-1": {
      "title": "Ein Bild für später",
      "text": "Ruth kann in Großbritannien selbst erzählen, wer auf dem Foto steht und wann sie darüber sprechen möchte. Lotte bleibt ihre Freundin über eine ungewisse Entfernung."
    },
    "epilog-1-0": {
      "title": "Das zweite Album",
      "text": "Ruth reist mit ihrem ausgewählten Bildteil. Lotte bewahrt den anderen mit ihrer Erlaubnis. Beide Mädchen kennen die Geschichte des ganzen Bildes."
    },
    "epilog-1-1": {
      "title": "Der ungekürzte Abzug",
      "text": "Ruth nimmt alle Mädchen der früheren Mannschaft mit. Im Heft in Berlin steht nur der Tag der Übergabe. Niemand kann daraus ableiten, wie es ihr nach der Reise ergehen wird."
    },
    "epilog-2-0": {
      "title": "Der eigene Preis",
      "text": "Ruth steckt ihre Beschreibung zum Kragen. Im Koffer reist ein Beispiel ihrer Arbeit, das mehr über sie sagt als die Geschichte einer ausgebliebenen Zahlung."
    },
    "epilog-2-1": {
      "title": "Der Kragen im Koffer",
      "text": "Lotte erinnert sich an die Stunden im Laden. Ruth behält ihre Worte für sich und entscheidet später selbst, wem sie das Stück zeigt."
    },
    "epilog-3-0": {
      "title": "Das kleine Muster",
      "text": "Wenn Lotte später von Ruth spricht, kann sie von einer bestimmten Arbeit erzählen. Die Probe belegt weder eine glückliche Ankunft noch die Rückkehr der Familie."
    },
    "epilog-3-1": {
      "title": "Ruths Mustermappe",
      "text": "Die Tante bindet das Band zu. Ruth nimmt ihre eigenen Fähigkeiten mit in eine ungewisse Zukunft, neben dem Brief und dem Abschied von ihren Eltern."
    }
  },
  "afterword": {},
  "color": "#4d555e",
  "foil": "#d7bca0",
  "chapters": 18,
  "endingRouteScene": "weg-2-1",
  "endArt": 13,
  "theme": "Was Ruth mitnimmt",
  "goal": "Ruths eigene Arbeit und ihre Erinnerungen bis zum Abschied in ihren Händen lassen.",
  "coverArt": 10,
  "acts": [
    "Ruths leere Bank",
    "Das verschwundene Mannschaftsbild",
    "Ruths erster Auftrag",
    "Eine Freundschaft unter Druck",
    "Was Ruth behalten kann",
    "Der Abschied"
  ],
  "routeEndings": {
    "bogen-0-2": "ausklang-0",
    "bogen-0-5": "ausklang-1",
    "bogen-1-2": "ausklang-2",
    "bogen-1-5": "ausklang-3"
  }
};
