'use strict';

const game = document.querySelector('#game');
const panel = document.querySelector('#panel');
const dialogBody = panel.querySelector('.dialog-body');
const closeButton = panel.querySelector('.close');
const saveKey = 'pytales:schulbank:geraeuschkarte:1';
const chapters = ['Das Schultor', 'Die Rückseite', 'Der leere Platz', 'Im Januar'];
const art = {
  opening: ['Das erste Zeichen', 'Ruth hält den Bleistift über das gefaltete Blatt. Sie sieht ihre Freundin mit einem schiefen Lächeln an.'],
  unfold: ['Die Karte auf der Bank', 'Eine Mitschülerin beugt sich zu den Freundinnen und ihrem Heft hinüber.'],
  empty: ['Der Platz am Fenster', 'Licht fällt auf die verlassene Holzbank. Auf dem Tisch liegen ein Heft und ein einzelner Stift.'],
  family: ['Zu Hause am Küchentisch', 'Die Mutter unterbricht ihre Arbeit am Küchentisch und schaut ihre Tochter an.'],
  meeting: ['Unter dem Torbogen', 'Im schattigen Hauseingang wendet Ruth sich ihrer Freundin zu.'],
  boundary: ['Der karierte Zettel', 'Ruth schiebt den Zettel in ihre Strickjacke und blickt ihre Freundin an.'],
  notebook: ['Die gefaltete Karte', 'Ein Bleistift liegt neben dem offenen Heft. Linien und Kreise verbinden die Geräusche auf der Karte.'],
  ending: ['Hinter der Bäckerei', 'Schräges Licht fällt durch den Torbogen in den stillen Hof.'],
  letter: ['Ruths Zeichenerklärung', 'Eine Hand tastet die Zeichen auf einem schmalen Papierstreifen ab.']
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
const context = (name, steps) => ({name, has:id=>steps.includes(id)});
const resolve = (data, ctx) => typeof data === 'function' ? data(ctx) : data;
function walk(name, steps) {
  let key = book.start;
  const prior = [], entries = [];
  if (book.scenes[key].arrivalEntry) entries.push(book.scenes[key].arrivalEntry);
  for (const step of steps) {
    const choices = resolve(book.scenes[key].choices, context(name,prior));
    const choice = choices.find(c=>c.id === step);
    if (!choice) throw new Error('Unbekannter Spielweg');
    prior.push(step);
    if (choice.entry) entries.push(choice.entry);
    key = choice.to;
    const arrival = book.scenes[key].arrivalEntry;
    if (arrival) entries.push(arrival);
  }
  return {key,scene:book.scenes[key],entries,ctx:context(name,steps)};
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
function picture(key, number, isCover=false) {
  const [caption,desc] = art[key];
  const img = el('img');
  Object.assign(img,{src:'bilder/'+key+'.webp',alt:desc,width:625,height:416});
  const print = group('div','print',img);
  if (!isCover) {
    const zoom = button('zoom','',()=>showPanel('Illustration',caption,[img.cloneNode(),el('p','',desc)]),'zoom');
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
      utility('notebook','Euer Heft','Die Geräuschkarte aufschlagen',showJournal),
      utility('archive','Quellenwerkstatt','Zwei Dokumente aus dem Jahr 1938 lesen',()=>showArchive('compare'))),
    el('p','edition-note','Für Klasse 9 · Figuren, Dialoge, Heft und Illustrationen sind erfunden. Die historischen Dokumente sind in den Quellen nachgewiesen.'));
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
  const {scene,ctx} = walk(run.name,run.steps);
  const title = el('h1','scene-title',scene.title);
  const nameText = s=>s.split('{name}').join(run.name);
  const progress = el('div','stepper');
  progress.setAttribute('aria-hidden','true');
  for (let i=1;i<=4;i++) progress.append(el('span',i===scene.chapter?'step current':i<scene.chapter?'step done':'step'));
  const bar = group('div','scene-bar',button('text-btn','Titelblatt',()=>{cover=true;render(true)}),el('span','chapter-label','Kapitel '+scene.chapter+' von 4 · '+chapters[scene.chapter-1]),progress);
  const body = group('article','story-copy',el('p','eyebrow',scene.date),title,el('p','scene-place',scene.place));
  body.append(group('div','prose',...resolve(scene.paragraphs,ctx).map(t=>el('p','',nameText(t)))));
  if (scene.ending) {
    body.append(el('p','end-note','Ende der Erzählung'),group('div','actions',
      button('primary','Euer Heft aufschlagen',showJournal,'book'),button('secondary','Neu beginnen',restart)));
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
  if (scene.journal||scene.ending) extras.append(button('text-btn','Einträge im Heft ansehen',showJournal,'book'));
  if (scene.source) extras.append(button('text-btn','Quellen vergleichen',()=>showArchive('compare'),'layers'));
  const aside = group('div','scene-art',picture(imageKey,index));
  return group('div','scene',bar,group('div','scene-layout',aside,body,extras));
}
function render(focus=false) {
  game.replaceChildren(cover?titlePage():scenePage());
  if (focus) {
    const h = game.querySelector('h1');
    h.tabIndex = -1;
    h.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
}
function tab(label,active,fn) {
  const n = button('tab'+(active?' active':''),label,fn);
  n.setAttribute('aria-pressed',String(active));
  return n;
}
function showJournal(selected,compare=false) {
  const entries = run ? walk(run.name,run.steps).entries : [];
  const leaves = [...new Set(entries.map(e=>e.leaf))];
  if (!leaves.length) {
    showPanel('Euer Heft','Die Geräuschkarte',[
      picture('notebook',Object.keys(art).indexOf('notebook')+1,true),
      el('p','','Das gefaltete Blatt ist noch leer. Sobald ihr ein Zeichen für das Schultor gefunden habt, kannst du hier euren ersten Eintrag lesen.'),
      el('p','locator','Das Heft und alle Einträge gehören zur erfundenen Erzählung.')
    ]);
    return;
  }
  const current = leaves.includes(selected)?selected:leaves[0];
  const notes = entries.filter(e=>e.leaf===current);
  const tabs = group('div','tabs',...leaves.map(l=>tab(l,l===current,()=>showJournal(l))));
  const paper = group('article','journal-paper',el('p','eyebrow','Blatt '+(leaves.indexOf(current)+1)),el('h3','',current));
  const shown = compare ? notes : [notes.at(-1)];
  for (const item of shown) paper.append(group('div','entry',el('p','date',item.date),el('p','hand',item.text)));
  if (notes.length>1) paper.append(button('secondary',compare?'Nur letzten Eintrag lesen':'Frühere Einträge vergleichen',()=>showJournal(current,!compare),'layers'));
  showPanel('Euer Heft','Die Geräuschkarte',[tabs,paper,el('p','locator','Fiktives Heft · Deine Einträge stehen in der Reihenfolge, in der du sie erlebt hast.')]);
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
    const interpretation = group('details','source-item',el('summary','','Was lässt sich aus beiden Quellen schließen?'),...archiv.documents.map(d=>el('p','',d.meaning)));
    content.push(grid,el('h3','',archiv.question),choices,feedback,interpretation);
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
  if (lastFocus?.isConnected && document.activeElement===document.body) lastFocus.focus({preventScroll:true});
});
restore();
render();
