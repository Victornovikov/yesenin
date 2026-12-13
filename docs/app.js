// The entire essay, including the translation record, is already in the page.
'use strict';

const one = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const masthead = one('.masthead');
const settings = one('.settings');
const help = one('.help');
const jump = one('.jump');
const links = all('#sections a');
const sections = links.map(link => one(link.hash));

function pressed(buttons, active) {
  for (const button of buttons) button.setAttribute('aria-pressed', String(button === active));
}

function preferences() {
  for (const [key, fallback] of [['size', 'regular'], ['paper', 'paper']]) {
    const buttons = all('[data-' + key + ']', settings);
    function apply(value) {
      const choice = buttons.find(b => b.dataset[key] === value) || buttons[0];
      document.documentElement.dataset[key] = choice.dataset[key];
      pressed(buttons, choice);
    }
    let saved;
    try { saved = localStorage.getItem('yesenin-' + key); } catch { /* Storage is optional. */ }
    apply(saved || fallback);
    for (const button of buttons) {
      button.addEventListener('click', () => {
        apply(button.dataset[key]);
        try { localStorage.setItem('yesenin-' + key, button.dataset[key]); } catch { /* private mode */ }
      });
    }
  }
  settings.hidden = false;
}

function menu(open) {
  one('#sections').classList.toggle('open', open);
  jump.setAttribute('aria-expanded', String(open));
}

let activeSection = -1;
function progress() {
  const top = masthead.offsetHeight + 60;
  let index = 0;
  for (const [i, section] of sections.entries()) {
    if (section.getBoundingClientRect().top <= top) index = i;
  }
  if (index === activeSection) return;
  activeSection = index;
  links.forEach(link => link.removeAttribute('aria-current'));
  links[index].setAttribute('aria-current', 'location');
  jump.textContent = links[index].textContent;
  for (const [name, destination] of [['.prev', links[index - 1]], ['.next', links[index + 1]]]) {
    const control = one(name);
    if (destination) control.href = destination.hash;
    else control.removeAttribute('href');
  }
}

function navigation() {
  one('.bar').classList.add('ready');
  one('.mobile-controls').hidden = false;
  jump.addEventListener('click', () => menu(jump.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => {
    if (event.target !== jump) menu(false);
    for (const popup of [settings, help]) {
      if (!popup.contains(event.target) || event.target.closest('a')) popup.open = false;
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (jump.getAttribute('aria-expanded') === 'true') {
      menu(false);
      jump.focus();
    }
    for (const popup of [settings, help]) {
      if (popup.open) {
        popup.open = false;
        one('summary', popup).focus();
      }
    }
  });
  const narrow = matchMedia('(max-width:760px)');
  function facing() {
    all('.facing').forEach(details => { details.open = !narrow.matches; });
  }
  facing();
  narrow.addEventListener('change', facing);
  window.addEventListener('scroll', progress, { passive:true });
  window.addEventListener('resize', progress);
  progress();
}

// Excerpts overlap at stanza breaks. Advance through unique occurrences in
// poem order, preferring the passage already in view while it contains the word.
const study = one('.study');
const excerpts = all('.excerpt');
const modes = all('[data-mode]', study);
const stanza = one('.stanza-select');
const thread = one('.thread-select');
const follow = one('.follow');
const cue = one('.cue', study);
let current = excerpts[0];
let occurrence;

function display(mode, move = false) {
  const meaning = mode === 'meaning';
  const words = all('[data-thread]', study);
  const matches = words.filter(word => word.dataset.thread === thread.value);
  const places = [...new Set(matches.map(word => word.dataset.occ))];
  if (meaning && move) {
    const next = places[(places.indexOf(occurrence?.dataset.occ) + 1) % places.length];
    occurrence = matches.find(w => current.contains(w) && w.dataset.occ === next)
      || matches.find(w => w.dataset.occ === next);
    current = occurrence.closest('.excerpt');
  }
  if (meaning && (!matches.includes(occurrence) || !current.contains(occurrence))) {
    occurrence = matches.find(w => current.contains(w));
  }
  study.dataset.mode = mode;
  pressed(modes, modes.find(b => b.dataset.mode === mode));
  thread.hidden = !meaning;
  follow.hidden = !meaning;
  stanza.value = current.dataset.stanza;
  for (const excerpt of excerpts) excerpt.hidden = excerpt !== current;
  for (const word of words) {
    word.classList.toggle('thread-on', meaning && matches.includes(word));
    word.classList.toggle('current', meaning && word === occurrence);
  }
  if (meaning) {
    const name = thread.selectedOptions[0].textContent;
    cue.textContent = occurrence
      ? name + ' · ' + (+occurrence.dataset.occ + 1) + ' of ' + places.length + ' — '
        + document.getElementById('thread-' + thread.value).children[occurrence.dataset.occ].textContent
      : name + ' begins in stanza ' + matches[0].closest('.excerpt').dataset.stanza + '.';
    follow.textContent = (occurrence ? 'Next' : 'Find') + ' · ' + name + ' →';
  } else {
    cue.textContent = mode === 'sound'
      ? 'Bold syllables carry beats. Underlining pairs the rhymes. ' + current.dataset.cue
      : '';
  }
}

modes.forEach(button => button.addEventListener('click', () => display(button.dataset.mode)));
stanza.addEventListener('change', () => {
  current = excerpts.find(e => e.dataset.stanza === stanza.value);
  display(study.dataset.mode);
});
thread.addEventListener('change', () => {
  const words = all('[data-thread]', study).filter(w => w.dataset.thread === thread.value);
  occurrence = words.find(w => current.contains(w)) || words[0];
  current = occurrence.closest('.excerpt');
  display('meaning');
});
follow.addEventListener('click', () => display('meaning', true));
display('plain');
one('.toolbar').hidden = false;
one('.guide').hidden = true;

// Keep the native disclosures as the canonical, linkable notes. The short
// reading copy beside the verse is made only when someone selects a phrase.
const filters = all('[data-filter]');
const groups = all('.ledger-stanza');
let selected;
let origin;

function clearSelection(restore = false) {
  if (!selected) return;
  const group = selected.closest('.ledger-stanza');
  one('.annotation', group).hidden = true;
  one('.prompt', group).hidden = false;
  all('.selected', group).forEach(el => {
    el.classList.remove('selected');
    el.setAttribute('aria-expanded', 'false');
  });
  selected = null;
  if (restore) origin.focus();
}

function filter(state) {
  clearSelection();
  pressed(filters, filters.find(b => b.dataset.filter === state));
  for (const group of groups) {
    for (const note of all('.feature', group)) {
      note.hidden = state !== 'all' && note.dataset.verdict !== state;
    }
    group.hidden = !one('.feature:not([hidden])', group);
    if (state !== 'all') {
      if (!group.hasAttribute('data-was-open')) group.dataset.wasOpen = String(group.open);
      group.open = !group.hidden;
    } else if (group.hasAttribute('data-was-open')) {
      group.open = group.dataset.wasOpen === 'true';
      delete group.dataset.wasOpen;
    }
    for (const word of all('[data-ids]', group)) {
      const enabled = /\p{L}/u.test(word.textContent) && ids(word).length > 0;
      word.tabIndex = enabled ? 0 : -1;
      if (enabled) word.setAttribute('role', 'button');
      else word.removeAttribute('role');
    }
  }
}

function ids(word) {
  return word.dataset.ids.split(' ').filter(id => !document.getElementById(id).hidden);
}

function noteButton(content, label, fn) {
  const button = document.createElement('button');
  button.textContent = label;
  button.addEventListener('click', fn);
  content.append(button);
}

function select(word, id = ids(word)[0]) {
  const group = word.closest('.ledger-stanza');
  const note = document.getElementById(id);
  const close = selected === note && word === origin;
  clearSelection();
  if (close || !note) return;
  selected = note;
  origin = word;
  const peers = all('[data-ids]', group).filter(w => ids(w).includes(id));
  for (const peer of peers) {
    peer.classList.add('selected');
    peer.setAttribute('aria-expanded', 'true');
  }
  const box = one('.annotation', group);
  one('.prompt', group).hidden = true;
  const content = one('.note-body', box);
  const title = document.createElement('h4');
  title.textContent = one('summary', note).firstChild.textContent + ' · ' + note.dataset.verdict;
  content.replaceChildren(title, one('.explanation', note).cloneNode(true));
  box.hidden = false;
  const other = peers.find(w => w.matches('[role=button]') && w.closest('[lang]') !== word.closest('[lang]'));
  if (other) {
    const rect = other.getBoundingClientRect();
    if (rect.top < masthead.offsetHeight || rect.bottom > innerHeight) {
      noteButton(content, 'Go to the other phrase', () => {
        other.scrollIntoView({block:'nearest'});
        other.focus();
      });
    }
  } else {
    const missing = document.createElement('p');
    missing.textContent = 'There is no matching phrase in English.';
    content.append(missing);
  }
  for (const alternate of ids(word).filter(fid => fid !== id)) {
    const name = one('summary', document.getElementById(alternate)).firstChild.textContent;
    noteButton(content, name, () => {
      select(word, alternate);
      one('.close', box).focus({preventScroll:true});
    });
  }
}

for (const group of groups) {
  const box = one('.annotation', group);
  one('.alignment', group).classList.add('interactive');
  one('.prompt', group).hidden = false;
  box.id = group.id + '-annotation';
  one('.close', box).addEventListener('click', () => clearSelection(true));
  for (const word of all('[data-ids]', group)) {
    if (!/\p{L}/u.test(word.textContent)) continue;
    word.setAttribute('aria-controls', box.id);
    word.setAttribute('aria-expanded', 'false');
    word.addEventListener('click', () => select(word));
    word.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        select(word);
      }
    });
  }
  group.addEventListener('keydown', event => {
    if (event.key === 'Escape' && group.contains(selected)) clearSelection(true);
  });
  group.addEventListener('toggle', () => {
    if (!group.open && group.contains(selected)) clearSelection();
  });
}
filters.forEach(button => button.addEventListener('click', () => filter(button.dataset.filter)));
filter('all');
one('.filters').hidden = false;

// Keep normal fragment navigation and history. Open nested targets before
// the browser scrolls, including on a direct visit or a return with Back.
function reveal(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  if (hash === '#4' || hash === '#meaning') display('meaning');
  if (hash === '#3' || hash === '#sound') display('sound');
  if (target.closest('[hidden]')) filter('all');
  for (let parent = target; parent; parent = parent.parentElement) {
    if (parent.tagName === 'DETAILS') parent.open = true;
  }
  if (target.classList.contains('feature')) {
    const group = target.closest('.ledger-stanza');
    const word = all('[data-ids]', group).find(w => ids(w).includes(target.id));
    if (word && selected !== target) select(word, target.id);
  }
  if (target.tagName === 'DETAILS') one('summary', target).focus({preventScroll:true});
  else {
    target.tabIndex = -1;
    target.focus({preventScroll:true});
  }
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey) reveal(link.hash);
});
window.addEventListener('hashchange', () => reveal(location.hash));
// A reload restores a pixel offset from the previous lens, whose note may
// have had a different height. Land legacy step links on the named content.
window.addEventListener('pageshow', event => {
  if (!event.persisted && /^#[1-7]$/.test(location.hash)
      && performance.getEntriesByType('navigation')[0]?.type === 'reload') {
    requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }
});
if (location.hash) reveal(location.hash);
preferences();
navigation();
