'use strict';

(() => {
  const door = 'Die Tore';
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

  function letter(c) {
    return [
      c.has('q-sound') ? '„{name}, hier ist mein Zeichen für den Keller. Ein kleines ? mit einem Strich als Fuß, sonst sieht es aus wie ein krummer Nagel. Wenn du selbst nicht weißt, was du hörst, kannst du es daneben malen. Wenn du bloß nicht weißt, was ICH gehört habe, frag mich. Ruth“' :
        '„{name}, dreh den Streifen um und fahr mit dem Finger drüber. Fühlst du die zwei Buckel? Hab sie mit der Stricknadel ins Papier gedrückt. Der dicke ist fürs Tock am Schultor und der kleine fürs Tick. Jetzt kannst du unsere Karte mit geschlossenen Augen lesen. Für die Bäckerglocke muss mir noch was einfallen. Ruth“',
      c.has('two-strokes') ? '„Grete hat uns die beiden Striche geklaut. Sie klopft jetzt immer so bei mir an. Einmal fest, einmal ganz sacht.“' : '„Grete will wissen, wer von uns die Kartoffel ans Schultor gemalt hat. Ich hab gesagt, du zeichnest sonst sehr gut.“'
    ];
  }

  window.book = {start:'start', back, scenes:{
    start: {
      ...first, title:'Das Tor hat zwei Stimmen',
      paragraphs:[
        'Ruth hat die Nase fast auf der Bank. Unter ihrem Ärmel knistert das Blatt, das ihr eben zu einem Heft gefaltet habt. Vom Hof her schlägt das Tor. Du malst einen dicken Punkt.',
        '„Ein Punkt, {name}? Dann könnte es genauso gut eine Kartoffel sein.“ Ruth nimmt deinen Bleistift und schlägt mit dem Holz gegen die Bank. Tock. Mit dem Fingernagel setzt sie ein leises Tick dahinter. Draußen geht das Tor noch einmal. Genau so klingt es.',
        'Ihr seid elf. Bis zum Sommer wollt ihr eine Karte zeichnen, mit der man sich im Viertel sogar mit geschlossenen Augen zurechtfindet. Ruth hört an der Bäckerglocke, ob jemand kommt oder geht. Aber zeichnen kannst du besser. „Bei dir liegt das Tor mitten im Rinnstein“, sagst du und greifst nach dem Bleistift. Keine von euch lässt los.'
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
        'Die Bäckerglocke, der Milchwagen, das Gluckern im Fallrohr nach einem Schauer. Eure Karte ist voll. Nur am Rand hat Ruth noch Platz für eine gepunktete Linie gefunden. „Das ist Gretes Schulweg. Ab hier muss sie immer der Nase nach. Frische Schrippen.“',
        'Grete ist Ruths kleine Cousine. Sie möchte nächstes Jahr an eure Schule. „Sie rechnet uns beide unter den Tisch“, sagt Ruth. Ob Grete einen Platz bekommt, ist trotzdem ungewiss. Seit dem Frühjahr 1933 begrenzt der NS-Staat, wie viele jüdische Kinder höhere Schulen neu aufnehmen dürfen.',
        'Auf der Rückseite hat Ruth sechsmal versucht, das Gluckern im Fallrohr aufzuschreiben. Fünf Versuche sind durchgestrichen. Da dreht sich Helene von der Bank vor euch um. „Darf ich mal eure Karte sehen?“ Deine Hand liegt schon auf dem Umschlag.'
      ],
      choices:[
        {id:'wait-hand', label:'Die Hand vom Heft nehmen und Ruth fragen', to:'after-show',
          entry:leaf(back,may,'Ruth hat Helene vorn Gretes Schulweg gezeigt. Die Versuche auf der Rückseite hat sie für sich behalten.')},
        {id:'show-both', label:'Das Blatt auseinanderfalten, damit Helene die Karte sieht', to:'after-show',
          entry:leaf(back,may,'Ich habe den ganzen Bogen aufgefaltet. Ruth hat die Rückseite abgedeckt. Sie will selbst entscheiden, wann jemand ihre Versuche liest.')}
      ]
    },
    'after-show': {
      ...middle, image:'notebook', title:'Die Rückseite',
      paragraphs:c=>c.has('wait-hand') ? [
        '„Ruth?“ Du schiebst ihr das Heft hin. „Die Karte schon“, sagt sie zu Helene und zeigt ihr die gepunktete Linie. Ihr Daumen hält den Knick fest. Die Versuche bleiben darunter.',
        'Als Helene hinausläuft, macht Ruth dir das Fallrohr vor. Es klingt so echt, dass du zum Fenster schaust. Ruth grinst. „Später mach ich mal ein Hörspiel. Mit einem Wolkenbruch, der ganz Berlin unter Wasser setzt.“'
      ] : [
        'Helene fährt mit dem Finger über den Knick. Ruths Hand kommt von der anderen Seite. Jetzt liegen drei Hände auf dem Papier. Helene zieht ihre zuerst zurück. „Ich wollte doch bloß gucken.“',
        'Als ihr allein seid, streicht Ruth den Knick wieder glatt. „Ich streiche doch gerade deshalb Sachen durch, weil sie mir noch nicht gefallen. Frag mich nächstes Mal.“ Sie gibt dir das Heft zurück. Den Versuch mit dem Fallrohr nimmt sie an diesem Nachmittag auf einem eigenen Zettel mit.'
      ],
      choices:[{id:'carry-on',label:'Das Heft wieder einstecken',to:'empty'}]
    },
    empty: {
      ...school, title:'Nur eine Tasche unter der Bank', arrivalEntry:emptySeat, source:true, journal:true,
      paragraphs:c=>[
        'Wie jeden Morgen hängst du die Tasche an den linken Haken, damit Ruth an den rechten kann. Auch nach dem Klingeln hängt da nichts. Vorn sagt die Lehrerin, der Schulleiter lasse Ruth und die anderen jüdischen Schülerinnen nicht mehr zum Unterricht zu. Der Reichserziehungsminister Bernhard Rust hat am 15. November ihren Ausschluss aus den allgemeinen Schulen angeordnet.',
        'Du bist sechzehn. Seit fünf Jahren schiebst du Ruth das Heft hin, wenn draußen etwas zu hören ist. Heute rollt der Bleistift aus dem Falz bis an die Tischkante. Du wartest darauf, dass Ruth ihn aufhält. Er fällt.',
        c.has('two-strokes') ? 'Du hebst ihn auf. Von den beiden Strichen am Schultor ist der feine fast weg. Du ziehst ihn nach und schreibst daneben, was gerade passiert ist.' : 'Du hebst ihn auf. Neben deinem dicken Punkt steht noch immer „Tor“. Ruths kleines „tock tick“ passt gerade darunter. Du schreibst in die nächste Zeile, was gerade passiert ist.',
        'Nach dem Klingeln bleibt die Lehrerin am Pult sitzen. Du könntest warten. Zu Hause wird deine Mutter fragen, warum du so spät kommst. Und hinter der Bäckerei führt das Tor in Ruths Hof.'
      ],
      choices:[
        {id:'school-route',label:'Am Pult der Lehrerin warten',to:'desk'},
        {id:'family-route',label:'Mit dem Heft nach Hause gehen',to:'kitchen'},
        {id:'yard-route',label:'An Ruths Hoftür klingeln',to:'yard'}
      ]
    },
    desk: {
      ...school, image:'klassenbuch', title:'Das Klassenbuch', source:true,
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
      ...school, image:c=>c.has('ask-list')?'klassenbuch':'empty', title:'Ein Strich mit Tinte',
      paragraphs:c=>[
        c.has('ask-list') ? '„Nichts daneben.“ Die Lehrerin legt das Lineal an und streicht Ruths Namen durch. „Dann sieht das ja aus, als wäre sie von selber gegangen.“ Du wartest. Die Lehrerin wischt die Tinte vom Lineal.' : 'Du schreibst das heutige Datum ins Heft. Die Lehrerin sieht, wie du die Ziffern unterstreichst. Sie rückt das Klassenbuch näher an sich heran und schließt es. Deine Frage, ob Ruth ihre Zeichensachen selbst holen darf, bleibt unbeantwortet.',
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
        'Das Heft steht zwischen euch auf dem Tisch wie ein kleines Zelt. „Wie hat Ruth das denn erfahren?“, fragt deine Mutter. Du streichst einen Krümel aus dem Falz. „Ich hab sie heute gar nicht gesehen.“'
      ],
      choices:[
        {id:'mother-sound',label:'Deiner Mutter zeigen, wie Ruth den Riegel hört',to:'kitchen-after',
          entry:leaf(door,nov,'Heute habe ich Mutter das Schultor auf der Tischkante vorgespielt. Den zweiten Schlag hat sie erst beim dritten Versuch gehört.')},
        {id:'mother-private',label:'Das Heft schließen und mit der Mutter über die Lehrerin sprechen',to:'kitchen-after',
          entry:leaf(margin,nov,'Mutter hat gefragt, ob die Lehrerin Ruth Lebewohl gesagt hat. Ich war nicht dabei, als Ruth von ihrem Ausschluss erfahren hat.')}
      ]
    },
    'kitchen-after': {
      ...kitchen, title:'Die Frage am Tisch',
      paragraphs:c=>[
        c.has('mother-sound') ? 'Tock. Tick. Deine Mutter versucht es mit dem Messergriff. Viel zu laut. Du zeigst es ihr noch einmal mit dem Fingernagel, wie Ruth es damals gemacht hat. Beim dritten Mal hört deine Mutter den Unterschied.' : '„Hat sie Ruth wenigstens Lebewohl gesagt?“, fragt deine Mutter. Du merkst, wie rasch du dir eine ganze Szene ausdenken könntest, in der Ruth vor dem Pult steht. „Ich weiß es nicht“, sagst du. Ihr sitzt einen Augenblick still, bis deine Mutter das Brot weiterschneidet.',
        '„Wenn du zu Ruth willst, komm ich mit.“ Mutter greift schon nach der Schürzenschleife. „Warte“, sagst du. „Ich weiß noch gar nicht, was ich ihr sagen soll.“'
      ],
      choices:c=>[
        {id:'from-kitchen', label:c.has('mother-sound') ? 'Allein zu Ruth gehen und unterwegs auf die Tore hören' : 'Allein zu Ruth gehen und ihr die erste Frage überlassen', to:'yard',
          entry:leaf(margin,nov,c.has('mother-sound') ? 'Von uns bis zur Bäckerei drei Tore. Ich habe auf den zweiten Schlag gewartet wie Mutter vorhin. Keins klang wie unseres.' : 'Bis zur Bäckerei hatte ich Mutters Frage im Kopf. Vor der Haustür habe ich mir vorgenommen, Ruth erst mal reden zu lassen.')},
        {id:'stay-kitchen',label:'Heute am Küchentisch bleiben',to:'alone'}
      ]
    },
    yard: {
      ...yard, title:'Auf der untersten Stufe',
      paragraphs:[
        'Frau Levin öffnet. Ruth kommt die Treppe herunter und bleibt eine Stufe über dir stehen. „Sag mal, {name}, soll dein Fuß draußen bleiben oder kommt der mit rein?“ Du ziehst ihn von der Schwelle. Da ist sie wieder, diese kleine Falte neben ihrem Mund.',
        '„Wir dürfen nicht mehr zusammen zur Schule“, sagst du. Ruth nickt. „Ich weiß. Setz dich einen Moment. Oben fragt jeder, was wir jetzt machen. Kann ich hier unten einfach mal sitzen?“ Sie rückt zur Seite. Aus ihrer Strickjacke schaut ein Stück kariertes Papier.'
      ],
      choices:[{id:'sit',label:'Neben Ruth auf der Stufe Platz nehmen',to:'questions'}]
    },
    questions:{
      ...yard, title:'Was du sie fragen kannst',
      paragraphs:c=>[{
        'heard-list':'Ruth streicht mit dem Daumen über die Kante der Stufe, einmal hin, einmal zurück. Du lässt ihr Zeit.',
        'heard-help':'Von der Acht im Staub ist noch ein halber Kreis übrig. Ihr sitzt beide da und schaut ihn an.',
        'heard-paper':'Ruth lässt den Zettel in der Tasche. Nach einer Weile rückt sie ein Stück näher zu dir.',
        'heard-sound':'Das Klopfen setzt aus. Ruth spitzt die Ohren. Ihr wartet, bis es wieder anfängt.'
      }[c.last] || 'An der Wand gegenüber wandert das Licht ein Stück höher. Ruth legt beide Hände um ihre Knie. Ihr habt eine Weile für euch.'],
      choices:questions
    },
    sound:{
      ...yard, image:'fenster', title:'Hinter dem Fenster',
      paragraphs:[
        'Ruth hebt den Kopf. „Hör mal ans Kellerfenster. Dieses tack – tack – tack.“ Du siehst nur den wehenden Zipfel einer Gardine. „Eine Nähmaschine?“, fragst du.',
        '„Dachte ich auch. Bis ich die Frau unten hab Zwiebeln hacken sehen.“ Ruth lacht leise. „Stell dir das mal im Hörspiel vor. Ich könnte eine ganze Schneiderei spielen, mit einer einzigen Zwiebel.“',
        'Sie beugt sich über die Karte. „Lass mir ein bisschen Rand. Da kommt ein Fragezeichen hin, wenn wir bloß raten, was wir hören.“'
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
        c.has('wait-hand') ? '„Weißt du noch, wie du mich vor Helene gefragt hast, ob sie das Heft sehen darf?“ Ruth tippt auf deine Manteltasche. „Du darfst übrigens auch die Rückseite lesen. Sogar den durchgestrichenen Quatsch.“' : 'Ruth tippt auf deine Manteltasche. „Bei Helene damals wär ich am liebsten mit dem ganzen Blatt abgehauen. Ich hab den Zettel mit dem Fallrohr noch. Den behalt ich für mich. Aber die Karte ist immer noch unsere, oder?“ Du nickst.',
        c.has('q-sound') ? '„Das mit dem Fragezeichen zeichne ich dir auf, wenn du magst. Nur für dich. Ich werfe es dir im Januar ein.“' :
          c.has('wait-hand') ? '„Für unser Schultor ist mir was eingefallen. Eine Zeichenerklärung, die du sogar im Dunkeln lesen kannst. Soll ich sie dir im Januar in den Briefkasten werfen?“' : '„Einen losen Zettel für deine Tasche mach ich diesmal lieber nicht. Ich würd gern selber in die Karte zeichnen.“',
        'Oben ruft Frau Levin. Ruth steht auf. „Wir könnten uns auch hier am Tor treffen. Am ersten Sonntag im Januar. Was meinst du?“'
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
        'Der erste Sonntag im Januar ist gleich der Neujahrstag. Weil es nieselt, hast du das Heft unter dem Mantel. Ruth wartet hinter der Bäckerei. Sie fährt Gretes gepunkteten Schulweg zurück bis zur Glocke. „Hier biegen wir jetzt ab. Bis zu mir. Unser Hoftor fehlt noch.“ Ihr müsst es viermal auf- und zumachen, bis überhaupt etwas zu hören ist.',
        c.has('q-sound') ? '„Das ist einer für unser Fragezeichen“, sagst du. Ruth schüttelt den Kopf. „Wir wissen doch genau, was das ist. Es ist bloß verflucht leise.“ Sie hält dir das Heft hin.' : '„Ein Punkt reicht da wohl“, sagst du. Ruth zieht die Brauen zusammen. „Rund und dick. Für so ein dünnes Quietschen.“ Sie hält dir das Heft hin. „Du kannst doch so fein zeichnen.“',
        c.has('two-strokes') ? 'Du schaust nach, wie dünn ihr damals den zweiten Schlag am Schultor gezeichnet habt. Für Ruths Hoftor muss dein Strich noch feiner sein. Du setzt die Spitze so leicht auf, dass du sie kaum spürst.' : 'Du schreibst „Tor“ neben die Bäckerei. „Diesmal ohne Kartoffel“, sagst du. Für das Quietschen ziehst du einen Strich, so fein, dass Ruth die Nase fast aufs Blatt legen muss.',
        'Ihr schreibt eure Namen unter die Karte und das Datum dazu. Ein Tropfen fällt genau auf die Jahreszahl. Ruth beugt sich noch einmal über deinen Strich. „Genau so leise, {name}. Jetzt stimmt’s.“'
      ]
    },
    message:{
      ...last, image:c=>c.has('q-sound')?'notebook':'letter', place:'Am Briefkasten', title:'Mit Ruths Hand geschrieben',
      letter,
      paragraphs(c) {
        const [front, back] = letter(c);
        return [
          'An einem Morgen im Januar findest du einen gefalteten Streifen im Briefkasten. Er ist so schmal, dass er zwischen die beiden Hälften eurer Karte passt. Auf der Außenseite steht dein Name in Ruths Schrift.',
          front,
          'Am Küchentisch legst du den Streifen neben Gretes gepunkteten Weg. Auf der Rückseite hat Ruth mit einem stumpfen Bleistift noch etwas dazugeschrieben.',
          back
        ];
      }
    },
    alone:{
      ...last, place:'Am Küchentisch', image:'notebook',title:'Die Stelle im Falz',
      paragraphs:c=>[
        c.has('keep-fold') ? 'An einem Nachmittag im Januar nimmst du das Heft wieder aus der Schublade. Seit eurem Gespräch auf der Treppe liegt es bei dir. Ihr habt nichts weiter verabredet.' : 'An einem Nachmittag im Januar suchst du ein sauberes Blatt. Unter den Schulheften liegt der kleine Bogen. Seit jenem Novembertag ist zwischen dir und Ruth keine Nachricht hin und her gegangen.',
        c.has('mother-sound') ? 'Der Bleistift fällt auf die Tischplatte. Tock. Vom Herd her antwortet deine Mutter mit einem leisen Tick. Diesmal trifft sie es genau.' :
          c.has('mother-private') ? 'Deine Mutter stellt zwei Tassen auf den Tisch. „Weißt du inzwischen, ob sich die Lehrerin von Ruth verabschiedet hat?“ Du schüttelst den Kopf. Die Milch in deiner Tasse zieht eine Haut.' :
          c.has('ask-list')||c.has('copy-date') ? 'Die Zeilen vom November sind mit der Feder geschrieben. Du erkennst noch den kleinen dunklen Klecks von der Pultkante. Daneben stehen Ruths alte Bleistiftzeichen.' : 'Der Falz ist an der Stelle dunkel geworden, an der der Bleistift sitzt. Auf der einen Seite deine Schrift, auf der anderen Ruths, die beim Schreiben immer ein bisschen aufwärts lief.',
        c.has('two-strokes') ? 'Du folgst Gretes gepunktetem Weg bis zu den beiden Strichen am Schultor. Der dünne Strich ist jetzt dunkler als der dicke. Du hast ihn im November nachgezogen.' : 'Du folgst Gretes gepunktetem Weg bis zu deinem dicken Punkt am Schultor. Jetzt, wo du ihn wieder siehst, hat er tatsächlich ein bisschen was von einer Kartoffel.',
        'Neben der Bäckerei wäre noch Platz für Ruths Hoftor. Du hältst den Bleistift darüber. Wie klingt das eigentlich? Du legst ihn zurück in den Falz.'
      ]
    }
  }};
})();
