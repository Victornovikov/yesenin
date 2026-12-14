// One poem, seven views and a guided reading.
(function () {
  'use strict';
  function swipeStep(start, end, scroll, selected) {
    if (!start || !end || selected || Math.abs(scroll - start.page) > 9) return 0;
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) <= Math.max(50, Math.abs(dy) * 1.8)) return 0;
    return dx < 0 ? 1 : -1;
  }
  if (typeof document === 'undefined') {
    module.exports = { swipeStep };
    return;
  }
  const byId = (id) => document.getElementById(id);
  const data = JSON.parse(byId('edition-data').textContent);
  const { stanzas, threads } = data;
  const work = byId('work'),
    toolbar = byId('toolbar'),
    controls = byId('controls'),
    menu = byId('menu'),
    mast = byId('mast');
  const q = (s, r = document) => r.querySelector(s),
    many = (s, r = document) => [...r.querySelectorAll(s)];
  const txt = (v) =>
    String(v)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  const prose = (v) => txt(v).replace(/[А-яЁё]+(?: [А-яЁё]+)*/g, '<span lang="ru">$&</span>');
  const num = (n) => String(n).padStart(2, '0');
  const valid = (value, allow, defaultValue) => (allow.includes(value) ? value : defaultValue);
  const limit = (v, min, max) => Math.min(max, Math.max(min, Math.round(+v || min)));
  const startLine = (n) => 4 * n - 3;
  const stanzaOf = (line) => Math.ceil(line / 4);
  const button = (act, value, label, extra = '') =>
    `<button type="button" data-act="${act}" data-value="${txt(value)}" ${extra}>${label}</button>`;
  const ref = (label) => `<div class="ref">${label}</div>`;
  const tag = (name, label) => `<span class="threadtag" data-thread="${name}">${txt(label)}</span>`;
  const elements = { beat: 'Beats', rhyme: 'Rhyme & echo', thread: 'Threads' };
  const threadNames = {
    pity: 'Pity',
    joy: 'Joy',
    high: 'High word',
    low: 'Low landing',
    heat: 'Heat',
    soul: 'Body & soul',
  };
  const labels = {
    original: 'Original',
    russian: 'Russian',
    plain: 'Plain',
    sound: 'Sound',
    meaning: 'Meaning',
    together: 'Together',
    english: 'English',
    parallel: 'Parallel',
    literal: 'Literal',
    drafts: 'Drafts',
    choices: 'Choices',
    compare: 'Compare',
    record: 'Record',
    guide: 'Guide',
  };
  for (const f of Object.keys(data.counts)) labels[f] = f[0].toUpperCase() + f.slice(1);
  const spine = ['original', 'sound', 'meaning', 'together', 'english', 'drafts', 'record'];
  const draftTabs = ['drafts', 'choices', 'compare'];
  const recordTabs = ['record', ...Object.keys(data.counts)];
  const features = new Map(stanzas.flatMap((s) => s.features.map((f) => [f.id, f])));
  const featureStanza = (id) => Number(id.match(/^s(\d+)-/)[1]);
  const notesFor = ['claim', 'road', 'crowd', 'heat', 'boy', 'warning', 'bottles'];
  const settings = q('.preferences', menu);
  function pressed(buttons, active) {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === active));
  }

  function preferences() {
    for (const [key, fallback] of [
      ['size', 'regular'],
      ['paper', 'paper'],
    ]) {
      const buttons = many('[data-' + key + ']', settings);
      function apply(value) {
        const choice = buttons.find((b) => b.dataset[key] === value) || buttons[0];
        document.documentElement.dataset[key] = choice.dataset[key];
        pressed(buttons, choice);
      }
      let saved;
      try {
        saved = localStorage.getItem('yesenin-' + key);
      } catch {
        /* Storage is optional. */
      }
      apply(saved || fallback);
      for (const button of buttons) {
        button.addEventListener('click', () => {
          apply(button.dataset[key]);
          try {
            localStorage.setItem('yesenin-' + key, button.dataset[key]);
          } catch {
            /* private mode */
          }
        });
      }
    }
  }

  preferences();

  const aliases = Object.fromEntries(many('#static [data-alias]').map((a) => [a.id, a.dataset.alias]));
  const guideHTML = document.createElement('template');
  data.guide = byId('essay-text').innerHTML;
  guideHTML.innerHTML = data.guide;
  many('[data-alias]', guideHTML.content).forEach((a) => a.remove());
  const guideIDs = many('[id]', guideHTML.content).map((node) => node.id);
  const guideDefault = 'original';
  const safeScene = (k) => valid(k, guideIDs, guideDefault);
  const isGuide = () => state.mode === 'guide';
  const modes = () => (isGuide() || state.returnScene ? ['guide', ...spine] : spine);
  const isRecord = (m) => m === 'record';
  const isDraft = (m) => m === 'drafts';
  const layerKeys = Object.keys(elements);
  const firstDraft = () => stanzas.map(() => 1);
  function initial() {
    return {
      mode: 'original',
      gloss: true,
      line: 1,
      cover: true,
      scene: guideDefault,
      returnScene: null,
      thread: 'all',
      layers: [...layerKeys],
      parallel: false,
      filter: 'record',
      draftView: 'drafts',
      draft: firstDraft(),
      list: 0,
      feature: null,
      choice: null,
    };
  }
  function url() {
    const s = state;
    if (s.cover) return '#opening';
    const qs = new URLSearchParams();
    if (s.returnScene && !isGuide()) qs.set('from', s.returnScene.scene);
    if (!s.gloss) qs.set('gloss', 'off');
    if (s.thread !== 'all') qs.set('thread', s.thread);
    if (s.layers.length !== 3) qs.set('layers', s.layers.join('.'));
    if (s.mode === 'english' && s.parallel) qs.set('parallel', 1);
    if (isDraft(s.mode)) {
      const n = stanzaOf(s.line);
      qs.set('draft', s.draft[n - 1]);
      if (s.list === n) qs.set('all', 'yes');
      if (s.draftView !== 'drafts') qs.set('show', s.draftView);
      if (s.choice) qs.set('choice', s.choice);
    }
    if (isRecord(s.mode)) {
      if (s.feature) qs.set('feature', s.feature);
      if (s.filter !== 'record') qs.set('filter', s.filter);
    }
    return `#${s.mode}/${isGuide() ? s.scene : s.line}` + (qs.size ? '?' + qs : '');
  }
  // Resolve earlier edition links and current share links into one reading state.
  function fromURL() {
    const [path, query] = location.hash.slice(1).split('?');
    const [key, target] = path.split('/');
    const qs = new URLSearchParams(query);
    const s = initial();
    if (!key || key === 'opening' || key === 'title') return s;
    s.cover = false;
    const route = target || spine.includes(key) ? key : aliases[key] || key;
    const old = route.match(
      /^(plain|rus|read|english-s|sound|compare|meaning-(\w+)|attempts|wordbook|features)-?([1-7])$/,
    );
    const draft = route.match(/^(attempt|choice)-(\d+)-(\d+)$/);
    const comparison = route.match(/^compare([2-6])$/);
    const feature = features.has(route) ? route : features.has(target) ? target : qs.get('feature');
    if (features.has(feature)) {
      s.mode = 'record';
      s.feature = feature;
      s.line = startLine(featureStanza(feature));
    } else if (draft) {
      s.mode = 'drafts';
      s.line = startLine(+draft[2]);
      if (draft[1] === 'choice') {
        qs.set('show', 'choices');
        qs.set('choice', draft[3]);
      } else qs.set('draft', draft[3]);
    } else if (comparison || route === 'six') {
      s.mode = 'drafts';
      s.line = 5;
      if (comparison) {
        qs.set('show', 'compare');
        qs.set('draft', comparison[1]);
      } else qs.set('all', 'yes');
    } else if (old) {
      const name = old[1];
      s.mode = old[2]
        ? 'meaning'
        : {
            sound: 'sound',
            compare: 'together',
            read: 'english',
            'english-s': 'english',
            attempts: 'drafts',
            wordbook: 'drafts',
            features: 'record',
          }[name] || 'original';
      s.line = startLine(+old[3]);
      if (old[2]) qs.set('thread', old[2]);
      if (name === 'attempts') qs.set('all', 'yes');
      if (name === 'wordbook') qs.set('show', 'choices');
    } else if (route === 'attempts' || route === 'wordbook') {
      s.mode = 'drafts';
      if (route === 'attempts') qs.set('all', 'yes');
      else qs.set('show', 'choices');
    } else if (route.startsWith('record-')) {
      s.mode = 'record';
      qs.set('filter', route.slice(7));
    } else if (route === 'guide' || (!spine.includes(route) && guideIDs.includes(route))) {
      s.mode = 'guide';
      s.scene = safeScene(target || route);
    } else {
      s.mode = valid(route, spine, 'original');
      s.line = limit(target, 1, 28);
    }
    if (qs.has('from')) s.returnScene = { scene: safeScene(qs.get('from')) };
    s.gloss = qs.get('gloss') !== 'off';
    s.thread = valid(qs.get('thread'), Object.keys(threadNames), 'all');
    if (qs.has('layers')) s.layers = layerKeys.filter((l) => qs.get('layers').split('.').includes(l));
    s.parallel = qs.has('parallel');
    s.filter = valid(qs.get('filter'), recordTabs, 'record');
    s.draftView = valid(qs.get('show'), draftTabs, 'drafts');
    const n = stanzaOf(s.line);
    s.draft[n - 1] = limit(qs.get('draft'), 1, stanzas[n - 1].attempts.length);
    s.list = qs.has('all') ? n : 0;
    s.choice = qs.has('choice') ? limit(qs.get('choice'), 1, stanzas[n - 1].choices.length) : null;

    return s;
  }
  let state = fromURL();

  function layerControls() {
    return `<div class="layers" role="group" aria-label="Combined marks">${layerKeys
      .map(
        (k) =>
          `<label><input type="checkbox" data-layer="${k}" ${
            state.layers.includes(k) ? 'checked' : ''
          }><span class="key-${k}">${elements[k]}</span></label>`,
      )
      .join('')}</div>`;
  }
  function threadSelect() {
    return `<label class="threadselect"><span class="sr">Meaning thread</span><select aria-label="Meaning thread" id="threads">
 <option value="all">All six threads</option>${threads
   .map(
     (t) =>
       `<option value="${t.id}" ${state.thread === t.id ? 'selected' : ''}>${
         threadNames[t.id]
       }</option>`,
   )
   .join('')}</select></label>`;
  }
  function buttons(items, active, action, record = false) {
    return items
      .map((k) =>
        button(
          action,
          k,
          record && k === 'record' ? 'All' : labels[k],
          `aria-pressed="${active === k}"`,
        ),
      )
      .join('');
  }
  function extraControls(m) {
    if (m === 'together') return layerControls();
    if (m === 'meaning')
      return `<div class="group">${threadSelect()}${
        state.thread !== 'all'
          ? button('occur', -1, '←', 'aria-label="Previous stanza with this thread"') +
            button('occur', 1, '→', 'aria-label="Next stanza with this thread"')
          : ''
      }</div>`;

    if (m === 'english')
      return `<div class="group">${button(
        'parallel',
        0,
        'With Russian',
        `aria-pressed="${state.parallel}"`,
      )}</div>`;
    if (m === 'drafts')
      return `<div class="group">${buttons(draftTabs, state.draftView, 'draftMode')}</div>`;
    if (m === 'record')
      return `<div class="group">${buttons(recordTabs, state.filter, 'filter', true)}</div>`;
    return '';
  }
  function updateLocation() {
    const n = stanzaOf(state.line);
    const active = byId('position');
    let label = `Stanza ${n} / 7`;
    if (isGuide()) {
      const chapter = byId(state.scene)?.closest('[data-chapter]');
      label = chapter?.id === 'english' ? 'English' : `${chapter?.dataset.chapter || 1} of 5 · Guide`;
    }
    if (active) active.textContent = label + ' ⌄';
    const pct =
      (work.getBoundingClientRect().top * -1 + toolbar.getBoundingClientRect().bottom) /
      Math.max(1, work.offsetHeight - innerHeight + toolbar.offsetHeight + mast.offsetHeight);
    byId('progress').style.transform = `scaleX(${Math.min(1, Math.max(0, pct))})`;
  }
  function drawControls() {
    const m = state.mode;
    const showReturn = state.returnScene && !isGuide();
    controls.innerHTML = `<div class="controls-row">
 ${
   showReturn
     ? button('resume', '', '← Guide', 'class="return"')
     : button(
         'index',
         '',
         '',
         'id="position" aria-haspopup="dialog" aria-label="Jump to a section or stanza"',
       )
 }
 <nav aria-label="Reading views" class="viewtabs">${buttons(
   modes().filter((k) => !(showReturn && k === 'guide')),
   m,
   'mode',
 )}${!showReturn && !isGuide() ? '<span class="swipehint" aria-hidden="true">↔ Swipe</span>' : ''}</nav>
 </div>${extraControls(m)}`;
    updateLocation();
  }
  function drawOpening() {
    q('[data-act=poem]', mast).setAttribute('aria-pressed', String(!isGuide()));
    q('[data-act=guide]', mast).setAttribute('aria-pressed', String(isGuide()));
    byId('start').innerHTML =
      button('begin', 'original', 'Read all seven stanzas ↓') +
      button('begin', 'english', 'Read the English ↗');
  }
  function textBlock(row, k, content = row[k]) {
    return `<div class="line ${k}" lang="${
      k === 'ru' ? 'ru' : k === 'pron' ? 'ru-Latn' : 'en'
    }">${content}</div>`;
  }
  function verse(s, m) {
    let enFirst = m === 'parallel' || (m === 'english' && state.parallel);
    let enOnly = m === 'english' && !enFirst;
    const pair = enFirst || m === 'together' || m === 'meaning' || isRecord(m);
    const labels = enFirst
      ? ['English verse', 'Russian original']
      : pair
      ? ['Russian · Literal', 'English verse']
      : m === 'russian'
      ? ['Russian original']
      : ['Russian original', 'Literal English'];
    let classes =
      m === 'together'
        ? state.layers
        : m === 'sound'
        ? ['beat', 'rhyme']
        : m === 'meaning'
        ? ['thread']
        : [];
    let style = pair ? 'paired' : enOnly || m === 'russian' ? 'single' : 'literal';
    const thread = m === 'meaning' ? state.thread : 'all';
    const rows = s.rows
      .map((row) => {
        const left = textBlock(row, 'ru'),
          right = textBlock(row, 'en'),
          gloss = textBlock(row, 'gl');
        let body = '';
        if (enOnly) body = right;
        else if (m === 'russian') body = left;
        else if (enFirst) body = right + left;
        else if (pair) body = `<div class="source">${left}${gloss}</div>${right}`;
        else
          body =
            `<div class="source">${left}${m === 'sound' ? textBlock(row, 'pron') : ''}</div>` + gloss;
        return `<div class="row" data-line="${row.n}"><span class="lineno" aria-hidden="true">${num(
          row.n,
        )}</span>${body}</div>`;
      })
      .join('');
    return `<div class="verse ${style} ${classes.join(' ')}" data-only="${thread}">
 ${enOnly ? '' : `<div class="column-head">${labels.map((t) => `<span>${t}</span>`).join('')}</div>`}
 ${rows}</div>`;
  }
  function threadNote(s, all) {
    const keys = [...new Set(s.observations.map((o) => o[0]))];
    if (all)
      return keys
        .map((k) => {
          const phrases = s.observations.filter(([t]) => t === k).map((o) => txt(o[3]));
          if (phrases.length === 1 && phrases[0].toLowerCase() === threadNames[k].toLowerCase())
            return tag(k, threadNames[k]);
          return `<span>${tag(k, threadNames[k])} ${phrases.join(' · ')}</span>`;
        })
        .join(' ');
    const hits = s.observations.filter(([k]) => state.thread === 'all' || state.thread === k);
    return hits.length
      ? hits
          .map(
            ([k, w, note]) =>
              `<p>${tag(k, threadNames[k])} <span lang="ru">${txt(w)}</span> · ${prose(note)}</p>`,
          )
          .join('')
      : '<p class="quiet">This thread skips this stanza.</p>';
  }
  function annotation(s, m) {
    const note = commentary(s, m);
    // A phone has no margin. Leave the stanza break empty until the denial turns.
    if (!note || s.n > 2) return note;
    if (s.n === 1) return '<div class="margin-only">' + note + '</div>';
    return (
      '<div class="first-pair"><div class="below-only">' +
      ref('Stanza 1') +
      commentary(stanzas[0], m) +
      ref('Stanza 2') +
      '</div>' +
      note +
      '</div>'
    );
  }
  function commentary(s, m) {
    if (m === 'sound')
      return `<aside>${ref('Listen for the endings')}<p>${txt(
        s.cue,
      )}</p><details><summary>Pronunciation & stress</summary><p>The Latin reading is provisional. Bold marks our beats. Italics connect rhymes and echoes.</p></details></aside>`;
    if (m === 'meaning') return `<aside class="threadNotes">${threadNote(s, false)}</aside>`;
    if (m === 'together')
      return `<aside class="joint">${
        state.layers.includes('thread') ? `<div class="tags">${threadNote(s, true)}</div>` : ''
      }<p>${prose(s.joint)}</p>
 ${button('feature', s.sound, 'See the evidence ↗', 'class="link"')}</aside>`;
    return '';
  }
  function evidenceLinks(item) {
    return ['serves', 'breaks']
      .map((k) =>
        item[k]?.length
          ? `<div class="connections">${ref(k === 'serves' ? 'Protects' : 'Costs')}${item[k]
              .map((id) => button('feature', id, txt(features.get(id).name)))
              .join('')}</div>`
          : '',
      )
      .join('');
  }
  const author = { claude: 'Claude', both: 'Victor and Claude', victor: 'Victor Novikov' };
  function reason(item, key) {
    return `<details data-key="${key}" class="decision"><summary>Why this ${
      item.verdict ? 'verdict' : 'choice'
    }?</summary>
 <p>${prose(item.why)}</p>${evidenceLinks(item)}</details>`;
  }
  function draftWords(d, terms = []) {
    const lines = d.text.trimEnd().split('\n');
    return `<div class="draft-lines">${lines
      .map((line) => {
        let value = txt(line);
        for (const term of terms) value = value.replace(txt(term), `<mark>${txt(term)}</mark>`);
        return `<div>${value}</div>`;
      })
      .join('')}</div>`;
  }
  function draftBlock(s, d, terms, notes = true) {
    return `<div class="draftbody" data-draft="${d.n}">${ref(
      `Draft ${d.n} of ${s.attempts.length} · ${author[d.by]}`,
    )}
 ${draftWords(d, terms)}
 ${
   notes ? `<span class="verdict">${txt(d.verdict)}</span>${reason(d, `draft${s.n}-${d.n}`)}` : ''
 }</div>`;
  }
  function draftContent(s, m) {
    const n = s.n,
      id = state.draft[n - 1],
      items = s.attempts,
      active = items[id - 1],
      view = state.draftView;
    const listed = state.list === n && view === 'drafts';
    if (view === 'choices')
      return `<div class="choices">${s.choices
        .map(
          (c, i) => `<div id="choice-${n}-${i + 1}">
  ${ref(`Choice ${i + 1} · ${author[c.by]}`)}<h4>${prose(c.for)} → ${prose(c.picked)}</h4>
  <p>${c.options.map(prose).join(' · ')}</p>${reason(c, `choice${n}-${i + 1}`)}</div>`,
        )
        .join('')}</div>`;
    const compare = view === 'compare';
    const controls = `<nav class="draftnav" aria-label="Stanza ${n} drafts">${items
      .map((d) =>
        button(
          'draft',
          `${n}-${d.n}`,
          num(d.n),
          `aria-label="Stanza ${n}, draft ${d.n}" aria-pressed="${!listed && id === d.n}"`,
        ),
      )
      .join('')}</nav>`;
    const links = `<div class="actions">${button(
      'list',
      n,
      listed ? 'One draft' : `All ${items.length} drafts`,
    )}
 ${button(
   'pair',
   n,
   compare ? 'Single draft' : id === 1 ? 'Compare with next' : 'Compare with previous',
 )}</div>`;
    if (listed)
      return (
        controls +
        links +
        `<div class="all-drafts">${items.map((d) => draftBlock(s, d, [])).join('')}</div>`
      );
    if (compare) {
      const newer = items[Math.max(1, id - 1)],
        older = items[newer.n - 2];
      const changes = newer.compare || [[], []];
      return `${controls}<div class="duo">${draftBlock(s, older, changes[0], false)}${draftBlock(
        s,
        newer,
        changes[1],
        false,
      )}</div>
   ${links}<p class="review">${prose(newer.review || newer.why)}</p>${reason(
     newer,
     `pair${n}-${newer.n}`,
   )}`;
    }
    return `${controls}${draftBlock(s, active, [], false)}${links}
 <aside><span class="verdict">${txt(active.verdict)}</span><p>${prose(active.review || active.why)}</p>${
   active.review ? reason(active, `notes${n}-${id}`) : evidenceLinks(active)
 }</aside>`;
  }
  function workshop(s, m) {
    return `<div class="workshop ${state.draftView}">${draftContent(s, m)}</div>
 <details class="sourcecheck" data-key="original${
   s.n
 }"><summary>Check the original and gloss</summary>${verse(s, 'original')}</details>`;
  }
  function recordContent(s, m) {
    const status = state.filter;
    const entries = s.features.filter((f) => status === 'record' || status === f.state);
    const extra = data.additions.filter(
      (a) => a.where.includes(s.n) && ['record', 'added'].includes(status),
    );
    const rows = entries
      .map((f) => {
        const refs = [];
        for (const d of s.attempts)
          if ([...(d.serves || []), ...(d.breaks || [])].includes(f.id))
            refs.push(button('draftlink', `${s.n}-${d.n}`, `Draft ${d.n}`));
        for (const [i, c] of s.choices.entries())
          if ([...(c.serves || []), ...(c.breaks || [])].includes(f.id))
            refs.push(button('choicelink', `${s.n}-${i + 1}`, `Choice ${i + 1}`));
        return `<details data-key="${f.id}" class="feature" id="${f.id}" ${
          state.feature === f.id ? 'open' : ''
        }>
   <summary><span>${txt(f.name)}</span><small>${txt(f.state)}</small></summary>
   <div class="evidence"><span lang="ru">${txt(f.ru)}</span> → ${prose(f.en)}</div>
   <p>${prose(f.what)}</p>${f.note ? `<p>${prose(f.note)}</p>` : ''}
   ${f.source ? `<a target="_blank" rel="noopener" href="${txt(f.source)}">Source ↗</a>` : ''}
   <div class="actions">${refs.join('')}${button('inspect', s.n, 'Together ↗')}</div></details>`;
      })
      .join('');
    return `<div class="ledger">${rows}${extra
      .map(
        (a) =>
          `<div class="addition">${ref('Added in English')}<p>${prose(a.what)}</p>${
            a.note ? `<p>${prose(a.note)}</p>` : ''
          }</div>`,
      )
      .join('')}
 ${
   entries.length || extra.length ? '' : '<p class="quiet">No matching entries in this stanza.</p>'
 }</div>`;
  }

  const titles = {
    original: 'The original',
    russian: 'The original',
    plain: 'The original',
    literal: 'Line by line',
    sound: 'Sound',
    meaning: 'Meaning',
    together: 'Sound and meaning',
    english: 'The English translation',
    parallel: 'In parallel',
    drafts: 'Making the poem',
    record: 'What survived?',
  };
  const subheads = {
    original:
      'Russian with literal English. Hyphens join the English words that stand for one Russian word.',
    russian: 'Sergei Yesenin · 1923',
    plain: 'Russian with literal English',
    sound:
      'Bold syllables carry the beats. Italics connect selected rhymes and echoes. The pronunciation guide is provisional.',
    meaning: 'Trace a thread through all seven stanzas, in Russian and in English.',
    together:
      'Russian with a literal gloss alongside the finished English. The marks show where the sound and the sense meet.',
    english: 'Translated by Victor Novikov',
    parallel: 'Finished English with the Russian original',
    literal: 'Russian and literal English',
    drafts: 'Follow the changes, compare drafts and open the reasons behind each decision.',
    choices: 'The alternatives, in the order of the poem.',
    compare: 'Earlier and later drafts. Small revisions are marked where the wording stays close.',
  };
  function afterPoem(m) {
    if (state.returnScene) return '';
    if (m === 'original')
      return `<div class="afterword">${ref('After the last line')}
      <h3>What happened to the man who pitied nobody?</h3>
      <p>He ends up collecting corks to plug his soul. Go back to the break between the first two stanzas. One word ends the first and opens the second.</p>
      <nav class="actions" aria-label="Continue reading">
        ${button('readGuide', 'reversal', 'Follow that word in the guide →')}
        ${button('begin', 'english', 'Read the English translation ↗')}
      </nav></div>`;
    if (m === 'english')
      return `<div class="afterword">${ref('The translation')}
      <h3>What survived?</h3><p>${prose(data.assessment)}</p>
      <nav class="actions" aria-label="Examine the translation">
        ${button('readGuide', 'making', 'Follow six drafts of stanza two →')}
        ${button('begin', 'record', 'Read the translation record ↗')}
      </nav></div>`;
    return '';
  }
  function section(m) {
    const audit = isRecord(m),
      drafts = isDraft(m);
    const title = m === 'original' ? 'The whole poem' : titles[m];
    const sub = audit
      ? data.assessment
      : m === 'original' && !state.gloss
      ? 'Russian original'
      : subheads[m];
    const count = audit
      ? `<div class="totals">${Object.entries(data.counts)
          .map(([k, v]) =>
            button('filter', k, `<b>${v}</b> ${k}`, `aria-pressed="${state.filter === k}"`),
          )
          .join('')}</div>`
      : '';
    const body = stanzas
      .map((s) => {
        const label = `<div class="stanzahead">${button(
          'stanzaMenu',
          s.n,
          `<span>Stanza</span> ${num(s.n)}`,
          `aria-label="Stanza ${s.n} options"`,
        )}</div>`;
        const lines = drafts
          ? workshop(s, m)
          : `<div class="leaf">${verse(s, m === 'original' && !state.gloss ? 'russian' : m)}${annotation(
              s,
              m,
            )}</div>` + (audit ? recordContent(s, m) : '');
        return `<article id="poem-${s.n}" data-s="${s.n}">${label}${lines}</article>`;
      })
      .join('');
    return `<section id="section-poem" class="pass ${m} ${audit ? 'audit' : ''} ${
      drafts ? 'history' : ''
    }" data-mode="${m}">
 <header class="chapter-title"><div>${ref(
   txt(data.meta.author) + ' · ' + txt(data.meta.dated),
 )}<h2>${title}</h2></div><p>${sub}</p></header>${count}
 ${body}${afterPoem(m)}</section>`;
  }
  function showWork() {
    if (isGuide()) {
      work.innerHTML = data.guide;
      many('[data-alias]', work).forEach((a) => a.remove());
      many('.unit,.estanza,.finish,.colophon', work).forEach((u) => (u.dataset.scene = u.id));
      many('.chapter', work).forEach((c) => (q('.cap', c).dataset.scene = c.id));
      byId('english').dataset.scene = 'english';
      many('.draftseq .quad', work).forEach((d) => d.setAttribute('lang', 'en'));
    } else work.innerHTML = section(state.mode);
    work.className = 'frame ' + (isGuide() ? 'essay' : 'book');
    for (const d of many('.feature[open]', work)) highlight(d);
  }
  function highlight(d) {
    const section = d.closest('article');
    if (!section) return;
    many('.selected', section).forEach((item) => item.classList.remove('selected'));
    if (!d.open) return;
    for (const item of many('.feature[open]', section)) if (item !== d) item.open = false;
    const selector = d.id === 's1-three-beats' ? 'strong' : `[data-f~="${d.id}"]`;
    many(selector, section).forEach((span) => span.classList.add('selected'));
  }
  function changeView(m, n = state.line) {
    if (isGuide() && m !== 'guide') {
      state.returnScene = { scene: state.scene, y: window.scrollY, width: innerWidth };
    }
    if (!isDraft(m)) {
      state.list = 0;
      state.choice = null;
    }
    if (!isRecord(m)) state.feature = null;
    state.mode = m;
    state.line = limit(n, 1, 28);
    state.cover = false;
  }
  function openDraft(n, id, view = 'drafts', all = false) {
    changeView('drafts', startLine(n));
    state.draftView = view;
    state.draft[n - 1] = limit(id, 1, stanzas[n - 1].attempts.length);
    state.list = all ? n : 0;
    state.choice = null;
  }
  function openFeature(id) {
    const n = featureStanza(id);
    changeView('record', startLine(n));
    state.filter = 'record';
    state.feature = id;
  }
  function clip(el) {
    return el.getBoundingClientRect().top;
  }
  const topInset = () => (matchMedia('(max-height:510px)').matches ? 0 : mast.offsetHeight);
  const barEnd = () => topInset() + toolbar.offsetHeight;
  function targetStanza(n = stanzaOf(state.line)) {
    return byId(`poem-${n}`);
  }
  function targetElement() {
    if (state.cover) return byId('cover');
    if (isGuide()) return byId(state.scene) || q('.chapter', work);
    const a = targetStanza();
    if (isDraft(state.mode) || state.line === startLine(stanzaOf(state.line))) return a;
    return q(`.leaf [data-line="${state.line}"]`, a) || a;
  }
  function sceneNear(nodes, pixel) {
    let found = nodes[0];
    for (const item of nodes) {
      if (clip(item) > pixel) break;
      found = item;
    }
    return found;
  }
  // Save the line closest to the top of the reading area rather than a fraction of a long page.
  function sync() {
    const y = barEnd() + 24;
    state.cover = clip(byId('reading')) > topInset() + 10;
    if (isGuide()) {
      const target = sceneNear(many('[data-scene]', work), y + 48);
      state.scene = target.dataset.scene;
      const number = Number(
        target.dataset.stanza ||
          target.closest('.chapter')?.querySelector('[data-stanza]')?.dataset.stanza ||
          1,
      );
      const line = sceneNear(
        many('[data-line]', target).filter((el) => el.getClientRects().length),
        y,
      );
      state.line = Number(line?.dataset.line || startLine(number));
    } else {
      const section = sceneNear(many('.pass', work), y);
      // A tall viewport can show the end of stanza six above the whole of seven.
      // Keep the requested final line so the next thread jump wraps correctly.
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
      const articles = many('article', section);
      const article = atEnd ? articles.at(-1) : sceneNear(articles, y);
      const line = sceneNear(many('.leaf .row', article), y);
      const n = Number(article.dataset.s);
      const fallback = isDraft(state.mode) && stanzaOf(state.line) === n ? state.line : startLine(n);
      if (!atEnd || stanzaOf(state.line) !== n) state.line = Number(line?.dataset.line || fallback);
      if (state.feature && featureStanza(state.feature) !== n) state.feature = null;
    }
    updateLocation();
  }
  const detailKeys = () => many('details[open][data-key]', work).map((d) => d.dataset.key);
  function save(replace = true) {
    try {
      const snap = { state, top: scrollY, width: innerWidth, open: detailKeys() };
      if (replace && location.hash === url() && JSON.stringify(history.state) === JSON.stringify(snap))
        return;
      history[replace ? 'replaceState' : 'pushState'](snap, '', url());
    } catch {
      /* file previews can restrict the history API */
    }
  }
  function moveTo(element, offset = 12) {
    if (!element) return;
    window.scrollTo({
      top: Math.max(0, scrollY + clip(element) - barEnd() - offset),
      behavior: 'instant',
    });
  }
  function focusView(node) {
    if (!node) return;
    if (!node.matches('button,select,input,summary,a')) node.tabIndex = -1;
    node.focus({ preventScroll: true });
  }
  function draw(where = {}) {
    drawOpening();
    drawControls();
    showWork();
    if (where.open)
      many('details[data-key]', work).forEach((d) => {
        if (where.open.includes(d.dataset.key)) d.open = true;
      });

    toolbar.style.top = mast.offsetHeight + 'px';
    if (where.top != null) window.scrollTo(0, where.top);
    else if (state.cover) window.scrollTo(0, 0);
    else if (where.anchor) moveTo(byId(where.anchor));
    else if (isGuide()) moveTo(targetElement());
    else if (where.intro) moveTo(q('.chapter-title', byId('section-poem')));
    else if (state.choice && state.draftView === 'choices') {
      const d = byId(`choice-${stanzaOf(state.line)}-${state.choice}`);
      if (d) {
        q('details', d).open = true;
        moveTo(d);
      }
    } else if (isRecord(state.mode) && state.feature && byId(state.feature)) {
      const row = byId(state.feature);
      const first = targetElement();
      // Keep both the selected words and the verdict together where space allows.
      moveTo(first);
      if (clip(row) > innerHeight - 190) moveTo(row, Math.min(100, Math.max(20, innerHeight / 6)));
    } else moveTo(targetElement(), where.offset ?? 12);
    updateLocation();
    const ctrl = where.focus ? q(where.focus, controls) : null;
    const jump = where.jump ? q(where.jump, work) : null;
    focusView(ctrl || jump || (where.keyboard ? targetElement() : null));
    byId('status').textContent = `${labels[state.mode]}, stanza ${stanzaOf(state.line)}`;
  }
  let writing = false,
    pending;
  function schedule() {
    if (!writing) {
      writing = true;
      requestAnimationFrame(() => {
        writing = false;
        sync();
      });
    }
    clearTimeout(pending);
    pending = setTimeout(() => save(), 220);
  }
  function navigate(fn, where = {}) {
    clearTimeout(pending);
    if (menu.open) menu.close();
    const old = targetElement();
    if (where.preserve && !state.cover && old && !isGuide()) {
      const pos = clip(old) - barEnd();
      if (pos >= -45 && pos < innerHeight / 2) where.offset = pos;
    }
    save();
    fn();
    draw(where);
    save(false);
  }
  function resume() {
    const saved = state.returnScene;
    navigate(
      () => {
        state.mode = 'guide';
        state.cover = false;
        state.scene = saved?.scene || state.scene;
      },
      { top: saved?.width === innerWidth ? saved.y : null, keyboard: true },
    );
  }
  function selectMode(mode, focus = false) {
    if (mode === state.mode) return;
    if (mode === 'guide') {
      resume();
      return;
    }
    const atIntro = !isGuide() && clip(q('.chapter-title', byId('section-poem'))) > barEnd() - 30;
    navigate(() => changeView(mode), {
      preserve: true,
      intro: atIntro,
      focus: focus ? `[data-act="mode"][data-value="${mode}"]` : null,
    });
  }
  function openMenu(type, n = stanzaOf(state.line)) {
    settings.hidden = type !== 'index';
    q('#glossCheck', settings).checked = state.gloss;
    let title, body;
    if (type === 'credits') {
      title = 'Method & sources';
      body = q('#credits', guideHTML.content).innerHTML;
    } else {
      const local = type === 'stanzaMenu';
      title = local ? `Stanza ${n}` : 'Contents';
      const chapterList = isGuide()
        ? `<nav class="jumplist">${data.chapters
            .map((c, i) => button('scene', c.id, `<b>${num(i + 1)}</b>${txt(c.title)}`))
            .join('')}</nav>`
        : '';
      const links = spine
        .map((k) =>
          button(
            'jump',
            k,
            `${
              {
                original: 'Original & gloss',
                sound: 'Sound',
                meaning: 'Meaning',
                together: 'Together',
                english: 'English translation',
                drafts: 'Drafts & choices',
                record: 'Translation record',
              }[k]
            }`,
            `aria-pressed="${!isGuide() && state.mode === k}"`,
          ),
        )
        .join('');
      const numbers = stanzas
        .map((s) =>
          button(
            'number',
            s.n,
            num(s.n),
            `aria-label="Go to stanza ${s.n}" aria-pressed="${s.n === n}"`,
          ),
        )
        .join('');
      body =
        chapterList +
        ref('Stanza') +
        `<nav class="numbers">${numbers}</nav>` +
        ref(`Views · stanza ${num(n)}`) +
        `<nav class="jumplist" data-target="${n}">${links}</nav>` +
        `<div class="actions">${button('begin', 'original', 'Whole poem')}${button(
          'credits',
          '',
          'Method & sources',
        )}</div>`;
    }
    byId('options').innerHTML = body;
    byId('menu-title').textContent = title;
    if (!menu.open) menu.showModal();
    menu.scrollTop = 0;
  }

  // Links from the published essay lead to the same stanza and record in this edition.
  function followGuide(id) {
    const match = id.match(/^(sound|plain|meaning-(\w+)|attempts)-([1-7])$/);
    const choice = id.match(/^choice-(\d+)-(\d+)$/);
    const pair = id.match(/^compare(\d+)$/);
    if (id === 'opening') {
      home();
      return;
    }
    if (features.has(id)) {
      navigate(() => openFeature(id), { keyboard: true });
      return;
    }
    if (choice) {
      navigate(() => {
        openDraft(+choice[1], 1, 'choices');
        state.choice = +choice[2];
      });
      return;
    }
    if (pair || id === 'six') {
      navigate(() => openDraft(2, pair ? +pair[1] : 1, pair ? 'compare' : 'drafts', !pair));
      return;
    }
    if (id.startsWith('record') || id === 'attempts' || id === 'wordbook') {
      navigate(
        () => {
          if (id === 'attempts' || id === 'wordbook')
            openDraft(1, 1, id === 'attempts' ? 'drafts' : 'choices', id === 'attempts');
          else {
            changeView('record', 1);
            state.filter = id.split('-')[1] || 'record';
          }
        },
        { intro: true },
      );
      return;
    }
    if (match) {
      const n = +match[3];
      navigate(
        () => {
          if (match[1] === 'attempts') openDraft(n, 1, 'drafts', true);
          else {
            state.thread = match[2] || 'all';
            changeView(match[2] ? 'meaning' : match[1] === 'plain' ? 'original' : 'sound', startLine(n));
          }
        },
        { keyboard: true },
      );
      return;
    }
    if (guideIDs.includes(id))
      navigate(
        () => {
          state.cover = false;
          state.mode = 'guide';
          state.scene = id;
        },
        { keyboard: true },
      );
  }
  function home() {
    navigate(() => {
      state = initial();
    });
  }
  function pickDraft(n, id, show, all = false) {
    const action = show === 'choices' ? 'choice' : `draft`;
    navigate(() => openDraft(n, id, show, all), {
      jump: `#poem-${n} [data-act="${action}"][aria-pressed="true"]`,
    });
  }
  function openRecord(id) {
    navigate(() => openFeature(id), { keyboard: true });
  }
  function handle(b) {
    const { act, value: v } = b.dataset,
      n = +b.closest('article')?.dataset.s || stanzaOf(state.line);
    const numValue = Number(v);
    const [s, k] = v?.split('-').map(Number) || [];
    const focus = `[data-act="${act}"][data-value="${v}"]`;
    switch (act) {
      case 'home':
        return home();
      case 'close':
        return menu.close();
      case 'index':
      case 'credits':
        return openMenu(act);
      case 'stanzaMenu':
        return openMenu(act, +v);
      case 'poem':
        return navigate(
          () => {
            changeView('original');
            state.returnScene = null;
            state.gloss = true;
          },
          { keyboard: true },
        );
      case 'guide':
        if (isGuide()) return openMenu('index');
        if (state.returnScene) return resume();
        return navigate(
          () => {
            const n = stanzaOf(state.line);
            state.scene =
              state.cover || state.line === 1
                ? guideDefault
                : state.mode === 'english'
                ? `english-s${n}`
                : isDraft(state.mode) && n === 2
                ? `draft-${state.draft[1]}`
                : isRecord(state.mode)
                ? 'assessment'
                : state.line === 4
                ? 'reversal'
                : notesFor[n - 1];
            state.cover = false;
            state.mode = 'guide';
          },
          { keyboard: true },
        );
      case 'resume':
        return resume();
      case 'mode':
        return selectMode(v, true);
      case 'scene':
        return followGuide(v);
      case 'readGuide':
        return navigate(
          () => {
            state = initial();
            state.mode = 'guide';
            state.cover = false;
            state.scene = safeScene(v);
          },
          { keyboard: true },
        );
      case 'begin':
        return navigate(
          () => {
            if (v === 'guide') {
              state.scene = guideDefault;
              state.mode = 'guide';
              state.cover = false;
            } else {
              changeView(v, 1);
              state.parallel = false;
              state.gloss = true;
            }
          },
          { intro: true, keyboard: true },
        );
      case 'jump':
        return navigate(
          () => {
            const target = +b.closest('nav').dataset.target;
            if (v === 'drafts') openDraft(target, 1);
            else {
              changeView(v, stanzaOf(state.line) === target ? state.line : startLine(target));
              state.filter = 'record';
              state.feature = null;
            }
          },
          { keyboard: true },
        );
      case 'number':
        return navigate(
          () => {
            if (isGuide()) {
              state.scene = notesFor[numValue - 1];
              state.line = startLine(numValue);
              state.cover = false;
            } else changeView(state.mode, startLine(numValue));
          },
          { keyboard: true },
        );
      case 'parallel':
        return navigate(
          () => {
            state.parallel = !state.parallel;
          },
          { preserve: true, focus },
        );
      case 'draftMode':
        return navigate(
          () => {
            state.draftView = v;
            state.choice = null;
            state.list = 0;
          },
          { focus, preserve: true },
        );
      case 'draft':
        return pickDraft(s, k, b.closest('.workshop.compare') ? 'compare' : 'drafts');
      case 'draftlink':
        return pickDraft(s, k, 'drafts');
      case 'choicelink':
        return navigate(() => {
          openDraft(s, 1, 'choices');
          state.choice = k;
        });
      case 'list':
        return pickDraft(n, state.draft[n - 1], 'drafts', state.list !== n);
      case 'pair':
        return pickDraft(n, state.draft[n - 1], state.draftView === 'compare' ? 'drafts' : 'compare');
      case 'filter':
        return navigate(
          () => {
            const next = state.filter === v ? 'record' : v;
            state.filter = next;
            state.feature = null;
          },
          { preserve: true, focus },
        );
      case 'inspect':
        return navigate(() => changeView('together', startLine(n)), { keyboard: true });
      case 'feature':
        return openRecord(v);
      case 'occur': {
        for (let j = 1; j <= stanzas.length; j++) {
          const index = (n - 1 + numValue * j + stanzas.length) % stanzas.length;
          const row = stanzas[index].rows.find((r) => r.ru.includes(`data-thread="${state.thread}"`));
          if (row) return navigate(() => changeView('meaning', row.n), { focus });
        }
        break;
      }
    }
  }
  function interaction(event) {
    const button = event.target.closest('button[data-act]');
    if (button) {
      handle(button);
      return;
    }
    const a = event.target.closest('a[href^="#"]');
    if (a && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
      event.preventDefault();
      if (a.hash === '#reading') {
        navigate(
          () => {
            state.cover = false;
          },
          { intro: true, keyboard: true },
        );
        return;
      }
      followGuide(a.hash.slice(1));
      return;
    }
    const phrase = event.target.closest('article [data-f]');
    if (phrase && !window.getSelection()?.toString()) {
      const pass = phrase.closest('.pass');
      if (!pass.classList.contains('audit')) return;
      const candidates = phrase.dataset.f.split(' ').filter((id) => byId(id));
      if (!candidates.length) return;
      const id = candidates[(candidates.indexOf(state.feature) + 1) % candidates.length];
      const feature = byId(id);
      feature.open = true;
      highlight(feature);
      if (feature.getBoundingClientRect().top >= innerHeight - 80)
        moveTo(feature, Math.min(140, innerHeight / 4));
    }
  }
  function change(e) {
    const control = e.target;
    if (control.id === 'glossCheck') {
      navigate(
        () => {
          changeView('original');
          state.gloss = control.checked;
        },
        { preserve: true },
      );
      return;
    }
    if (control.dataset.layer) {
      const next = many('[data-layer]:checked', controls).map((item) => item.dataset.layer);
      navigate(
        () => {
          state.layers = next;
        },
        { preserve: true, focus: `[data-layer="${control.dataset.layer}"]` },
      );
    } else if (control.id === 'threads') {
      navigate(
        () => {
          state.thread = control.value;
        },
        { preserve: true, focus: '#threads' },
      );
    }
  }
  function switchSide(direction) {
    const list = modes();
    const next = list[list.indexOf(state.mode) + direction];
    if (next) selectMode(next);
  }
  function keydown(e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (!e.target.closest('.viewtabs')) return;
    const group = many('.viewtabs button', controls);
    const i = group.indexOf(e.target);
    const target = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: group.length - 1 }[e.key];
    if (target == null) return;
    e.preventDefault();
    const b = group[target];
    if (b) {
      b.focus({ preventScroll: true });
      selectMode(b.dataset.value, true);
    }
  }
  // Never cancel native scroll, text selection, zoom or edge navigation.
  let touch = null;
  byId('reading').addEventListener(
    'touchstart',
    (e) => {
      const finger = e.touches[0];
      touch = null;
      if (
        e.touches.length !== 1 ||
        finger.clientX < 28 ||
        finger.clientX > innerWidth - 28 ||
        e.target.closest('a,button,summary,input,select,label,dialog')
      )
        return;
      touch = {
        x: finger.clientX,
        y: finger.clientY,
        page: scrollY,
      };
    },
    { passive: true },
  );
  byId('reading').addEventListener('touchcancel', () => (touch = null), { passive: true });
  byId('reading').addEventListener(
    'touchend',
    (e) => {
      const t = touch;
      touch = null;
      if (!t || e.touches.length) return;
      const direction = swipeStep(t, e.changedTouches[0], scrollY, window.getSelection()?.toString());
      if (direction) switchSide(direction);
    },
    { passive: true },
  );
  function restore(snapshot) {
    clearTimeout(pending);
    if (menu.open) menu.close();
    state = snapshot?.state || fromURL();
    draw({ top: snapshot?.width === innerWidth ? snapshot.top : null, open: snapshot?.open });
  }
  if (typeof menu.showModal === 'function') {
    history.scrollRestoration = 'manual';
    const fallback = byId('static');
    fallback.remove();
    byId('app').hidden = false;
    try {
      draw();
      if (['#contents', '#sections'].includes(location.hash)) openMenu('index');
    } catch (e) {
      byId('app').hidden = true;
      document.body.append(fallback);
      throw e;
    }
    document.addEventListener('click', interaction);
    document.addEventListener('change', change);
    document.addEventListener('keydown', keydown);
    work.addEventListener(
      'toggle',
      (e) => {
        const d = e.target;
        if (!d.isConnected || !d.classList.contains('feature')) return;
        if (!d.open && d.id !== state.feature) return;
        state.feature = d.open ? d.id : null;
        highlight(d);
        save();
      },
      true,
    );
    window.addEventListener('popstate', (e) => restore(e.state));
    window.addEventListener('scroll', schedule, { passive: true });
    let width = innerWidth;
    window.addEventListener('resize', () => {
      toolbar.style.top = mast.offsetHeight + 'px';
      if (width !== innerWidth && !state.cover) moveTo(targetElement());
      width = innerWidth;
      schedule();
    });
    const origin = url();
    document.fonts.ready.then(() => {
      if (!state.cover && origin === url()) {
        if (state.feature || state.choice) draw();
        else moveTo(targetElement());
      }
      sync();
      save();
    });
  }
})();
