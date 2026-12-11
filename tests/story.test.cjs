const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const sandbox = {window: {}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../story.js'), 'utf8'), sandbox);
const {start, scenes} = sandbox.window.book;
const value = (field, context) => typeof field === 'function' ? field(context) : field;

function read(scene, history) {
  const page = scenes[scene];
  assert.ok(page, `Unbekannte Szene: ${scene}`);
  const context = {name: 'Mia', has: id => history.includes(id)};
  return {
    paragraphs: value(page.paragraphs, context),
    choices: value(page.choices, context) || [],
    ending: !!page.ending,
  };
}

function play(ids) {
  let scene = start;
  const history = [];
  for (const id of ids) {
    const choice = read(scene, history).choices.find(option => option.id === id);
    assert.ok(choice, `Entscheidung ${id} fehlt in ${scene}`);
    history.push(id);
    scene = choice.to;
  }
  return read(scene, history);
}

test('Jede angebotene Entscheidung führt weiter, alle Szenen und Schlüsse sind erreichbar', () => {
  const visited = new Set();
  const endings = new Set();
  function visit(scene, history) {
    const {paragraphs, choices, ending} = read(scene, history);
    visited.add(scene);
    assert.ok(paragraphs?.length && paragraphs.every(p => typeof p === 'string' && p.trim()));
    if (ending) {
      endings.add(scene);
      assert.equal(choices.length, 0);
      return;
    }
    assert.ok(choices.length, `Sackgasse: ${scene}`);
    for (const choice of choices) {
      assert.ok(choice.id && choice.label && choice.to);
      assert.ok(!history.includes(choice.id), `Endlosschleife über ${choice.id}`);
      visit(choice.to, [...history, choice.id]);
    }
  }
  visit(start, []);
  assert.deepEqual([...visited].sort(), Object.keys(scenes).sort());
  assert.deepEqual([...endings].sort(), ['alone', 'message', 'together']);
});

const schoolQuestion = ['school-route', 'ask-list', 'from-desk'];
const privateRoutes = [
  schoolQuestion,
  ['school-route', 'copy-date', 'from-desk'],
  ['family-route', 'mother-private', 'from-kitchen'],
  ['family-route', 'mother-sound', 'from-kitchen'],
  ['yard-route'],
];
const fromBeginning = (helene, route) => ['two-strokes', 'pocket', helene, 'carry-on', ...route, 'sit'];
const hearsAboutList = page => page.choices.some(c => c.id === 'tell-list');

test('Ruth erfährt vom Klassenbuch erst nach ausdrücklicher Mitteilung', () => {
  for (const route of privateRoutes) {
    const history = fromBeginning('wait-hand', route);
    const offered = hearsAboutList(play(history));
    assert.equal(offered, route === schoolQuestion);
    if (offered) {
      const told = play([...history, 'tell-list']);
      assert.match(told.paragraphs.join(' '), /Mit einem Lineal/);
      assert.equal(hearsAboutList(play([...history, 'tell-list', 'heard-list'])), false);
    }
  }
});

test('Private Handlungen verändern weder Ruths Antworten noch ihren Brief oder das gemeinsame Ende', () => {
  for (const helene of ['wait-hand', 'show-both']) {
    const direct = fromBeginning(helene, ['yard-route']);
    for (const route of privateRoutes) {
      const via = fromBeginning(helene, route);
      const continuations = [
        [], ['q-help'], ['q-paper'], ['q-sound'], ['leave-talk'],
        ['leave-talk', 'promise-meet'],
        ['q-sound', 'heard-sound', 'leave-talk', 'request-key'],
      ];
      if (helene === 'wait-hand') continuations.push(['leave-talk', 'request-key']);
      for (const choices of continuations) {
        assert.deepEqual(play([...via, ...choices]).paragraphs, play([...direct, ...choices]).paragraphs);
      }
    }
  }
});

test('Ruth entscheidet aufgrund gemeinsamer Erlebnisse über den Zettel und seinen Inhalt', () => {
  const direct = ['yard-route'];
  const shared = fromBeginning('wait-hand', direct);
  const unfolded = fromBeginning('show-both', direct);
  const withSound = [...unfolded, 'q-sound', 'heard-sound'];
  const offer = ids => play([...ids, 'leave-talk']).choices.some(c => c.id === 'request-key');
  assert.equal(offer(unfolded), false);
  assert.equal(offer(shared), true);
  assert.equal(offer(withSound), true);
  const note = ids => play([...ids, 'leave-talk', 'request-key']).paragraphs;
  assert.notDeepEqual(note(shared), note(withSound));
  assert.match(note(withSound).join(' '), /mein Zeichen für den Keller/);
});
