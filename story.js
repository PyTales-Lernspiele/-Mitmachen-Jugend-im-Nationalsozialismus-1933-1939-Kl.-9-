const story = {
  "title": "Die leere Schulbank",
  "subtitle": "Lotte und Ruth unter der Diktatur",
  "period": "Berlin · 1933–1939",
  "role": "Du spielst Lotte, Ruths Mitschülerin. Eure Freundschaft verändert sich unter dem Druck von Ausschluss, Jugendorganisationen und staatlicher Verfolgung.",
  "intro": "Berlin, Frühjahr 1933. Du heißt Lotte und bist zwölf. Neben dir bleibt ein Platz frei. Deine Freundin Ruth ist jüdisch. Vor dem Laden ihrer Eltern wurden Kunden eingeschüchtert. Die Lehrerin beginnt den Unterricht, als sei nichts geschehen.",
  "images": [
    "Schülerinnen und Schüler in einem Klassenzimmer.",
    "Jugendliche auf einem Sportplatz.",
    "Ein Geschäft in einer Berliner Straße.",
    "Eine Familie hört in der Küche Radio."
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
      "art": 0,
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
          "target": "weg-3"
        },
        {
          "label": "Mit deiner Schwester über den Druck reden",
          "result": "Sie begleitet dich zum nächsten Gespräch über die Mitgliedschaft.",
          "target": "weg-3"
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
          "target": "weg-6"
        },
        {
          "label": "Ruth bei den Hausaufgaben begleiten",
          "result": "Ihr vereinbart einen festen Nachmittag, solange es möglich bleibt.",
          "target": "weg-6"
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
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Berlin",
      "title": "Das Mannschaftsfoto",
      "art": 1,
      "text": "1935. Auf dem Sportplatz soll ein Foto entstehen. Die Kinder müssen warten, bis die Aufstellung stimmt. In der Zeitung wird das Bild später wie ein fröhlicher freiwilliger Nachmittag aussehen.",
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
      "recalls": {}
    },
    "weg-4-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Berlin",
      "title": "Ein Brief nach Hause",
      "art": 1,
      "text": "1936. Im Gruppenraum wird das neue Gesetz über die Hitlerjugend vorgelesen. Vater fragt, ob jetzt schon alle Kinder zum Dienst gezwungen seien. Der gedruckte Text und die Drohungen im Raum klingen unterschiedlich.",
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
      "recalls": {}
    },
    "weg-5-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Berlin",
      "title": "Die fremde Stimme im Radio",
      "art": 3,
      "text": "1937. Nach einer Veranstaltung spricht im Radio ein Funktionär über das Glück der Jugend. Dein Bruder möchte hören, ob die Schule morgen früher endet. Zwischen der Ansprache und eurem Alltag klafft eine Lücke.",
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
      }
    },
    "weg-6-0": {
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Berlin",
      "title": "Das verlorene Geschäft",
      "art": 2,
      "text": "Herbst 1935. Ruths Vater hält ein Rundschreiben in der Hand. Ein langjähriger Kunde will nicht mehr auf der Rechnung erscheinen. Ruth zählt, wie viel Garn schon bezahlt ist und nun liegen bleibt.",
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
      "recalls": {}
    },
    "weg-7-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Berlin",
      "title": "Ein Sommer mit Fahnen",
      "art": 2,
      "text": "1936. Während der Olympischen Spiele sehen Besucher ein geschmücktes Berlin. Ruth zeigt auf die Lücke, wo vorher ein antisemitisches Schild hing. Für ihre Familie sind die Verbote weiter wirksam.",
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
      "recalls": {}
    },
    "weg-8-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Berlin",
      "title": "Ein Foto für die Verwandten",
      "art": 2,
      "text": "1937. Ruth möchte ihrer Tante im Ausland ein Familienfoto schicken. Im Atelier darf ihre Familie keinen Termin mehr bekommen. In eurer Küche liegt noch ein älteres Bild.",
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
      }
    },
    "weg-9-0": {
      "chapter": 7,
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
      "chapter": 7,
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
      "chapter": 7,
      "place": "Berlin",
      "title": "Nach dem 9. November",
      "art": 2,
      "text": "1938. Als du zu Ruths Straße kommst, ist das Fenster eingeschlagen. Erwachsene stehen herum. Ruth ist bei ihrer Tante im selben Viertel. Sie bittet um ihr Rechenheft und den Kragen aus der Werkstatt.",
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
      }
    },
    "weg-10-0": {
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
      "place": "Berlin",
      "title": "Eine Schulmappe bleibt zu Hause",
      "art": 0,
      "text": "Nach dem Novemberpogrom dürfen jüdische Kinder keine öffentlichen deutschen Schulen mehr besuchen. Ruth nimmt ihre Mappe vom Haken. Sie möchte trotzdem lernen und sich auf die Zukunft vorbereiten.",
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
      "recalls": {}
    },
    "weg-11-0": {
      "chapter": 9,
      "place": "Der Abschied im Frühjahr",
      "title": "Ihr das alte Schulheft anbieten",
      "art": 0,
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
      "chapter": 9,
      "place": "Der Abschied im Frühjahr",
      "title": "Eine Adresse vereinbaren",
      "art": 0,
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
      "chapter": 9,
      "place": "Berlin",
      "title": "Der Abschied im Frühjahr",
      "art": 0,
      "text": "1939. Für Ruth ist ein Platz auf einem Kindertransport nach Großbritannien gefunden worden. Ihre Eltern bleiben zunächst zurück. Auf dem Bahnsteig ist ein Koffer pro Kind zu sehen. Ruth entscheidet, was sie von dir mitnimmt.",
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
    }
  },
  "afterword": {},
  "color": "#4d555e",
  "foil": "#d7bca0",
  "chapters": 9,
  "endingRouteScene": "weg-2-1",
  "endArt": 0
};
