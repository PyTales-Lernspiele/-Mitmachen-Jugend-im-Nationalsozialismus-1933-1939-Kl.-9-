'use strict';

const game = document.querySelector('#game');
const panel = document.querySelector('#panel');
const dialogBody = panel.querySelector('.dialog-body');
const closeButton = panel.querySelector('.close');
const saveKey = 'pytales:schulbank:geraeuschkarte:1';
const chapters = ['Das Schultor', 'Die Rückseite', 'Der leere Platz', 'Im Januar'];
const art = {
  opening: ['Das erste Zeichen', 'Ruth grinst ihre Freundin an, die die Stirn runzelt. Der Bleistift liegt quer auf ihrer Karte.'],
  unfold: ['Die Karte auf der Bank', 'Ruth legt eine Hand aufs Papier und sieht Helene an, die sich zu den Freundinnen umgedreht hat.'],
  empty: ['Der Platz am Fenster', 'Licht fällt auf die verlassene Holzbank. Auf dem Tisch liegen ein Heft und ein einzelner Stift.'],
  klassenbuch: ['Am Pult der Lehrerin', 'Ein Lineal mit einem blauen Tintenfleck liegt vor dem aufgeschlagenen Klassenbuch. Das Buch ist eine erfundene Illustration.'],
  family: ['Zu Hause am Küchentisch', 'Mutter und Tochter sehen einander über den Tisch hinweg an. Zwischen ihnen steht das Heft wie ein Zelt.'],
  meeting: ['Unter dem Torbogen', 'Unter dem Efeu neigt Ruth den Kopf und schaut ihrer Freundin fragend ins Gesicht.'],
  fenster: ['Am Kellerfenster', 'Eine Ecke der Spitzengardine weht durch den Spalt des offenen Fensters in den Hof.'],
  boundary: ['Der karierte Zettel', 'Ruth erwidert den Blick ihrer Freundin. Ein karierter Zettel ragt aus der Tasche ihrer Strickjacke.'],
  notebook: ['Die gefaltete Karte', 'Ein Bleistift liegt neben dem offenen Heft. Linien und Kreise verbinden die Geräusche auf der Karte.'],
  ending: ['Hinter der Bäckerei', 'Schräges Licht fällt durch den Torbogen in den stillen Hof.'],
  letter: ['Ruths Zeichenerklärung', 'Ein schmaler Streifen liegt auf der Karte. Im schrägen Licht werfen zwei kleine Erhebungen Schatten.']
};
const paths = {
  brand:'<path d="M12 5.5C9 3.5 5.5 3.4 2 4.2v14c3.5-.8 7-.5 10 1.8 3-2.3 6.5-2.6 10-1.8v-14c-3.5-.8-7-.7-10 1.3V20"/><path d="M5 7.5c1.8-.2 3.5.2 5 1M14 8.5c1.5-.8 3.2-1.2 5-1"/>',
  book:'<path d="M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1v15"/>',
  notebook:'<path d="m6 4 12-1 1 17-12 1zM4 5l1 16M9 8l6-.5M9 11l4-.3"/>',
  archive:'<path d="M3 4h18v5H3zM5 9v11h14V9M10 13h4"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  diagonal:'<path d="M6 18 18 6M7 6h11v11"/>',
  pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  zoom:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5M7 10h6m-3-3v6"/>',
  sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>',
  back:'<path d="m10 5-7 7 7 7M3 12h17"/>',
  layers:'<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>'
};
function icon(key) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  for (const [k,v] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.6','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',class:'icon'})) svg.setAttribute(k,v);
  svg.innerHTML = paths[key];
  return svg;
}
document.querySelectorAll('[data-icon]').forEach(n => n.append(icon(n.dataset.icon)));
function el(tag, cls, value) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (value != null) n.textContent = value;
  return n;
}
function group(tag, cls, ...children) {
  const n = el(tag,cls);
  n.append(...children);
  return n;
}
function button(cls, label, action, trailingIcon) {
  const n = el('button',cls,label);
  n.type = 'button';
  n.addEventListener('click',action);
  if (trailingIcon) n.append(icon(trailingIcon));
  return n;
}

let run = null;
let cover = true;
let lastFocus;
const context = (name, steps) => ({name, last:steps.at(-1), has:id=>steps.includes(id)});
const resolve = (data, ctx) => typeof data === 'function' ? data(ctx) : data;
function walk(name, steps) {
  let key = book.start;
  const prior = [], entries = [], forks = [];
  if (book.scenes[key].arrivalEntry) entries.push(book.scenes[key].arrivalEntry);
  for (const step of steps) {
    const choices = resolve(book.scenes[key].choices, context(name,prior));
    const choice = choices.find(c=>c.id === step);
    if (!choice) throw new Error('Unbekannter Spielweg');
    if (choices.length > 1 && forks.at(-1)?.key !== key) {
      forks.push({key, index:prior.length});
    }
    prior.push(step);
    if (choice.entry) entries.push(choice.entry);
    key = choice.to;
    const arrival = book.scenes[key].arrivalEntry;
    if (arrival) entries.push(arrival);
  }
  return {key,scene:book.scenes[key],entries,forks,ctx:context(name,steps)};
}
function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey));
    if (!saved || typeof saved.name !== 'string' || !saved.name.trim() || saved.name.length > 40 || !Array.isArray(saved.steps) || saved.steps.length > 80) return;
    walk(saved.name,saved.steps);
    run = {name:saved.name,steps:saved.steps};
    cover = false;
  } catch { /* A missing or unreadable local save opens the title page. */ }
}
function persist() {
  try { localStorage.setItem(saveKey,JSON.stringify(run)); } catch { /* Storage is optional. */ }
}
function enter(id) {
  run.steps.push(id);
  persist();
  render(true);
}
function showPanel(section, title, children) {
  stopSound();
  const titleNode = panel.querySelector('h2');
  panel.querySelector('#dialog-section').textContent = section;
  titleNode.textContent = title;
  dialogBody.replaceChildren(...children);
  if (!panel.open) {
    lastFocus = document.activeElement;
    panel.showModal();
  }
  panel.scrollTop = 0;
  titleNode.focus({preventScroll:true});
}
function nameForm() {
  const form = el('form','field');
  const label = el('label','','Dein Vorname in der Geschichte');
  label.htmlFor = 'first-name';
  const input = el('input','input');
  Object.assign(input,{id:'first-name',name:'vorname',value:'Lotte',maxLength:40,autoComplete:'off'});
  const start = el('button','primary','Geschichte beginnen');
  start.type = 'submit';
  start.append(icon('arrow'));
  form.append(label,input,start);
  form.onsubmit = e=>{
    e.preventDefault();
    run = {name:input.value.trim() || 'Lotte',steps:[]};
    cover = false;
    persist();
    panel.close();
    render(true);
  };
  showPanel('Die leere Schulbank','Wie nennt dich Ruth?',[
    el('p','','Du bist elf und sitzt in Berlin neben deiner Freundin Ruth. Für sie kannst du Lotte heißen oder einen anderen Vornamen wählen.'),form
  ]);
  input.focus();
  input.select();
}
function begin() {
  if (!run) return nameForm();
  cover = false;
  render(true);
}
function restart() {
  showPanel('Neuer Spielweg','Von vorn anfangen?',[
    el('p','','Wenn du eine neue Geschichte beginnst, ersetzt sie deinen bisherigen Spielstand und die Einträge in deinem Heft.'),
    group('div','actions',button('secondary','Zurück zur Geschichte',()=>panel.close()),button('primary','Neuen Namen wählen',nameForm,'arrow'))
  ]);
}
function replay() {
  const {forks} = walk(run.name, run.steps);
  const choices = el('div', 'choices');
  for (const {key, index} of forks) {
    const scene = book.scenes[key];
    const jump = button('choice', '', () => {
      run.steps = run.steps.slice(0, index);
      panel.close();
      persist();
      render(true);
    });
    jump.append(group('span', '', el('span', 'date', scene.date), scene.title), icon('arrow'));
    choices.append(jump);
  }
  showPanel('Anderer Spielweg', 'Wo möchtest du wieder einsetzen?', [
    el('p', '', 'Wähle eine frühere Entscheidung. Die Geschichte und das Heft beginnen dort wieder mit dem Stand von damals. Die späteren Einträge werden ersetzt.'),
    choices
  ]);
}

function enlarge(img, key) {
  const [caption] = art[key];
  // Place the faces, the pencil or Ruth's whole hand in the first close-up.
  const positions = {
    opening:[.5,.18], unfold:[.04,.91], family:[.5,.18], meeting:[.5,.3],
    letter:[.5,.82], empty:[.5,.88], boundary:[.36,.28], klassenbuch:[.4,.85]
  };
  const [left, top] = positions[key] || [.5,.5];
  const photo = img.cloneNode();
  const frame = group('div', 'zoom-frame', photo);
  const tip = el('span', 'zoom-tip', 'Zum Verschieben wischen oder Pfeiltasten nutzen.');
  const toggle = button('secondary', 'Details vergrößern', () => {
    const expanded = frame.classList.toggle('expanded');
    toggle.textContent = expanded ? 'Ganzes Bild' : 'Details vergrößern';
    tip.hidden = !expanded;
    if (expanded) {
      frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) * left;
      frame.scrollTop = (frame.scrollHeight - frame.clientHeight) * top;
      frame.focus({preventScroll:true});
      frame.scrollIntoView({block:'nearest'});
    }
  });
  tip.hidden = true;
  frame.tabIndex = 0;
  frame.setAttribute('role','region');
  frame.setAttribute('aria-label',caption);
  showPanel('Illustration', caption, [
    group('div','zoom-controls',toggle,tip), frame, el('p','zoom-caption',img.alt)
  ]);
}

function picture(key, number, isCover=false) {
  const [caption,desc] = art[key];
  const img = el('img');
  Object.assign(img,{src:'bilder/'+key+'.webp',alt:desc,width:625,height:416});
  const print = group('div','print',img);
  if (!isCover) {
    const zoom = button('zoom','',()=>enlarge(img,key),'zoom');
    zoom.setAttribute('aria-label','Illustration vergrößern');
    print.append(zoom);
  }
  const figcaption = group('figcaption','caption',
    el('span','fig-meta','Abb. '+String(number).padStart(2,'0')),el('span','fig-title',caption));
  return group('figure','illustration',print,figcaption);
}
function utility(glyph,title,desc,fn) {
  const n = button('utility-card','',fn);
  n.append(group('span','utility-icon',icon(glyph)),group('span','utility-copy',el('strong','',title),el('span','',desc)),icon('arrow'));
  return n;
}
function titlePage() {
  const title = group('h1','cover-title',el('span','','Die leere'),el('em','','Schulbank'));
  const meta = group('div','meta',icon('pin'),el('span','','Berlin'),el('span','meta-rule','·'),el('span','','1933–1939'));
  const copy = group('div','hero-copy',
    el('div','eyebrow','Interaktive Erzählung'),title,meta,
    el('p','intro','Ein Schulhof voller Geräusche. Ein Heft für zwei. Du sitzt neben Ruth und zeichnest mit ihr eine Karte eures Viertels. Dann bleibt ihr Platz leer.'),
    button('primary',run?'Geschichte fortsetzen':'Geschichte beginnen',begin,'arrow'));
  if (run) copy.append(button('text-btn','Neu beginnen',restart));
  const figure = picture('opening',1,true);
  return group('div','cover',
    group('section','hero',copy,figure),
    group('div','utility-row',
      utility('notebook','Euer Heft','Auf der Geräuschkarte hören und lesen',()=>showJournal('Karte')),
      utility('archive','Quellenwerkstatt','Zwei Dokumente aus dem Jahr 1938 lesen',()=>showArchive('compare'))),
    el('p','edition-note','Für Klasse 9 · Figuren, Dialoge, Heft und Illustrationen sind erfunden. Die Geräusche sind nachgebildet. Die historischen Dokumente findest du in den Quellen.'));
}
function materialLink(source) {
  const a = el('a','','Quelle öffnen');
  a.href = source.url;
  a.append(icon('diagonal'));
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.setAttribute('aria-label',source.title+' – Quelle öffnen (neuer Tab)');
  return a;
}
function historical(scene) {
  const sourcesByChapter = {1:['schule-1933'],2:['schule-1933','schulfoto'],3:['schulerlass','pogrom'],4:['schulerlass','berliner-schule']};
  const items = sourcesByChapter[scene.chapter];
  const texts = items.map(id=>archiv.sources.find(s=>s.id===id)).filter(Boolean);
  showPanel('Historischer Hintergrund',scene.date,texts.map(s=>group('section','source-item',el('h3','',s.title),el('p','',s.note),el('p','locator',s.locator),materialLink(s))));
}
function scenePage() {
  const {key,scene,ctx} = walk(run.name,run.steps);
  const title = el('h1','scene-title',scene.title);
  const nameText = s=>s.split('{name}').join(run.name);
  const progress = el('div','stepper');
  progress.setAttribute('aria-hidden','true');
  for (let i=1;i<=4;i++) progress.append(el('span',i===scene.chapter?'step current':i<scene.chapter?'step done':'step'));
  const bar = group('div','scene-bar',button('text-btn','Titelblatt',()=>{cover=true;render(true)}),el('span','chapter-label','Kapitel '+scene.chapter+' von 4 · '+chapters[scene.chapter-1]),progress);
  const body = group('article','story-copy',el('p','eyebrow',scene.date),title,el('p','scene-place',scene.place));
  const prose = el('div', 'prose');
  const letter = scene.letter?.(ctx);
  for (const paragraph of resolve(scene.paragraphs,ctx)) {
    prose.append(el('p', letter?.includes(paragraph) ? 'letter' : '', nameText(paragraph)));
  }
  body.append(prose);
  if (scene.ending) {
    body.append(el('p','end-note','Ende der Erzählung'),group('div','actions',
      button('primary','Euer Heft aufschlagen',()=>showJournal(),'book'),
      button('secondary','Anderen Weg spielen',replay),button('text-btn','Neu beginnen',restart)));
  } else {
    const choices = el('div','choices');
    if (scene.prompt) choices.append(el('h2','choice-prompt',scene.prompt));
    for (const c of resolve(scene.choices,ctx)) {
      const n = button('choice',nameText(c.label),()=>enter(c.id),'arrow');
      n.dataset.choice = c.id;
      choices.append(n);
    }
    body.append(choices);
  }
  const imageKey = resolve(scene.image,ctx);
  const index = Object.keys(art).indexOf(imageKey)+1;
  const extras = group('div','aside-actions',button('text-btn','Geschichtlicher Hintergrund',()=>historical(scene),'diagonal'));
  if (scene.journal) extras.append(button('text-btn','Einträge im Heft ansehen',()=>showJournal(),'book'));
  if (key === 'arrange' && ctx.has('wait-hand')) {
    extras.append(button('text-btn','Ruths Entwürfe ansehen',()=>showJournal(book.back, true),'book'));
  }
  if (scene.source) extras.append(button('text-btn','Quellen vergleichen',()=>showArchive('compare'),'layers'));
  const aside = group('div','scene-art',picture(imageKey,index));
  const cue = sceneSound(key,ctx);
  if (cue) aside.append(listen(cue));
  return group('div','scene',bar,group('div','scene-layout',aside,body,extras));
}
function render(focus=false) {
  stopSound();
  game.replaceChildren(cover?titlePage():scenePage());
  if (focus) {
    const h = game.querySelector('h1');
    h.tabIndex = -1;
    h.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
}
function tab(label,active,fn) {
  const n = button('tab',label,fn);
  n.setAttribute('aria-pressed',String(active));
  return n;
}
const sounds = {
  tor: {label:'Schultor', text:'Tock. Tick. Auf den dumpfen Schlag folgt das leise Klicken des Riegels.'},
  glocke: {label:'Bäckerglocke', text:'Zwei helle Töne. Der zweite klingt noch nach, als die Tür schon zu ist.'},
  rohr: {label:'Fallrohr', text:'Es gluckert in kleinen Schüben. Eine Pause, dann ein letzter Tropfen.'},
  keller: {label:'Kellerfenster', text:'Tack, tack, tack. Drei fast gleichmäßige Schläge dicht hintereinander.'}
};

function sceneSound(key, ctx) {
  if (key === 'kitchen-after' && ctx.has('mother-sound')) return 'tor';
  if (key === 'after-show' && ctx.has('wait-hand')) return 'rohr';
  if (key === 'message') return ctx.has('q-sound') ? 'keller' : 'tor';
  return {start:'tor', unfold:'rohr', 'desk-after':'glocke', sound:'keller'}[key];
}

let playing;
function stopSound() {
  window.klaenge?.stop();
  playing?.trigger.classList.remove('playing');
  playing = null;
}

async function hear(id, trigger, caption) {
  stopSound();
  const playback = {trigger};
  playing = playback;
  trigger.classList.add('playing');
  caption.textContent = sounds[id].text;
  const ok = await window.klaenge?.play(id);
  if (playing !== playback) return;
  if (!ok) caption.append(' (Ton ist hier nicht verfügbar.)');
  trigger.classList.remove('playing');
  playing = null;
}

function listen(id) {
  const caption = el('span','sound-caption',sounds[id].text);
  const trigger = button('text-btn', sounds[id].label+' anhören', () => hear(id,trigger,caption));
  trigger.prepend(icon('sound'));
  return group('div','listen',trigger,caption);
}

function soundMap(ctx) {
  const map = el('div','sound-map');
  const sketch = el('img');
  sketch.src = 'bilder/notebook.webp';
  sketch.alt = 'Die gepunktete Linie auf dem Heft führt vom Tor unten zur Glocke rechts oben.';
  map.append(sketch);

  const places = ['tor'];
  if (ctx.has('pocket')) places.push('glocke','rohr');
  if (ctx.has('heard-sound')) places.push('keller');
  const note = el('p','sound-text');
  note.setAttribute('aria-live','polite');
  const legend = el('p','hand');
  const annotations = {
    tor: ctx.has('two-strokes') ? 'Euer Zeichen am Schultor besteht aus zwei Strichen, einem dicken und einem dünnen.' :
      ctx.has('word-gate') ? 'Neben dem Punkt steht dein „Tor“. Ruth hat „tock tick“ daruntergesetzt.' : 'Ruth hört zwei Schläge. Wie würdest du sie zeichnen?',
    glocke: 'Gretes gepunkteter Weg führt am Bäcker vorbei. Ruth sagt, man könne auch mit der Nase dorthin finden.',
    rohr: 'Sechsmal hat Ruth versucht, den Klang aufzuschreiben. Fünf Versuche hat sie durchgestrichen.',
    keller: 'Ruths Fragezeichen steht für Geräusche, bei denen ihr euch noch unsicher seid. Hier klang das Zwiebelhacken wie eine Nähmaschine.'
  };
  for (const id of places) {
    const marker = button('map-pin pin-'+id, sounds[id].label, () => {
      for (const pin of map.querySelectorAll('button')) pin.setAttribute('aria-pressed',String(pin === marker));
      legend.textContent = annotations[id];
      hear(id, marker, note);
    });
    marker.prepend(icon('sound'));
    marker.setAttribute('aria-pressed','false');
    map.append(marker);
  }
  return group('div','map-page',
    el('p','map-hint','Wähle einen Ort auf der Karte, um das Geräusch zu hören und die Notiz zu lesen.'),
    map, group('div','map-note',note,legend));
}

function drafts() {
  return group('details','scrap',
    el('summary','','Ruths Versuche lesen'),
    el('p','locator','Ruth hat dir auf der Treppe erlaubt, die Rückseite zu lesen.'),
    group('p','hand', el('s','','Gluck.  Glucker.  Blubb.  Blubberblubb.  Glogloglo.'), '  Glu-glu … plink!'));
}

function letterSlip(ctx) {
  const [front, back] = book.scenes.message.letter(ctx);
  const words = el('p','hand');
  const face = el('p','date');
  const turn = button('text-btn','',()=>display(!reverse));
  words.setAttribute('aria-live','polite');
  let reverse = false;
  function display(flipped) {
    reverse = flipped;
    face.textContent = flipped ? 'Rückseite' : 'Vorderseite';
    words.textContent = (flipped ? back : front).replaceAll('{name}',()=>ctx.name);
    turn.textContent = flipped ? 'Zur Vorderseite' : 'Streifen umdrehen';
    turn.append(icon('layers'));
  }
  display(false);
  return group('section','scrap', el('h3','','Ruths Papierstreifen'),group('div','paper-slip',face,words),turn);
}

function journalLeaf(notes, number, ctx) {
  const paper = group('article','journal-paper', el('p','eyebrow','Blatt '+number),el('h3','',notes[0].leaf));
  const history = el('div','earlier');
  history.hidden = true;
  for (const item of notes.slice(0,-1)) {
    history.append(group('div','entry',el('p','date',item.date),el('p','hand',item.text)));
  }
  const last = notes.at(-1);
  const current = group('div','entry',el('p','date',last.date),el('p','hand',last.text));
  if (notes.length > 1) {
    const compare = button('text-btn compare','Frühere Einträge vergleichen',()=>{
      history.hidden = !history.hidden;
      compare.textContent = history.hidden ? 'Frühere Einträge vergleichen' : 'Nur letzten Eintrag lesen';
      compare.append(icon('layers'));
      compare.setAttribute('aria-expanded',String(!history.hidden));
    },'layers');
    compare.setAttribute('aria-expanded','false');
    paper.append(compare, history);
  }
  paper.append(current);
  if (last.leaf === book.back && ctx.has('wait-hand') && ctx.has('leave-talk')) paper.append(drafts());
  if (ctx.has('request-key') && last.date === book.scenes.message.date) paper.append(letterSlip(ctx));
  return paper;
}

function showJournal(selected, readDrafts = false) {
  const {entries,ctx} = run ? walk(run.name,run.steps) : {entries:[],ctx:context('',[])};
  const leaves = [...new Set(entries.map(e=>e.leaf))];
  const buttons = el('div','tabs journal-tabs');
  const page = el('div','journal-page');
  const labels = ['Karte', ...leaves];
  const initial = selected || entries.at(-1)?.leaf || 'Karte';
  function openLeaf(label) {
    stopSound();
    for (const n of buttons.children) n.setAttribute('aria-pressed',String(n.textContent === label));
    const notes = entries.filter(e=>e.leaf === label);
    page.replaceChildren(label === 'Karte' ? soundMap(ctx) : journalLeaf(notes,leaves.indexOf(label)+1,ctx));
  }
  if (leaves.length) {
    for (const label of labels) buttons.append(tab(label, false, ()=>openLeaf(label)));
  }
  openLeaf(initial);
  showPanel('Euer Heft','Die Geräuschkarte',[
    buttons,page,el('p','locator','Fiktives Heft · Die Einträge und Geräusche sind für die Geschichte gestaltet.')
  ]);
  if (readDrafts) {
    const draft = page.querySelector('details.scrap');
    draft.open = true;
    draft.querySelector('summary').focus();
    draft.scrollIntoView({block:'nearest'});
  }
}
function showArchive(mode) {
  const compare = mode==='compare';
  const content = [group('div','tabs',tab('Belege zur Geschichte',!compare,()=>showArchive('list')),tab('Quellenvergleich',compare,()=>showArchive('compare')))];
  if (compare) {
    content.push(el('h3','','Vom Erlass zum Stempel'),el('p','','Wer konnte wann von einer Vorschrift wissen? Ein Bericht aus Berlin und ein Pass aus Offenburg geben unterschiedliche Auskunft. Die Dokumente stammen von realen Menschen.'));
    const grid = el('div','doc-grid');
    for (const d of archiv.documents) {
      const s = archiv.sources.find(s=>s.id===d.source);
      grid.append(group('article','document',el('p','date',d.date),el('h4','',d.title),el('p','',d.excerpt),el('p','locator',s.locator),materialLink(s)));
    }
    const feedback = el('p','feedback');
    feedback.setAttribute('role','status');
    const choices = el('div','choices');
    for (const a of archiv.answers) {
      const n = button('choice',a.label,()=>{
        choices.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===n)));
        feedback.textContent = a.feedback;
      });
      n.setAttribute('aria-pressed','false');
      choices.append(n);
    }
    const dates = el('ol','timeline');
    for (const [date, fact] of archiv.timeline) {
      dates.append(group('li','',el('strong','',date),el('span','',fact)));
    }
    const interpretation = group('details','source-item',el('summary','','Die Daten im Zusammenhang lesen'),dates,
      ...archiv.documents.map(d=>el('p','',d.meaning)));
    content.push(grid,el('h3','',archiv.question),choices,feedback,interpretation);
    if (run?.steps.includes('carry-on')) {
      const source = archiv.sources.find(s=>s.id==='schulerlass');
      content.push(group('details','source-item',
        el('summary','','Und wann blieb Ruths Platz leer?'),
        el('p','','Am 15. November 1938 ordnete der Minister den Schulausschluss an. Im Spiel schreibt deine Figur am 17. November ins Heft, dass Ruth fehlt. Diesen zweiten Tag haben wir für die Geschichte gewählt.'),
        el('p','','Womit könntest du den letzten Schultag eines bestimmten Kindes belegen? Suche zum Beispiel in einem datierten Klassenbuch nach dem letzten Anwesenheitsvermerk. Wer den Eintrag gemacht hat und ob Seiten fehlen, wäre dabei wichtig.'),
        el('p','locator',source.locator),materialLink(source)));
    }
  } else {
    content.push(el('p','','Ruth, ihre Freundin und die Berliner Schule sind erfunden. Dialoge, Briefe und Heft sind für diese Geschichte geschrieben. Die KI-gestützten Illustrationen zeigen fiktive Szenen. Die folgenden Belege verorten die Handlung und sind einzeln nachprüfbar.'));
    const list = el('div','source-list');
    for (const s of archiv.sources) {
      list.append(group('details','source-item',group('summary','',el('strong','',s.title),el('small','',s.institution)),el('p','',s.note),el('p','locator',s.locator),materialLink(s)));
    }
    content.push(list);
  }
  showPanel('Begleitmaterial','Quellenwerkstatt',content);
}
document.querySelector('#home').onclick = ()=>{cover=true;render(true)};
document.querySelector('#notebook').onclick = ()=>showJournal();
document.querySelector('#sources').onclick = ()=>showArchive('list');
closeButton.onclick = ()=>panel.close();
panel.addEventListener('close',()=>{
  stopSound();
  if (lastFocus?.isConnected && document.activeElement===document.body) lastFocus.focus({preventScroll:true});
});
restore();
render();
