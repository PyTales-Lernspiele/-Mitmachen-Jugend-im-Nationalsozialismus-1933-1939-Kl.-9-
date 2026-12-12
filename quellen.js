'use strict';

// Sources and comparisons belong to the reader's archive, outside the story world.
window.archiv = {
  sources: [
    {
      id: 'schule-1933',
      title: 'Wer durfte weiter zur Schule gehen?',
      institution: 'Office of the Historian · Foreign Relations of the United States',
      locator: 'George A. Gordon an den US-Außenminister, Berlin, 1. Mai 1933. FRUS 1933, Band II, Dokument 205, S. 315–316, Absätze zum „Gesetz gegen die Überfüllung deutscher Schulen und Hochschulen“ vom 25. April (Reichsgesetzblatt 1933 I, S. 225).',
      url: 'https://history.state.gov/historicaldocuments/frus1933v02/d205#pg_316',
      note: 'Der amerikanische Diplomat berichtet über die Quoten für höhere Schulen und Hochschulen. Die Grenze von 1,5 Prozent betraf Neuaufnahmen. Schon eingeschriebene jüdische Schülerinnen und Schüler konnten unter bestimmten Bedingungen weiter die Schule besuchen. So ist es möglich, dass Ruth 1936 noch neben ihrer Freundin sitzt.'
    },
    {
      id: 'schulfoto',
      title: 'Lilli Eckstein auf einem Klassenfoto',
      institution: 'United States Holocaust Memorial Museum · Photograph of schoolgirls in Germany',
      locator: 'Heldenbergen, 1935. Sammlungseintrag irn515288, Gruppenaufnahme und handschriftlicher Vermerk auf der Rückseite.',
      url: 'https://collections.ushmm.org/search/catalog/irn515288',
      note: 'Lilli steht mit anderen Mädchen vor der Schule. Laut Museum wurde sie ein halbes Jahr nach der Aufnahme ausgeschlossen, weil sie Jüdin war. Auf der Rückseite steht auf Englisch „we were expelled from school“ (wir wurden von der Schule verwiesen). Wer mit „wir“ gemeint war und wann die Notiz entstand, bleibt offen.'
    },
    {
      id: 'pogrom',
      title: 'Berlin am Morgen des 10. November',
      institution: 'Office of the Historian · Foreign Relations of the United States',
      locator: 'Hugh Wilson an den US-Außenminister, Berlin, 10. November 1938, Telegramm Nr. 605. FRUS 1938, Band II, Dokument 319, S. 395–396, erster Absatz.',
      url: 'https://history.state.gov/historicaldocuments/frus1938v02/d319',
      note: 'In den Novemberpogromen griffen Täter jüdische Menschen, Synagogen und Geschäfte an. Wilson meldete brennende Synagogen in Berlin und zertrümmerte Schaufenster. Er vermutete, die Polizei habe Anweisung erhalten, die Angriffe zu dulden. Fünf Tage nach seinem Bericht ordnete der Reichserziehungsminister den Schulausschluss an.'
    },
    {
      id: 'schulerlass',
      title: 'Der Schulausschluss am 15. November 1938',
      institution: 'Institut für Qualitätsentwicklung an Schulen Schleswig-Holstein',
      locator: 'Peter Brozio, Grundlagen des Schulrechts Schleswig-Holstein (2022), S. 11, Absatz zum Erlass „Schulunterricht an Juden“. Dort auszugsweise im Wortlaut nach Joseph Walk, Jüdische Schule und Erziehung im Dritten Reich (1991), S. 64.',
      url: 'https://fachportal.lernnetz.de/files/rechtliche%20Grundlagen/Grundlagen%20des%20Schulrechts%20SH_%20WEB%20PDF%202.pdf#page=11',
      note: 'Der Reichserziehungsminister ordnete den Ausschluss jüdischer Kinder aus den allgemeinen Schulen an. Er behauptete, gemeinsamer Unterricht sei „für deutsche Schüler unerträglich“. Hier spricht der Minister im Namen der Kinder. Jüdische Schulen bestanden zunächst weiter. Der 17. November, an dem die Spielfigur vom Ausschluss erfährt, gehört zur erfundenen Geschichte.'
    },
    {
      id: 'berliner-schule',
      title: 'Eine Schulaufnahme in Berlin',
      institution: 'United States Holocaust Memorial Museum · Fritz Goldschmidt papers',
      locator: 'Jüdische Gemeinde Berlin, Aufnahme in die sechste Klasse, 31. Mai 1939. Sammlungseintrag irn511175, Beschreibung der Schulunterlagen.',
      url: 'https://collections.ushmm.org/search/catalog/irn511175',
      note: 'Die Jüdische Gemeinde Berlin bestätigte Fritz Goldschmidt die Aufnahme in die sechste Klasse. Das Schriftstück zeigt, dass die Gemeinde auch nach dem Ausschluss aus den allgemeinen Schulen Unterricht organisierte. Wann Fritz zuletzt eine andere Schule besucht hatte, lässt sich an dieser Aufnahme allein nicht ablesen.'
    },
    {
      id: 'telegramm',
      title: 'Ein Telegramm aus der US-Botschaft',
      institution: 'Office of the Historian · Foreign Relations of the United States',
      locator: 'Botschafter Hugh Wilson an den US-Außenminister, Berlin, 8. Oktober 1938, Telegramm Nr. 536. FRUS 1938, Band II, Dokument 313, S. 391, Absätze 1 und 2.',
      url: 'https://history.state.gov/historicaldocuments/frus1938v02/d313',
      note: 'Die Verordnung vom 5. Oktober steht im Reichsgesetzblatt 1938 I, S. 1342, §§ 1–2. Wilson nennt als Quelle für die Veröffentlichung am 7. Oktober eine Agenturmeldung. Das Reichsgesetzblatt lag der Botschaft noch nicht vor. Vom US-Generalkonsulat wusste er, dass dort Menschen schon Pässe mit dem neuen Stempel vorgelegt hatten.'
    },
    {
      id: 'pass',
      title: 'Der Reisepass von Erich Neu',
      institution: 'United States Holocaust Memorial Museum · Eric New passport',
      locator: 'Offenburg, 5. September 1938. Sammlungseintrag irn514812. Erste Innenseite mit rotem „J“, datiert auf den 14. Oktober 1938.',
      url: 'https://collections.ushmm.org/search/catalog/irn514812',
      note: 'Der Pass war schon ausgestellt, als die Verordnung kam. Der datierte Stempel erlaubt eine Aussage darüber, wann die Behörde die Vorschrift an diesem Dokument umsetzte.'
    }
  ],
  documents: [
    {
      source: 'telegramm', date: '8. Oktober 1938', title: 'Eine Botschaft meldet die Vorschrift',
      excerpt: 'Wilson berichtet auf Englisch, hier sinngemäß wiedergegeben. Laut einer Agenturmeldung ist die Verordnung im Reichsgesetzblatt vom 7. Oktober erschienen. Deutsche Jüdinnen und Juden müssen ihre Reisepässe abgeben. Ein Pass für Auslandsreisen wird wieder gültig, wenn die Behörde ihn besonders kennzeichnet. Das US-Generalkonsulat hat schon Pässe mit einem großen roten „J“ gesehen.',
      meaning: 'Wilson konnte die Meldung über die Verordnung noch nicht im Gesetzblatt nachlesen. Sein Telegramm unterscheidet die Meldung der Nachrichtenagentur von den Beobachtungen des Konsulats.'
    },
    {
      source: 'pass', date: '14. Oktober 1938', title: 'Ein Stempel in Erich Neus Pass',
      excerpt: 'Beschreibung des Originals: Der Pass von Erich Neu wurde am 5. September 1938 in Offenburg ausgestellt. Innen trägt er ein rotes „J“. Am Stempel steht ein zweites Datum: 14. Oktober 1938.',
      meaning: 'Als die Behörde den Pass kennzeichnete, war er schon über einen Monat alt. Der Stempel belegt die Umsetzung für diesen Pass. Er verrät nichts darüber, was Neu an diesem Tag sagte oder empfand.'
    }
  ],
  timeline: [
    ['5. September', 'In Offenburg wird der Pass für Erich Neu ausgestellt.'],
    ['5. Oktober', 'Das Reichsinnenministerium erlässt die Passverordnung.'],
    ['7. Oktober', 'Die Verordnung erscheint im Reichsgesetzblatt.'],
    ['8. Oktober', 'Wilson berichtet von bereits gekennzeichneten Pässen.'],
    ['14. Oktober', 'Dieses Datum trägt der Stempel in Neus Pass.']
  ],
  question: 'An welchem Datum lässt sich die Kennzeichnung für Erich Neus eigenen Pass belegen?',
  answers: [
    {label: 'Am 5. September, als sein Pass ausgestellt wurde.', feedback: 'Schau auf die zwei Daten im Pass. Der 5. September gehört zur Ausstellung. Der rote Stempel wurde später hinzugefügt.'},
    {label: 'Am 5. Oktober, als die Verordnung erlassen wurde.', feedback: 'Der 5. Oktober datiert die Vorschrift. Sie sagt, was Behörden tun sollten. Wann die Behörde Neus vorhandenen Pass kennzeichnete, zeigt die Innenseite.'},
    {label: 'Am 14. Oktober, dem Datum auf seinem Stempel.', feedback: 'Ja. Der Stempel im Pass trägt den 14. Oktober. Schon am 8. Oktober waren dem US-Generalkonsulat andere gekennzeichnete Pässe vorgelegt worden. Das macht den zeitlichen Unterschied zwischen einzelnen Fällen sichtbar.'}
  ]
};
