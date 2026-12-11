'use strict';

(() => {
  const door = 'Das Hoftor';
  const back = 'Die Rückseite';
  const margin = 'Neben der Karte';
  const leaf = (leaf, date, text) => ({leaf, date, text});

  const feb = 'Februar 1933';
  const may = 'Mai 1936';
  const nov = '17. November 1938';
  const emptySeat = leaf(door, nov, 'Heute ist der Bleistift quer über unsere Bank gerollt. Ich warte immer noch auf Ruths Hand.');
  const jan = 'Januar 1939';
  const first = {chapter: 1, date: feb, place: 'Berlin · Eine höhere Mädchenschule', image: 'opening'};
  const middle = {chapter: 2, date: may, place: 'Nach der letzten Stunde', image: 'unfold'};
  const school = {chapter: 3, date: nov, place: 'In der Schule', image: 'empty'};
  const kitchen = {...school, place: 'Bei dir zu Hause', image: 'family'};
  const yard = {...school, place: 'In Ruths Hof', image: 'meeting'};
  const last = {chapter: 4, date: jan, place: 'Berlin', image: 'ending', ending: true, choices: []};

  // Each response is unlocked by a question Ruth heard in this courtyard.
  function questions(c) {
    const options = [];
    if (!c.has('q-sound')) options.push({id:'q-sound', label:'Was hörst du hier, das mir entgeht?', to:'sound'});
    if (!c.has('q-paper')) options.push({id:'q-paper', label:'Was steht auf dem Zettel in deiner Tasche?', to:'paper'});
    if (!c.has('q-help')) options.push({id:'q-help', label:'Soll ich dir morgen die Rechenaufgaben bringen?', to:'help'});
    if (c.has('ask-list') && !c.has('tell-list')) {
      options.push({id:'tell-list', label:'Ruth erzählen, was die Lehrerin über das Klassenbuch gesagt hat', to:'told'});
    }
    options.push({id:'leave-talk', label:'Mit Ruth besprechen, was aus dem Heft wird', to:'arrange'});
    return options;
  }

  window.book = {start:'start', scenes:{
    start: {
      ...first, title:'Das Tor hat zwei Stimmen',
      paragraphs:[
        'Ruth hat die Nase fast auf der Bank. Unter ihrem Ärmel knistert das Blatt, das ihr eben zu einem Heft gefaltet habt. Vom Hof her schlägt das Tor. Du malst einen dicken Punkt.',
        '„Ein Punkt, {name}? Dann könnte es genauso gut eine Kartoffel sein.“ Ruth nimmt deinen Bleistift und schlägt mit dem Holz gegen die Bank. Tock. Mit dem Fingernagel setzt sie ein leises Tick dahinter. Draußen geht das Tor noch einmal. Genau so klingt es.',
        'Ihr seid elf. Bis zum Sommer wollt ihr eine Karte zeichnen, mit der man sich im Viertel bei geschlossenen Augen auskennt. Ruth hört sogar, ob jemand beim Bäcker den Laden betritt oder verlässt. Aber eine lesbare Karte kriegt sie allein kaum hin. „Das Tor liegt bei dir mitten im Rinnstein“, sagst du. Jetzt will keine von euch den Bleistift loslassen.'
      ],
      prompt:'Wie soll das Tor ins Heft?',
      choices:[
        {id:'two-strokes', label:'Zwei Striche für die beiden Schläge vorschlagen', to:'fold',
          entry:leaf(door,feb,'Zwei Striche am Schultor. Der erste ist dick, der zweite dünn. Ruth hat beide Schläge gehört. Den Ort habe ich eingezeichnet.')},
        {id:'word-gate', label:'Auf dem Wort „Tor“ neben dem Punkt bestehen', to:'fold',
          entry:leaf(door,feb,'Ein Punkt mit dem Wort „Tor“. Daneben hat Ruth klein „tock tick“ geschrieben. Ich habe das Tor vom Rinnstein zurück an den Hof gerückt.')}
      ]
    },
    fold: {
      ...first, image:'notebook', title:'Einmal quer, einmal längs',
      paragraphs:c=>[
        c.has('two-strokes') ? 'Du ziehst zwei Striche. Ruth dreht das Blatt und setzt den dünnen Strich näher an den dicken. „Sonst ist der Mensch ja schon bis nach Hause gelaufen, ehe der Riegel fällt.“ Diesmal müsst ihr beide lachen.' : '„Wer zum ersten Mal hier ist, muss doch wissen, dass das ein Tor ist“, sagst du. Ruth liest das Wort kopfstehend. „Gut. Das Wort ist fürs Auge. Das hier ist fürs Ohr.“ Sie schreibt „tock tick“ daneben.',
        'Ruth legt deinen Bleistift in den Falz. Genau da passt er hin. Sie hält dir das Päckchen hin. „Du hast die größere Tasche. Ich hab die besseren Ohren.“ Morgen, beschließt ihr, ist die Bäckerglocke dran.'
      ],
      choices:[{id:'pocket',label:'Das Heft in die Manteltasche stecken',to:'unfold'}]
    },
    unfold: {
      ...middle, title:'„Darf ich mal?“',
      paragraphs:[
        'Die Bäckerglocke ist längst eingetragen. Auch der Milchwagen und das Fallrohr, in dem es nach einem Schauer noch minutenlang gluckert. Die Karte ist an den Knicken weich geworden. Ihr holt sie inzwischen nur noch hervor, wenn eine von euch einen neuen Laut mitbringt.',
        'Ruths kleine Cousine möchte im nächsten Schuljahr auch an eure Schule. „Die kann besser rechnen als wir beide“, hat Ruth beim letzten Mal gesagt. Ob sie einen Platz bekommt, hängt auch davon ab, wie viele jüdische Kinder der Direktor neu aufnehmen darf. Seit dem Frühjahr 1933 begrenzt das eine Vorschrift des NS-Staats. Ruth legt für die Cousine schon einmal einen Weg auf der Karte an.',
        'Ruth hat die Rückseite für Versuche genommen. Dort steht, mehrmals durchgestrichen, wie sie das Gluckern buchstabieren wollte. Auf der Bank vor euch dreht sich Helene um. „Darf ich mal eure Karte sehen?“ Deine Hand liegt schon auf dem Umschlag. Ruth ist noch dabei, ein abgebrochenes Stück Bleistiftmine aus der Rille auf der Bank zu angeln.'
      ],
      choices:[
        {id:'wait-hand', label:'Die Hand vom Heft nehmen und Ruth fragen', to:'after-show',
          entry:leaf(back,may,'Ruth hat Helene die Karte von vorn gezeigt. Ihre Versuche auf der Rückseite will sie selbst umblättern.')},
        {id:'show-both', label:'Das Blatt auseinanderfalten, damit Helene die Karte sieht', to:'after-show',
          entry:leaf(back,may,'Ich habe den ganzen Bogen aufgefaltet. Ruth hat die Rückseite abgedeckt. Sie will selbst entscheiden, wann jemand ihre Versuche liest.')}
      ]
    },
    'after-show': {
      ...middle, image:'notebook', title:'Die Rückseite',
      paragraphs:c=>c.has('wait-hand') ? [
        'Du schiebst das Heft ein Stück zu Ruth. „Die Karte schon“, sagt sie zu Helene. Sie legt den Daumen auf den Knick. Die Versuche bleiben darunter.',
        'Als Helene hinausläuft, probiert Ruth ihr Gluckern an dir aus. Es klingt so überzeugend, dass draußen auf dem Gang jemand den Wasserhahn zudreht. „Für die nächste Seite“, sagt sie und faltet das Blatt selbst.'
      ] : [
        'Helene fährt mit dem Finger über den Knick. Ruths Hand kommt von der anderen Seite. Jetzt liegen drei Hände auf dem Papier. Helene zieht ihre zuerst zurück. „Ich wollte doch bloß gucken.“',
        'Als ihr allein seid, streicht Ruth den Knick wieder glatt. „Ich streiche doch gerade deshalb Sachen durch, weil sie mir noch nicht gefallen. Frag mich nächstes Mal.“ Sie gibt dir das Heft zurück. Den Versuch mit dem Fallrohr nimmt sie an diesem Nachmittag auf einem eigenen Zettel mit.'
      ],
      choices:[{id:'carry-on',label:'Das Heft wieder einstecken',to:'empty'}]
    },
    empty: {
      ...school, title:'Nur eine Tasche unter der Bank', arrivalEntry:emptySeat, source:true, journal:true,
      paragraphs:[
        'Wie jeden Morgen hängst du die Tasche an den linken Haken, damit Ruth an den rechten kann. Auch nach dem Klingeln hängt da nichts. Vorn sagt die Lehrerin, der Schulleiter lasse Ruth und die anderen jüdischen Schülerinnen nicht mehr zum Unterricht zu. Der Reichserziehungsminister Bernhard Rust hat am 15. November ihren Ausschluss aus den allgemeinen Schulen angeordnet.',
        'Du bist sechzehn. Fünf Jahre lang hast du der Hand neben dir das kleine Heft hingeschoben, wenn draußen etwas zu hören war. Jetzt rollt der Bleistift aus dem Falz bis an Ruths Platz. Du musst aufstehen, um ihn zurückzuholen. Neben das Zeichen für das Schultor schreibst du, was gerade mit dem Bleistift passiert ist.',
        'Nach dem Klingeln bleibt die Lehrerin am Pult sitzen. Du könntest warten. Zu Hause wird deine Mutter fragen, warum du so spät kommst. Und hinter der Bäckerei führt das Tor in Ruths Hof.'
      ],
      choices:[
        {id:'school-route',label:'Am Pult der Lehrerin warten',to:'desk'},
        {id:'family-route',label:'Mit dem Heft nach Hause gehen',to:'kitchen'},
        {id:'yard-route',label:'An Ruths Hoftür klingeln',to:'yard'}
      ]
    },
    desk: {
      ...school, title:'Das Klassenbuch', source:true,
      paragraphs:[
        'Die Lehrerin zählt die Namen auf der Seite nach. Beim ersten Mal kommt sie auf eine andere Zahl als beim zweiten. Du legst die Hand auf die Pultkante, bevor sie das Buch schließen kann.',
        '„Ruth hat doch gestern noch hier gesessen“, sagst du. Die Lehrerin sieht auf die offene Tür zum Gang. „Die Anweisung kommt vom Minister“, sagt sie. „Der Direktor hat mir heute früh gesagt, welche Namen ich streichen soll.“ Sie hält den Füller immer noch zwischen den Fingern.'
      ],
      choices:[
        {id:'ask-list',label:'Fragen, was sie neben Ruths Namen schreibt',to:'desk-after',
          entry:leaf(margin,nov,'Ich habe die Lehrerin gefragt. Im Klassenbuch streicht sie den Namen durch. Dass der Direktor sie dazu angewiesen hat, steht dort nicht.')},
        {id:'copy-date',label:'Den Tag, an dem du davon erfahren hast, ins Heft schreiben',to:'desk-after',
          entry:leaf(margin,nov,'Donnerstag, 17. November. Heute habe ich von der Lehrerin erfahren, warum Ruth nicht mehr hier sitzen darf. Die Anordnung ist vom 15. November.')}
      ]
    },
    'desk-after': {
      ...school, title:'Ein Strich mit Tinte',
      paragraphs:c=>[
        c.has('ask-list') ? '„Nichts daneben“, sagt die Lehrerin. Sie zieht das Lineal über die Seite und streicht Ruths Namen durch. „Wenn jemand später nur das hier liest“, sagst du, „woher weiß der dann, wer sie weggeschickt hat?“ Darauf gibt sie dir keine Antwort.' : 'Du schreibst das heutige Datum ins Heft. Die Lehrerin sieht, wie du die Ziffern unterstreichst. Sie rückt das Klassenbuch näher an sich heran und schließt es. Deine Frage, ob Ruth ihre Zeichensachen selbst holen darf, bleibt unbeantwortet.',
        'Auf dem Heimweg kommst du an der Bäckerei vorbei. Du hörst die Glocke und siehst das Tor gleich dahinter.'
      ],
      choices:[
        {id:'from-desk',label:'Bei Ruth klingeln',to:'yard'},
        {id:'desk-home',label:'Mit deiner Notiz nach Hause gehen',to:'alone'}
      ]
    },
    kitchen: {
      ...kitchen, title:'Krümel im Falz',
      paragraphs:[
        'Deine Mutter legt das Messer neben den halben Brotlaib. „Und was hat die Lehrerin gemacht?“ Du sagst, dass der Direktor Ruth nicht mehr in die Schule lässt. Wenn du das so sagst, klingt die Sache schon erledigt.',
        'Das Heft steht zwischen euch auf dem Tisch wie ein kleines Zelt. „Will ihre Mutter, dass ich mitkomme?“, fragt deine Mutter. Du hast Frau Levin gar nicht gesprochen. Ein Krümel ist in den Falz gerutscht.'
      ],
      choices:[
        {id:'mother-sound',label:'Deiner Mutter zeigen, wie Ruth den Riegel hört',to:'kitchen-after',
          entry:leaf(door,nov,'Heute habe ich Mutter das Hoftor auf der Tischkante vorgespielt. Den zweiten Schlag hat sie erst beim dritten Versuch gehört.')},
        {id:'mother-private',label:'Das Heft schließen und mit der Mutter über die Lehrerin sprechen',to:'kitchen-after',
          entry:leaf(margin,nov,'Mutter hat gefragt, ob die Lehrerin Ruth Lebewohl gesagt hat. Ich war nicht dabei, als Ruth von ihrem Ausschluss erfahren hat.')}
      ]
    },
    'kitchen-after': {
      ...kitchen, title:'Die Frage am Tisch',
      paragraphs:c=>[
        c.has('mother-sound') ? 'Tock. Tick. Deine Mutter versucht es mit dem Messergriff. Viel zu laut. Du zeigst es ihr noch einmal mit dem Fingernagel, wie Ruth es damals gemacht hat. Beim dritten Mal hört deine Mutter den Unterschied.' : '„Hat sie Ruth wenigstens Lebewohl gesagt?“, fragt deine Mutter. Du merkst, wie rasch du dir eine ganze Szene ausdenken könntest, in der Ruth vor dem Pult steht. „Ich weiß es nicht“, sagst du. Ihr sitzt einen Augenblick still, bis deine Mutter das Brot weiterschneidet.',
        '„Soll ich mitgehen?“ Jetzt fragt sie dich. Du kannst allein bis zur Bäckerei laufen. Du kannst auch bleiben, ohne dir gleich einen guten Grund dafür zurechtzulegen.'
      ],
      choices:[
        {id:'from-kitchen',label:'Allein zu Ruth hinübergehen',to:'yard'},
        {id:'stay-kitchen',label:'Heute am Küchentisch bleiben',to:'alone'}
      ]
    },
    yard: {
      ...yard, title:'Auf der untersten Stufe',
      paragraphs:[
        'Frau Levin öffnet. Ruth kommt die Treppe herunter, bleibt eine Stufe über dir stehen und zupft ihren Ärmel aus der Klinke. „Hallo, {name}. Wenn du noch einen Schritt zurückgehst, kann ich die Tür zumachen, ohne dass dein Fuß drinbleibt.“ Da ist sie wieder, diese kleine Falte neben ihrem Mund.',
        '„Wir dürfen nicht mehr zusammen zur Schule“, sagst du. Ruth nickt. „Ich weiß. Setz dich einen Moment. Oben fragt jeder, was wir jetzt machen. Kann ich hier unten einfach mal sitzen?“ Sie rückt zur Seite. Aus ihrer Strickjacke schaut ein Stück kariertes Papier.'
      ],
      choices:[{id:'sit',label:'Neben Ruth auf der Stufe Platz nehmen',to:'questions'}]
    },
    questions:{
      ...yard, title:'Was du sie fragen kannst',
      paragraphs:c=>[c.has('q-sound')||c.has('q-help')||c.has('q-paper')||c.has('tell-list')
        ? 'Ihr sitzt noch einen Augenblick. Ruth zupft einen Wollfaden vom Knie. Die Haustür hinter euch bleibt geschlossen.'
        : 'An der Wand gegenüber wandert das Licht ein Stück höher. Ruth legt beide Hände um ihre Knie. Ihr habt eine Weile für euch.'],
      choices:questions
    },
    sound:{
      ...yard, title:'Hinter dem Fenster',
      paragraphs:[
        'Ruth hebt den Kopf. „Hör mal ans Kellerfenster. Dieses tack – tack – tack.“ Du siehst nur den wehenden Zipfel einer Gardine. „Eine Nähmaschine?“, fragst du.',
        '„Dachte ich auch. Bis ich die Frau unten hab Zwiebeln hacken sehen.“ Ruth legt die Stirn in Falten. „Deshalb will ich die nächste Seite so machen, dass man auch ein Fragezeichen an einen Laut hängen kann. Lass mir ein bisschen Rand dafür.“'
      ],
      choices:[{id:'heard-sound',label:'Das Fragezeichen neben den Entwurf setzen',to:'questions',
        entry:leaf(back,nov,'Ruths Vorschlag für die Rückseite: ein Fragezeichen für einen Laut, dessen Ursprung wir noch nicht kennen. Am Kellerfenster hätte ich auf eine Nähmaschine getippt.')}]
    },
    paper:{
      ...yard,image:'boundary',title:'Der karierte Zettel',
      paragraphs:[
        '„Der?“ Ruth schiebt das Papier tiefer in ihre Tasche. „Den hab ich für meine Mutter geschrieben. Sie soll ihn als Erste lesen.“',
        'Sie fragt nicht, ob du das verstehst. Unter ihrem Absatz knirscht ein Sandkorn. Du rückst den Fuß ein Stück zur Seite, damit ihr beide Platz habt.'
      ],
      choices:[{id:'heard-paper',label:'Den Zettel bei Ruth lassen',to:'questions'}]
    },
    help:{
      ...yard,title:'Die Rechenaufgaben',
      paragraphs:[
        '„Morgen? Nein, {name}. Wenn du mit dem Rechenheft hier stehst, fragt Mutter gleich, ob ich auch fleißig übe. Dabei kann ich Brüche immer noch schneller kürzen als du.“ Mit der Schuhspitze schreibt sie eine kleine Acht in den Staub.',
        '„Mir fehlt mein Platz da drin. Auch wenn ich eure Aufgaben nicht haben will.“ Ruth wischt die Acht mit dem Absatz fort. Du steckst die Hand, mit der du schon nach deiner Schultasche gefasst hast, in die Manteltasche.'
      ],
      choices:[{id:'heard-help',label:'Die Schultasche geschlossen lassen',to:'questions'}]
    },
    told:{
      ...yard,title:'Was du vom Pult mitbringst',
      paragraphs:[
        'Du erzählst Ruth, dass du nachgefragt hast und wie die Lehrerin den Namen durchgestrichen hat. „Mit einem Lineal?“, fragt sie. Du nickst.',
        'Ruth knickt den Saum ihrer Jacke zwischen Daumen und Finger. „Als hätte ich mich verrechnet und sie müsste den Fehler anstreichen.“ Sie schaut dich an. „Gut, dass du mir das selber sagst.“'
      ],
      choices:[{id:'heard-list',label:'Noch einen Augenblick sitzen bleiben',to:'questions'}]
    },
    arrange:{
      ...yard,title:'Bevor ihr aufsteht',
      paragraphs:c=>[
        c.has('wait-hand') ? 'Ruth tippt mit dem Finger auf deine Manteltasche. „Weißt du noch, wie Helene ans Heft wollte und du mich erst gefragt hast? Ich hätt dir damals schon sagen können, dass du meine krummen Sachen ruhig lesen darfst.“' : 'Ruth tippt auf deine Manteltasche. „Bei Helene damals wäre ich am liebsten mit dem ganzen Blatt abgehauen. Manches will ich dir zeigen, ohne dass nachher die ganze Klasse meinen Entwurf kennt.“',
        c.has('q-sound') ? '„Für den Rand haben wir ja schon eine Idee“, sagt sie. „Wenn du magst, zeichne ich dir eine kleine Erklärung dafür. Die kann ich im Januar selbst bei dir einwerfen.“' :
          c.has('wait-hand') ? '„Ich würde dir gern eine Zeichenerklärung machen. Für unser Tor. Bei dir reicht der Briefkastenschlitz bis zur Straße, da kann ich sie dir im Januar selbst einwerfen.“' : '„Ein loses Blatt für deine Tasche möchte ich im Moment lieber nicht machen. Wenn dir was an der Karte liegt, können wir uns im Januar hier treffen und zusammen dran schreiben.“',
        'Oben ruft Frau Levin. Ruth steht auf. „Im Januar am ersten Sonntag, wenn du herkommst. Sonst behalt das Heft erst mal.“'
      ],
      choices:c=>[
        {id:'promise-meet',label:'Mit Ruth den ersten Sonntag am Hoftor verabreden',to:'together',
          entry:leaf(door,jan,'Heute haben Ruth und ich das Tor hinter der Bäckerei ergänzt. Der Strich muss viel feiner sein als beim Schultor. Wir haben beide unterschrieben.')},
        ...(c.has('q-sound')||c.has('wait-hand') ? [{id:'request-key',label:'Ruth um die angebotene Zeichenerklärung für dich bitten',to:'message',
          entry:leaf(c.has('q-sound') ? back : door,jan,c.has('q-sound') ? 'Im Falz liegt Ruths Zeichenerklärung mit dem Fragezeichen für das Geräusch am Kellerfenster.' : 'Im Falz liegt Ruths Streifen mit zwei Erhebungen für die beiden Schläge des Schultors.')}] : []),
        {id:'keep-fold',label:'Das Heft erst einmal zu Hause behalten',to:'alone'}
      ]
    },
    together:{
      ...last, place:'Am verabredeten Hoftor', title:'Ein Laut für zwei',
      paragraphs:c=>[
        'Am ersten Sonntag im Januar hast du das Heft unter dem Mantel, weil es nieselt. Ruth steht schon hinter der Bäckerei im Torweg. „Unser Hoftor fehlt noch auf der Karte“, sagt sie. Ihr müsst es viermal auf- und zumachen, bis überhaupt etwas zu hören ist. So anders als die zwei Schläge am Schultor.',
        c.has('q-sound') ? '„Das ist einer für unser Fragezeichen“, sagst du. Ruth schüttelt den Kopf. „Wir wissen doch genau, was das ist. Es ist bloß verflucht leise.“ Sie nimmt deinen Stift.' : '„Ein Punkt reicht da wohl“, sagst du. Ruth zieht die Brauen zusammen. „Rund und dick. Für so ein dünnes Quietschen. Gib her.“',
        'Hinter der Bäckerglocke zeichnet sie den Hof ein. Das Zeichen fürs Tor lässt sie dich setzen. Es wird ein Strich, so fein, dass man mit dem Gesicht ganz nah ans Blatt muss. Ruth schaut ihn an. „Genau so leise, {name}. Jetzt stimmt’s.“',
        'Sie muss hinauf. Du legst den Stift in den Falz. Unten stehen eure Namen und der Tag, an dem ihr zu zweit im Regen am Riegel gerüttelt habt.'
      ]
    },
    message:{
      ...last, image:c=>c.has('q-sound')?'notebook':'letter', place:'Am Briefkasten', title:'Mit Ruths Hand geschrieben',
      paragraphs:c=>[
        'An einem Morgen im Januar findest du einen gefalteten Streifen im Briefkasten. Er ist so schmal, dass er zwischen die beiden Hälften eurer Karte passt. Auf der Außenseite steht dein Name in Ruths Schrift.',
        c.has('q-sound') ? '„{name}, hier ist mein Zeichen für den Keller. Ein kleines ? mit einem Strich als Fuß, sonst sieht es aus wie ein krummer Nagel. Wenn du selbst nicht weißt, was du hörst, kannst du es daneben malen. Wenn du bloß nicht weißt, was ICH gehört habe, frag mich. Ruth“' :
          '„{name}, dreh den Streifen um und fahr mit dem Finger drüber. Fühlst du die zwei Buckel? Hab sie mit der Stricknadel ins Papier gedrückt. Der dicke ist fürs Tock am Schultor und der kleine fürs Tick. Jetzt kannst du meine Karte wirklich mit den Augen zu lesen. Für die Bäckerglocke muss mir noch was einfallen. Ruth“',
        'Du probierst es am Küchentisch aus. Dann legst du den Streifen wieder lose in den Falz. Auf der Rückseite hat Ruth mit einem stumpfen Bleistift noch etwas dazugeschrieben. „Diesmal nicht mitten in den Rinnstein, bitte.“'
      ]
    },
    alone:{
      ...last, place:'Am Küchentisch', image:'notebook',title:'Die Stelle im Falz',
      paragraphs:c=>[
        c.has('keep-fold') ? 'An einem Nachmittag im Januar nimmst du das Heft wieder aus der Schublade. Seit eurem Gespräch auf der Treppe liegt es bei dir. Ihr habt nichts weiter verabredet.' : 'An einem Nachmittag im Januar suchst du ein sauberes Blatt. Unter den Schulheften liegt der kleine Bogen. Seit jenem Novembertag ist zwischen dir und Ruth keine Nachricht hin und her gegangen.',
        c.has('mother-sound') ? 'Deine Mutter hört den Bleistift auf den Tisch fallen. Vom Herd aus macht sie dir den zweiten Schlag nach. Diesmal trifft sie ihn genau. Was ihr damals am Küchentisch ausprobiert habt, ist eure Erinnerung. Ruth war nicht dabei.' :
          c.has('ask-list')||c.has('copy-date') ? 'Die Zeilen vom November sind mit der Feder geschrieben. Du erkennst noch den kleinen dunklen Klecks von der Pultkante. Das sind deine Sätze über die Schule. Daneben stehen Ruths alte Bleistiftzeichen.' : 'Du klappst die erste Seite auf. Der Falz ist an der Stelle dunkel geworden, an der der Bleistift sitzt. Auf der einen Seite deine Schrift, auf der anderen Ruths Hand, die beim Schreiben immer ein bisschen aufwärts lief.',
        'Du fährst über die Stelle, an der du das Tor gezeichnet hast, und hörst Ruth noch einmal über deine Kartoffel lachen. Was sie heute auf die Karte setzen würde, weißt du nicht. Du faltest das Blatt auf den alten Kanten zusammen.'
      ]
    }
  }};
})();
