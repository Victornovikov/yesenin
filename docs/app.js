/* A reading place is a line or a camera cue. Keep it across reflow and excursions. */
(function () {
  'use strict';
  const byId = (id) => document.getElementById(id);
  const many = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));
  const root = document.documentElement;
  const analytics = window.readingAnalytics;
  const edition = JSON.parse(byId('edition-data').textContent);
  const aliases = Object.fromEntries(many('[data-alias]').map((a) => [a.id, a.dataset.alias]));
  const menu = byId('menu'),
    mast = byId('mast'),
    book = byId('book');
  const mobile = matchMedia('(max-width:759.98px)');
  const labels = { beat: 'Rhythm', sound: 'Rhyme', meaning: 'Meaning' };
  const keys = {
    pity: 'Pity',
    joy: 'Joy',
    high: 'Elevated diction',
    low: 'Everyday language',
    heat: 'Heat',
    soul: 'Body and soul',
  };
  const names = Object.keys(keys);
  const step = (n) => Math.floor((n - 1) / 4) + 1;
  const top = (el) => el.getBoundingClientRect().top;
  const dock = byId('turn');
  const bottom = () => innerHeight - dock.offsetHeight;
  const modes = mast.querySelector('.mobile-modes');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const show = (el, yes) => {
    el.hidden = !yes;
  };
  const pressed = (el, yes) => el.setAttribute('aria-pressed', String(yes));
  const status = (text) => {
    byId('status').textContent = text;
  };
  const focus = (el) => {
    if (!el.matches('a,button,select,input,summary')) el.tabIndex = -1;
    el.focus({ preventScroll: true });
  };
  let appendix = '',
    resume = null,
    fromMenu,
    busy = false,
    tick = 0,
    movement,
    place,
    lastID;
  const archive = {
    filter: 'all',
    group: 'all',
    stanza: 'all',
    view: 0,
    earlier: 1,
    later: 2,
    line: 1,
    changes: true,
  };
  const camera = window.PoemCamera?.create(edition.pairs, () => {
    lastID = null;
  });
  const takes = many('.take');
  const nextButton = byId('next-view');
  const endLinks = byId('v26-2').querySelector('nav');
  const artwork = byId('opening').querySelector('img');
  const introduction = byId('introduction');
  const review = introduction.querySelector('p:last-of-type');
  const original = byId('original');
  const readRows = many('.pair', original);
  const combined = reader('combined', 4, 'compare-');
  const english = reader('english', 5, 'english-s');
  const editions = [combined, english];
  const forAct = (act) => editions.find((r) => r.act === act);
  const forElement = (el) => editions.find((r) => r.section.contains(el));

  function knownPlace() {
    if (appendix) return { id: appendix, y: scrollY };
    const shot = camera?.here();
    if (shot) return shot;
    const y = mast.offsetHeight + 34;
    if (top(byId('v26-2')) <= y || scrollY >= root.scrollHeight - innerHeight - 1)
      return { id: 'v26-2', act: 6, offset: top(byId('v26-2')) };
    for (const r of [english, combined]) {
      if (top(r.section) <= y) {
        if (top(r.rows[0]) > r.inset() + 36)
          return { id: r.section.id, act: r.act, offset: top(r.section) };
        return r.anchorLine();
      }
    }
    if (top(byId('guided')) <= y) {
      const el = camera?.active ? takes.at(-1) : takes.findLast((el) => top(el) <= y + 65) || takes[0];
      return { id: el.id, name: el.dataset.name, act: +el.dataset.act, offset: top(el) };
    }
    if (top(original) > y) {
      const el = top(introduction) <= y ? introduction : byId('opening');
      return { id: el.id, act: 1, offset: top(el) };
    }
    const el = readRows.findLast((el) => top(el) <= y + modes.offsetHeight);
    if (!el) return { id: 'original', act: 1, offset: top(original) };
    return {
      id: 'original-s' + step(+el.dataset.line),
      act: 1,
      line: +el.dataset.line,
      offset: top(el),
    };
  }
  function update() {
    tick = 0;
    if (busy) return;
    place = knownPlace();
    const { act, id } = place;
    if (lastID !== id) {
      lastID = id;
      analytics?.position(id, act);
      byId('step-label').textContent = appendix ? 'Appendix' : act + ' of ' + edition.acts.length;
      byId('step-name').textContent = appendix
        ? byId(appendix).querySelector('h2').textContent
        : edition.acts[act - 1];
      many('#chapters a').forEach((el, i) => {
        if (act === i + 1) el.setAttribute('aria-current', 'step');
        else el.removeAttribute('aria-current');
      });
      const inOriginal = id.startsWith('original');
      many('[data-short]').forEach((a) =>
        a.classList.toggle('active', a.hash === '#english' ? act === 5 : inOriginal),
      );
      show(
        mast.querySelector('.mobile-modes'),
        !appendix &&
          mobile.matches &&
          (act === 3 ||
            ((inOriginal || act === 2) && root.dataset.language !== 'auto')),
      );
      const mode = root.dataset.language;
      const current = byId(id);
      const count = +(current?.dataset.built || 0);
      const pending = current?.querySelector('.verse-row:not(.built)');
      byId('step-label').title = place.name || '';
      if (mobile.matches && mode === 'poetic' && act < 5 && count < 28)
        byId('scene-ref').textContent = 'Reading ahead';
      if (mobile.matches && mode === 'auto' && act === 3 && count && pending && !current.classList.contains('workshop'))
        byId('scene-ref').textContent = 'Literal until the verse arrives';
    }
    const end = document.documentElement.scrollHeight - innerHeight;
    if (!appendix && !movement) {
      const next = nextStop();
      dock.toggleAttribute('data-end', !next);
      if (next) {
        const label = byId('turn-label'), context = byId('turn-context');
        if (label.textContent !== next.label) label.textContent = next.label;
        if (context.textContent !== (next.context || '')) context.textContent = next.context || '';
      }
    }
    const progress = scrollY / Math.max(1, end);
    byId('progress').style.transform = 'scaleX(' + progress + ')';
  }
  function requestUpdate() {
    if (!tick) tick = requestAnimationFrame(update);
  }

  // Link targets are semantic addresses. Only a chosen jump adds a history entry.
  function address(p) {
    const params = new URLSearchParams();
    if (p.line) params.set('line', p.line);
    if (root.dataset.language !== 'auto') params.set('language', root.dataset.language);
    if (!appendix) forAct(p.act)?.writeParams(params);
    if (appendix === 'ax06') {
      if (archive.filter !== 'all') params.set('filter', archive.filter);
      if (archive.group !== 'all') params.set('group', archive.group);
    }
    if (appendix === 'ax04' && archive.stanza !== 'all') {
      params.set('stanza', archive.stanza);
      if (archive.view === 1) {
        params.set('show', 'line');
        params.set('row', archive.line);
      } else if (archive.view === 2) {
        params.set('show', 'compare');
        params.set('earlier', archive.earlier);
        params.set('draft', archive.later);
        if (!archive.changes) params.set('diff', 'off');
      }
    }
    return '#' + p.id + (params.size ? '?' + params : '');
  }
  function snapshot() {
    const p = knownPlace();
    return {
      p,
      language: root.dataset.language,
      readings: editions.map((r) => r.save()),
      archive: { ...archive },
      resume,
      appendix,
      opened: many('.annotated details[open],.appendix-page:not([hidden]) details[open]').map(
        (el) => el.id || el.closest('[id]')?.id + ':' + el.querySelector('summary').textContent,
      ),
    };
  }
  function historyWrite(push, state = snapshot(), target) {
    try {
      const url = target || (appendix && location.hash ? location.hash : address(state.p));
      history[push ? 'pushState' : 'replaceState'](state, '', url);
    } catch {
      /* Reading also works from file previews. */
    }
  }
  function measure() {
    if (appendix) return;
    try {
      camera?.rebuild();
    } catch (error) {
      camera?.destroy();
      console.error('Could not animate this layout. Using the complete article.', error);
    }
  }
  function locate(p, giveFocus = false) {
    const reader = forAct(p.act);
    const el = p.line ? (reader?.rows || readRows)[p.line - 1] : byId(p.id);
    if (!el) return;
    let target = camera?.position(p.id, p.progress, p.continuation);
    if (target == null) {
      const inVerse = el.closest('.annotated .continuous');
      const edge = inVerse ? forElement(el).inset() : mast.offsetHeight;
      let offset = p.offset ?? (el === byId('opening') ? edge : edge + 14);
      if (el.matches('.take') && p.progress != null) offset = mast.offsetHeight;
      target = scrollY + top(el) - offset;
    }
    // A no-op scroll can still interrupt native momentum on touch screens.
    if (Math.abs(target - scrollY) >= 0.5) scrollTo(0, Math.max(0, target));
    camera?.update();
    if (giveFocus) focus(el);
    lastID = null;
  }

  // A page of verse overlaps by the last fully visible line, including its
  // second language. If a note fills the screen, keep a few lines of context.
  function nextPage(rows, edge, destination) {
    const limit = bottom() - 6;
    const visible = rows.filter((el) => {
      const rect = el.getBoundingClientRect();
      return rect.top >= edge - 4 && rect.bottom <= limit;
    });
    const last = visible.at(-1);
    const context = last ? 'Lines ' + visible[0].dataset.line + '–' + last.dataset.line + ' of 28' : '';
    const end = rows.at(-1).closest('.stanza').getBoundingClientRect().bottom;
    if (end <= limit) return { ...destination, context };
    const overlap = last ? top(last) - edge - 10 : 0;
    const height = Math.max(1, limit - edge - 42);
    const distance = overlap > 32 ? overlap : Math.min(height, end - edge - 30);
    return { y: scrollY + distance, label: 'Continue', context };
  }

  function nextStop() {
    const end = root.scrollHeight - innerHeight;
    if (scrollY >= end - 1 || endLinks.getBoundingClientRect().bottom <= bottom()) return null;
    const { act, id } = place;
    const edge = mast.offsetHeight + 14;
    const to = (el, label) => ({ y: scrollY + top(el) - edge, label });
    if (id === 'opening' || id === 'introduction') {
      // Page through the cover and essay in normal flow. Leave two lines
      // visible on short screens and stop at the start of the poem.
      const height = bottom() - edge;
      const remaining = introduction.getBoundingClientRect().bottom - bottom();
      if (remaining <= 0) return to(readRows[0], 'Begin poem');
      const start = top(introduction) - edge;
      if (start > height / 2 && artwork.getBoundingClientRect().bottom <= bottom() + 4)
        return to(introduction, 'Introduction');
      // Keep Lezhnev's quotation with the paragraph that introduces it.
      const reviewStart = top(review) - edge;
      if (reviewStart > height / 3 && reviewStart <= height && remaining <= reviewStart)
        return { ...to(review, 'Continue'), context: 'Introduction' };
      return { y: scrollY + Math.max(1, height - 60), label: 'Continue', context: 'Introduction' };
    }
    if (act === 1) {
      const first = camera?.position(takes[0].id);
      return nextPage(readRows, mast.offsetHeight + modes.offsetHeight, {
        y: first ?? scrollY + top(takes[0]) - edge, label: 'Close reading',
      });
    }
    if (act < 4) {
      const i = takes.indexOf(byId(id));
      const context = 'Note ' + (i + 1) + ' of ' + takes.length;
      if (camera?.active) {
        const next = camera.next();
        if (!next || next.id === 'combined') return to(combined.section, 'Full comparison');
        return {
          y: camera.position(next.id, 1, next.continuation),
          range: next.range,
          label: next.id === id ? 'Continue' : 'Next note',
          context,
        };
      }
      const following = takes[i + 1];
      const target = following || combined.section;
      const distance = top(target) - edge;
      if (distance > bottom() - edge)
        return { y: scrollY + Math.max(1, bottom() - edge - modes.offsetHeight - 40), label: 'Continue', context };
      return { ...to(target, following ? 'Next note' : 'Full comparison'), context };
    }
    if (act === 4) return nextPage(combined.rows, combined.inset(), to(english.section, 'English poem'));
    const footer = to(byId('v26-2'), 'Drafts & sources');
    if (act === 5) return nextPage(english.rows, english.inset(), footer);
    return { y: end, label: 'Continue' };
  }

  function cancelAdvance() {
    if (!movement) return;
    movement.kill();
    movement = null;
    delete dock.dataset.moving;
    requestUpdate();
  }

  function advance() {
    if (movement || appendix) return;
    update();
    const next = nextStop();
    if (!next) return;
    const y = Math.min(root.scrollHeight - innerHeight, next.y);
    const distance = y - scrollY;
    if (distance <= 0) return;
    analytics?.advance();
    historyWrite(false);
    function finish() {
      movement = null;
      delete dock.dataset.moving;
      scrollTo(0, y);
      camera?.update();
      update();
      historyWrite(true);
      if (dock.hasAttribute('data-end')) focus(byId('v26-2'));
      else if (place.id === 'introduction') status('About the poem');
      else if (place.name) status(place.name + '. ' + byId(place.id).querySelector('.caption').innerText);
      else status(edition.acts[place.act - 1] + (place.line ? ', stanza ' + step(place.line) : ''));
    }
    if (still.matches || byId('reduce').checked || byId('linear').checked || !window.gsap) {
      finish();
      return;
    }
    // Animate only explicit turns. Manual input always owns the native scroller.
    const position = { y: next.range?.start ?? scrollY };
    dock.dataset.moving = 'true';
    movement = gsap.to(position, {
      y: next.range?.end ?? y,
      duration: next.range ? 0.5 : Math.max(0.38, Math.min(0.55, 0.25 + 0.34 * distance / innerHeight)),
      ease: next.range ? 'none' : 'sine.inOut',
      onUpdate: () => scrollTo(0, position.y),
      onComplete: finish,
    });
  }
  function applySize(p) {
    const before = p || place || knownPlace();
    if (!appendix) {
      measure();
      editions.forEach((r) => r.drawReading());
      locate(before);
    }
    update();
  }
  function openIndex() {
    fromMenu = document.activeElement;
    const a = menu.querySelector('[data-resume]');
    show(a, !!resume);
    if (resume) a.textContent = 'Resume at ' + (resume.p.name || edition.acts[resume.p.act - 1]);
    byId('copy-result').textContent = '';
    menu.showModal();
    menu.scrollTop = 0;
    focus(byId('menu-title'));
  }
  function settings() {
    for (const key of ['paper', 'size', 'lang']) {
      const selected = key === 'lang' ? root.dataset.language : root.dataset[key];
      many('[data-' + key + ']').forEach((btn) => pressed(btn, btn.dataset[key] === selected));
    }
    root.classList.toggle('show-pron', byId('say').checked);
  }
  function readPreference(key, fallback) {
    try {
      return localStorage.getItem('yesenin-' + key) || fallback;
    } catch {
      return fallback;
    }
  }
  function setPreference(key, value) {
    try {
      localStorage.setItem('yesenin-' + key, value);
    } catch {
      /* Private mode */
    }
  }
  function configure(key, value) {
    const p = knownPlace();
    if (key === 'lang') root.dataset.language = value;
    else {
      if (key === 'size' || key === 'paper') root.dataset[key] = value;
      setPreference(key, value);
    }
    settings();
    applySize(p);
    historyWrite(false);
  }

  function selectedSpans(el) {
    // Merge contiguous pieces separated by a stress or feature boundary.
    const parts = [];
    for (const span of many('[data-thread]', el)) {
      const prev = parts.at(-1);
      if (prev && prev.key === span.dataset.thread && prev.nodes.at(-1).nextSibling === span)
        prev.nodes.push(span);
      else parts.push({ key: span.dataset.thread, nodes: [span] });
    }
    return parts;
  }
  // Two instances use the same markup and annotations. Each owns its settings,
  // active occurrence and line anchor, even when scrolled out of view.
  function reader(id, act, prefix) {
    const section = byId(id);
    const translation = section.querySelector('.continuous');
    const rows = many('.trip', translation);
    const row = (n) => rows[n - 1];
    const bar = section.querySelector('.marks');
    const panel = bar.querySelector('.mark-options');
    const more = bar.querySelector('[data-action=options]');
    const selector = bar.querySelector('.language-pair');
    const inset = () => mast.offsetHeight + bar.offsetHeight;
    const comparison = act === 4;
    const defaults = {
      beat: comparison, sound: comparison, meaning: comparison, russian: comparison,
      gloss: false, lower: 'poetic', arcs: true, thread: 'all', open: false, notes: false,
    };
    let lens = { ...defaults }, chosen, occurrences = [];

    function drawReading() {
      for (const stanza of many('.stanza', translation)) {
        const pairs = Object.keys(edition.pairs).filter(
          (k) => step(edition.pairs[k].lines[0]) === +stanza.dataset.n,
        );
        window.PoemCamera?.drawArcs(stanza, edition.pairs, lens.sound && lens.arcs ? pairs : []);
      }
    }
    function collect() {
      const counts = {};
      const hits = [];
      for (const el of rows) {
        const n = +el.dataset.line;
        const ru = selectedSpans(el.querySelector('.ru'));
        const en = selectedSpans(el.querySelector('.en'));
        const gl = selectedSpans(el.querySelector('.gl'));
        const items = ru.map((part, i) => {
          const key = part.key;
          const j = n === 12 ? 1 - i : en.findIndex((other) => other.key === key);
          const index = counts[key] || 0;
          counts[key] = index + 1;
          const text =
            n === 12 && !lens.russian
              ? i
                ? 'The shirt off his back is an English idiom for giving up almost everything. In Russian he pawns his pants.'
                : 'A single shot is the price he receives. “Shirt” and “shot” begin with the same sound.'
              : edition.observations[key][index];
          return {
            key,
            id: key + '-' + index,
            n,
            text,
            english: en[j],
            nodes: [...part.nodes, ...(gl[i]?.nodes || []), ...(en[j]?.nodes || [])],
          };
        });
        if (!lens.russian && n === 12) items.reverse();
        hits.push(
          ...items.filter(
            (x) => (lens.russian || x.english) && (lens.thread === 'all' || lens.thread === x.key),
          ),
        );
      }
      return hits;
    }
    function clearOccurrence() {
      chosen = null;
      many('.hit', translation).forEach((el) => el.classList.remove('hit'));
      many('.occurrence', translation).forEach((el) => el.remove());
    }
    function selectOccurrence(hit, jump) {
      clearOccurrence();
      if (!hit) return;
      chosen = hit;
      hit.nodes.forEach((el) => el.classList.add('hit'));
      const info = document.createElement('div');
      info.className = 'occurrence';
      const label =
        keys[hit.key] +
        ' · Occurrence ' +
        (occurrences.indexOf(hit) + 1) +
        ' of ' +
        occurrences.length +
        ' · Line ' +
        hit.n;
      info.innerHTML = '<small></small><p></p><a></a>';
      info.firstChild.textContent = label;
      const comment = info.querySelector('p');
      for (const part of hit.text.split(/([А-Яа-яЁё]+(?: [А-Яа-яЁё]+)*)/)) {
        if (!/[А-Яа-яЁё]/.test(part)) comment.append(part);
        else {
          const ru = document.createElement('span');
          ru.lang = 'ru';
          ru.textContent = part;
          comment.append(ru);
        }
      }
      const a = info.querySelector('a');
      a.href = '#features-' + step(hit.n);
      a.textContent = 'See the evidence';
      row(hit.n).closest('.stanza').querySelector('details').before(info);
      if (jump) {
        locate({ id: prefix + step(hit.n), line: hit.n, act }, true);
        status(label + '. ' + hit.text);
      }
      drawReading();
    }

    function anchorLine() {
      const y = inset();
      const el = rows.find((item) => top(item) >= y - 4 && top(item) < bottom()) ||
        rows.findLast((item) => top(item) < y) || rows[0];
      const line = +el.dataset.line;
      return { id: prefix + step(line), act, line, offset: top(el) };
    }

    function paint(selected = chosen?.id) {
      show(panel, lens.open);
      more.setAttribute('aria-expanded', String(lens.open));
      for (const key of [...Object.keys(labels), 'russian', 'notes'])
        translation.classList.toggle('show-' + key, lens[key]);
      for (const el of many('[data-help]', bar)) show(el, lens[el.dataset.help]);
      for (const el of many('[data-thread-key]', bar)) pressed(el, lens.thread === el.dataset.threadKey);
      for (const el of many('[data-lens]', bar)) pressed(el, lens[el.dataset.lens]);
      for (const el of many('[data-action]', bar)) {
        const key = el.dataset.action;
        if (key in lens) pressed(el, lens[key]);
      }
      selector.value = lens.russian ? lens.lower : 'english';
      translation.classList.toggle('lower-literal', lens.lower === 'literal');
      translation.classList.toggle('no-gloss', !lens.gloss);
      translation.dataset.threadChoice = lens.thread;
      bar.querySelector('output').textContent = '';
      clearOccurrence();
      occurrences = collect();
      if (selected && lens.meaning) selectOccurrence(occurrences.find((x) => x.id === selected), false);
      drawReading();
    }

    function writeParams(params) {
      if (Object.keys(labels).some((key) => lens[key] !== defaults[key]))
        params.set('layers', Object.keys(labels).filter((key) => lens[key]).join('.'));
      if (lens.russian !== defaults.russian) params.set('parallel', lens.russian ? '1' : '0');
      if (lens.gloss) params.set('gloss', 'on');
      if (lens.lower === 'literal') params.set('lower', 'literal');
      if (!lens.arcs) params.set('arcs', 'off');
      if (lens.thread !== 'all') params.set('thread', lens.thread);
      if (chosen) params.set('hit', chosen.id);
      if (lens.open) params.set('panel', 'open');
      if (lens.notes) params.set('notes', '1');
    }

    function readParams(params, mode, thread) {
      if (mode || ['layers', 'parallel', 'lower', 'gloss', 'arcs', 'thread', 'hit', 'panel', 'notes', 'note']
        .some((key) => params.has(key))) {
        lens = { ...defaults };
        if (mode === 'sound') Object.assign(lens, { beat: true, sound: true, russian: true });
        if (thread) Object.assign(lens, { meaning: true, russian: true, thread });
        if (params.has('layers')) {
          const layers = params.get('layers').split('.');
          lens.beat = layers.includes('beat');
          lens.sound = layers.includes('sound') || layers.includes('rhyme');
          lens.meaning = layers.includes('thread') || layers.includes('meaning');
        }
        if (params.has('parallel')) lens.russian = params.get('parallel') !== '0';
        if (names.includes(params.get('thread'))) lens.thread = params.get('thread');
        lens.arcs = params.get('arcs') !== 'off';
        lens.gloss = params.get('gloss') === 'on';
        lens.lower = params.get('lower') === 'literal' ? 'literal' : 'poetic';
        lens.notes = params.has('notes') || params.has('note');
        lens.open = params.get('panel') === 'open';
        paint(params.get('hit'));
      }
    }

    function adjust(btn) {
      const { action, lens: key, threadKey } = btn.dataset;
      const p = anchorLine();
      const report = (event, option, line = p.line) =>
        analytics?.action(event, option, step(line), comparison ? 'comparison' : 'english');
      const gap = p.offset - inset();
      if (action === 'syllables') {
        const line = chosen?.n || p.line;
        const side = lens.russian && mobile.matches && lens.lower === 'literal' ? '.ru' : '.en';
        const beats = many(side + ' strong', row(line)).map((x) => x.textContent);
        bar.querySelector('output').textContent = 'Line ' + line + ' · ' + beats.join(' · ');
        report('note_open', 'line_beats', line);
        return;
      }
      if (action === 'previous' || action === 'next') {
        const count = occurrences.length;
        if (!count) return;
        historyWrite(false);
        let index = occurrences.indexOf(chosen);
        const direction = action === 'previous' ? -1 : 1;
        if (index === -1) index = direction === 1 ? -1 : 0;
        selectOccurrence(occurrences[(index + direction + count) % count], true);
        report('meaning_explore', chosen.key, chosen.n);
        historyWrite(true);
        return;
      }
      if (action === 'pairs') {
        lens.notes = true;
        lens.open = false;
        paint();
        const note = row(p.line).closest('.stanza').querySelector('details');
        const pairs = note.querySelector('details');
        note.open = true;
        pairs.open = true;
        report('note_open', 'sound_pairs');
        scrollTo(0, scrollY + top(note) - inset() - 14);
        focus(pairs.querySelector('summary'));
        historyWrite(false);
        return;
      }
      if (btn === selector) {
        lens.russian = selector.value !== 'english';
        if (lens.russian) lens.lower = selector.value;
        report('language_change', selector.value);
      } else if (action === 'clear') {
        Object.assign(lens, { beat: false, sound: false, meaning: false, thread: 'all', open: false });
        report('annotation_change', 'clear');
      } else if (action === 'options') lens.open = !lens.open;
      else if (threadKey) lens.thread = threadKey;
      else if (key) lens[key] = !lens[key];
      else if (action in lens) {
        lens[action] = !lens[action];
        if (action === 'gloss' && lens.gloss) lens.russian = true;
        if (action === 'russian' && !lens.russian) lens.gloss = false;
      }
      paint();
      if (threadKey && lens.meaning) {
        const hit = occurrences.find((x) => x.n >= p.line) || occurrences[0];
        selectOccurrence(hit, true);
        if (hit) report('meaning_explore', threadKey, hit.n);
      } else {
        if (key || ['russian', 'gloss', 'notes', 'arcs'].includes(action)) {
          const option = key ? labels[key].toLowerCase() : action;
          const event = ['russian', 'gloss'].includes(action) ? 'language_change' : 'annotation_change';
          report(event, option + (lens[key || action] ? '_on' : '_off'));
        }
        // Hold the same line under the toolbar, even when a language wraps.
        p.offset = Math.max(inset() + 4, Math.min(inset() + gap, bottom() - row(p.line).offsetHeight));
        locate(p);
      }
      if (btn.hidden || btn.closest('[hidden]')) focus(more);
      requestUpdate();
      historyWrite(false);
    }

    function select(part) {
      if (!lens.meaning) return;
      const hit = occurrences.find((x) => x.nodes.includes(part));
      if (hit) {
        selectOccurrence(hit, false);
        analytics?.action('meaning_explore', hit.key, step(hit.n), comparison ? 'comparison' : 'english');
        historyWrite(false);
      }
    }

    translation.addEventListener('toggle', drawReading, true);
    return {
      act, section, rows, bar, inset, anchorLine, drawReading, adjust, select, writeParams, readParams,
      save: () => ({ ...lens, selected: chosen?.id }),
      restore(state) {
        const { selected = null, ...marks } = state || defaults;
        lens = { ...defaults, ...marks };
        paint(selected);
      },
      close() {
        if (lens.open) {
          adjust(more);
          focus(more);
        }
      },
    };
  }

  // The full archive is already in the document. Only comparisons are assembled on demand.
  function options(id, count, all = false) {
    const el = byId(id);
    el.replaceChildren();
    if (all) el.add(new Option('All stanzas', 'all'));
    for (let i = 1; i <= count; i++) el.add(new Option(String(i), String(i)));
  }
  function draftText(text, terms = [], earlier = false) {
    const line = document.createElement('div');
    line.className = 'draft-line';
    if (!terms.length) line.textContent = text;
    else {
      const expression = new RegExp(
        '(' +
          terms
            .map((term) => term.replace(/[.*+?^%{}()|[\]\\]/g, '\\$&').replaceAll('$', '\\$'))
            .join('|') +
          ')',
        'g',
      );
      text.split(expression).forEach((part, i) => {
        if (i % 2 === 0) line.append(part);
        else {
          const mark = document.createElement(earlier ? 'del' : 'ins');
          mark.textContent = part;
          line.append(mark);
        }
      });
    }
    return line;
  }
  function comparison(s, group) {
    const into = group.querySelector('.compare-view');
    into.replaceChildren();
    const drafts = many('.draft', group);
    if (archive.view === 1) {
      s.attempts.forEach((a, i) => {
        const line = a.text.trimEnd().split('\n')[archive.line - 1];
        const previous = s.attempts[i - 1]?.text.trimEnd().split('\n')[archive.line - 1];
        const title = drafts[i].querySelector('.ref').cloneNode(true);
        if (line === previous) title.append(' · Unchanged');
        into.append(title, draftText(line), drafts[i].querySelector('p').cloneNode(true));
      });
    } else {
      const [i, j] = [archive.earlier, archive.later].sort((a, b) => a - b);
      if (i === j) {
        into.textContent = 'Choose a different second draft.';
        return;
      }
      const [a, b] = [s.attempts[i - 1], s.attempts[j - 1]];
      const [before, after] = [a, b].map((v) => v.text.trimEnd().split('\n'));
      // Use editorial comparisons only. No automatic diff on a wholesale rewrite.
      const change = archive.changes && j === i + 1 ? b.compare : null;
      for (let k = 0; k < 4; k++) {
        const box = document.createElement('div');
        box.className = 'compare-lines';
        for (const [side, lines, index] of [
          [0, before, i],
          [1, after, j],
        ]) {
          const col = document.createElement('div');
          col.append((side ? 'Later' : 'Earlier') + ' · Draft ' + index);
          col.append(draftText(lines[k], change?.[side], !side));
          box.append(col);
        }
        into.append(box);
      }
      if (s.n === 5 && i === 4 && j === 5) {
        const note = document.createElement('p');
        note.textContent = edition.example;
        into.append(note);
      }
      for (const n of [i, j])
        into.append(
          drafts[n - 1].querySelector('.ref').cloneNode(true),
          drafts[n - 1].querySelector('p').cloneNode(true),
        );
    }
    const back = document.createElement('button');
    back.dataset.whole = '';
    back.textContent = 'Back to all drafts';
    into.append(back);
  }
  function showDrafts() {
    const mode = archive.view;
    if (mode && archive.stanza === 'all') archive.stanza = '1';
    byId('draft-stanza').value = archive.stanza;
    byId('draft-mode').selectedIndex = mode;
    show(byId('line-number').parentElement, mode === 1);
    byId('line-number').value = archive.line;
    for (const id of ['earlier', 'later', 'diff']) show(byId(id).parentElement, mode === 2);
    byId('diff').checked = archive.changes;
    for (const group of many('#ax04 .group')) {
      show(group, archive.stanza === 'all' || archive.stanza === group.dataset.n);
      show(group.querySelector('.witnesses'), !mode);
      show(group.querySelector('.compare-view'), !!mode);
      if (group.hidden || !mode) continue;
      const stanza = edition.stanzas[+group.dataset.n - 1];
      const max = stanza.attempts.length;
      for (const id of ['earlier', 'later']) {
        options(id, max);
        archive[id] = Math.min(max, Math.max(1, archive[id]));
        byId(id).value = archive[id];
      }
      comparison(stanza, group);
    }
  }
  function lastTwo() {
    archive.later =
      edition.stanzas[+(archive.stanza === 'all' ? 1 : archive.stanza) - 1].attempts.length;
    archive.earlier = archive.later - 1;
  }
  function filter() {
    let count = 0;
    byId('feature-stanza').value = archive.group;
    for (const btn of many('[data-filter]')) pressed(btn, btn.dataset.filter === archive.filter);
    for (const g of many('#ax06 .group')) {
      let found = 0;
      for (const d of many('.feature', g)) {
        const visible =
          (archive.group === 'all' || g.dataset.n === archive.group) &&
          (archive.filter === 'all' || d.dataset.state === archive.filter);
        show(d, visible);
        if (visible) found++;
      }
      count += found;
      show(g, found > 0);
    }
    byId('total').textContent = count
      ? 'Showing ' + count + ' of ' + many('.feature').length
      : 'No examples in this stanza.';
  }
  function prepareArchive(id, el, params, restoring) {
    const target = el.closest('.appendix-page');
    appendix = target.id;
    camera?.destroy();
    show(book, false);
    show(byId('appendices'), true);
    for (const page of many('.appendix-page')) show(page, page === target);
    const group = el.closest('.group');
    if (appendix === 'ax04') {
      if (!restoring) {
        archive.stanza =
          group?.dataset.n || (/^[1-7]$/.test(params.get('stanza')) ? params.get('stanza') : 'all');
        archive.view = 0;
        lastTwo();
        if (params.get('show') === 'compare') {
          archive.view = 2;
          archive.later = Math.max(2, +params.get('draft') || archive.later);
          archive.earlier = +params.get('earlier') || archive.later - 1;
          archive.changes = params.get('diff') !== 'off';
        } else if (params.get('show') === 'line') {
          archive.view = 1;
          archive.line = Math.max(1, Math.min(+params.get('row') || 1, 4));
        }
      }
      showDrafts();
    }
    if (appendix === 'ax06') {
      if (!restoring) {
        const state = params.get('filter');
        archive.filter = ['carried', 'moved', 'changed', 'lost'].includes(state) ? state : 'all';
        archive.group = /^[1-7]$/.test(params.get('group')) ? params.get('group') : 'all';
        if (group) {
          archive.filter = 'all';
          archive.group = 'all';
        }
      }
      filter();
    }
    if (el.matches('details')) el.open = true;
    return target === el ? target.querySelector('h2') : el;
  }

  function parseAddress(raw) {
    const [path, search] = raw.replace(/^#/, '').split('?');
    const params = new URLSearchParams(search);
    const [name, part] = path.split('/');
    let id = name || 'opening';
    if (name === 'guide') id = part || 'v03-1';
    if (name === 'ax04-3' || name === 'ax04-4')
      params.set('show', name === 'ax04-3' ? 'line' : 'compare');
    if (name === 'ax05-2' && params.has('choice')) id = params.get('choice');
    if (/^record-(lost|moved|changed|carried)$/.test(name)) params.set('filter', name.slice(7));
    if (byId(part)?.classList.contains('feature')) id = part;
    else if (params.has('feature') && byId(params.get('feature'))?.classList.contains('feature'))
      id = params.get('feature');
    else if (params.get('filter') === 'added') id = 'ax07';
    else if (part && name !== 'guide') {
      const n = Math.max(1, Math.min(28, Math.trunc(+part) || 1)),
        s = step(n);
      if (['original', 'english', 'sound', 'meaning', 'together'].includes(name)) {
        params.set('line', n);
        if (name === 'sound' || name === 'meaning' || name === 'together') {
          id =
            name === 'sound'
              ? 'sound-' + s
              : name === 'meaning'
              ? 'meaning-' + (params.get('thread') || 'pity') + '-' + s
              : 'compare-' + s;
        } else id = name + '-s' + s;
      } else if (name === 'drafts') {
        const draft = params.get('draft');
        if (params.get('show') === 'choices')
          id = params.has('choice') ? 'w' + s + '-' + params.get('choice') : 'wordbook-' + s;
        else
          id =
            draft && !params.has('show') && !params.has('all')
              ? 'd' + s + '-' + draft
              : 'attempts-' + s;
      } else if (name === 'record') id = byId(part)?.classList.contains('feature') ? part : 'ax06';
    }
    if (/^compare[2-6]$/.test(id)) {
      params.set('show', 'compare');
      params.set('draft', id.at(-1));
      id = 'attempts-2';
    }
    if (/^v27-[1-5]$/.test(id)) {
      params.set('layers', ['', 'beat', 'sound', 'meaning', 'beat.sound.meaning', ''][+id.at(-1)]);
      params.set('panel', 'open');
      id = 'english-s1';
    }
    if (/^v28-[1-3]$/.test(id)) {
      if (id === 'v28-2') params.set('lower', 'literal');
      if (id === 'v28-3') params.set('note', '1');
      id = 'compare-1';
    }
    id = aliases[id] || id;
    return { id, params };
  }
  function route(raw, saved, evidence, giveFocus = true) {
    cancelAdvance();
    busy = true;
    const { params, id: requested } = parseAddress(raw);
    let id = aliases[saved?.p.id] || saved?.p.id || requested;
    if (id === 'contents') {
      busy = false;
      openIndex();
      return;
    }
    if (!saved && params.has('from')) {
      const from = byId(aliases[params.get('from')] || params.get('from'));
      if (from?.matches('.take'))
        resume = {
          ...snapshot(),
          appendix: '',
          resume: null,
          p: { id: from.id, act: +from.dataset.act, name: from.dataset.name },
        };
    }
    if (!byId(id)) {
      id = /^d\d/.test(id) ? 'ax04' : /^w\d/.test(id) ? 'ax05' : /^s\d/.test(id) ? 'ax06' : 'opening';
      status('That passage could not be found. Open contents.');
    }
    const cameFromArchive = !!appendix;
    if (saved) {
      root.dataset.language = saved.language;
      resume = saved.resume;
      Object.assign(archive, saved.archive);
      for (const el of many('.annotated details,.appendix-page details')) {
        el.open = saved.opened.includes(
          el.id || el.closest('[id]')?.id + ':' + el.querySelector('summary').textContent,
        );
      }
    }
    let target = byId(id);
    if (target.closest('.appendix-page')) {
      if (saved && byId(requested)?.closest('.appendix-page')?.id === id) target = byId(requested);
      target = prepareArchive(id, target, params, saved);
      if (saved) scrollTo(0, saved.p.y);
      else scrollTo(0, scrollY + top(target) - mast.offsetHeight - 30);
      focus(target.matches('details') ? target.querySelector('summary') : target);
    } else {
      appendix = '';
      show(byId('appendices'), false);
      show(book, true);
      const shortcut = id.match(/^(plain|sound|meaning-(\w+))-(\d)$/);
      if (shortcut) id = (shortcut[1] === 'plain' ? 'original' : 'english') + '-s' + shortcut[3];
      const reader = forElement(byId(id));
      if (!saved) {
        if (id === 'original' || id.startsWith('original-')) root.dataset.language = 'auto';
        if (['literal', 'poetic', 'auto'].includes(params.get('language')))
          root.dataset.language = params.get('language');
      }
      settings();
      if (saved) editions.forEach((r, i) => r.restore(saved.readings?.[i]));
      else {
        reader?.readParams(params, shortcut?.[1], shortcut?.[2]);
        editions.forEach((r) => r.drawReading());
      }
      if (
        cameFromArchive ||
        saved ||
        !camera?.active ||
        params.has('language') ||
        id.startsWith('original')
      )
        measure();
      if (params.has('note') && reader) reader.section.querySelector('details').open = true;
      if (evidence && reader) {
        for (const el of many('[data-f~="' + CSS.escape(evidence) + '"]', reader.section))
          el.classList.add('hit');
      }
      let line = +params.get('line');
      if (!Number.isInteger(line) || line < 1 || line > 28) line = null;
      const p = saved?.p || { id, line, act: reader?.act || 1 };
      locate(p, giveFocus);
    }
    busy = false;
    lastID = null;
    update();
  }
  function jump(raw, options = {}) {
    const before = snapshot();
    historyWrite(false, before);
    if ((options.save || byId(parseAddress(raw).id)?.closest('.appendix-page')) && !appendix) {
      resume = { ...before, resume: null };
    }
    if (options.resume && resume) {
      const old = resume;
      resume = null;
      route(address(old.p), old);
      historyWrite(true, snapshot(), address(old.p));
      return;
    }
    route(raw, null, options.evidence);
    historyWrite(true, snapshot(), raw);
  }

  function click(e) {
    const el = e.target.closest('a,button');
    if (!el) {
      const part = e.target.closest('.trip [data-thread]');
      if (part && !String(getSelection())) forElement(part)?.select(part);
      return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const d = el.dataset;
    if (el.matches('a[href^="#"]')) {
      e.preventDefault();
      if (el.hash === '#contents') {
        openIndex();
        analytics?.action('contents_open');
        return;
      }
      const inMenu = menu.open;
      if (inMenu) menu.close();
      if ('fold' in d) {
        el.closest('details').open = false;
        focus(el.closest('details').querySelector('summary'));
        return;
      }
      let hash = el.hash;
      if (d.evidence) hash += '?line=' + d.at;
      jump(hash, {
        save: ('short' in d || inMenu) && !('resume' in d),
        resume: 'resume' in d,
        evidence: d.evidence,
      });
      const method = 'resume' in d ? 'resume' : inMenu ? 'contents' : 'short' in d ? 'shortcut' : 'link';
      analytics?.jump(method, place.id, place.act);
    } else if (el.matches('.expand-drafts')) {
      const before = knownPlace();
      const expand = el.getAttribute('aria-expanded') !== 'true';
      el.setAttribute('aria-expanded', String(expand));
      el.textContent = expand ? 'Show excerpts' : 'Show complete drafts';
      if (camera?.active) applySize(before);
    } else if ('close' in d) {
      menu.close();
      fromMenu?.focus({ preventScroll: true });
    } else if (el === nextButton) {
      advance();
    } else if (el.id === 'skip-camera') {
      byId('linear').checked = true;
      configure('linear', true);
      jump('#original');
    } else if (el.id === 'copy') {
      const value = location.href.split('#')[0] + (appendix ? location.hash : address(knownPlace()));
      const output = byId('copy-result');
      output.textContent = value;
      navigator.clipboard
        ?.writeText(value)
        .then(() => {
          output.textContent = 'Link copied';
          analytics?.copied();
        })
        .catch(() => {});
    } else if ('lang' in d || 'paper' in d || 'size' in d) {
      const key = 'lang' in d ? 'lang' : 'size' in d ? 'size' : 'paper';
      if (key === 'lang' && d[key] !== root.dataset.language) analytics?.action('language_change', d[key]);
      configure(key, d[key]);
    } else if (el.id === 'reset') {
      for (const [kind, value] of Object.entries({ size: 'regular', paper: 'paper' })) {
        root.dataset[kind] = value;
        setPreference(kind, value);
      }
      for (const id of ['reduce', 'linear', 'say']) {
        byId(id).checked = false;
        setPreference(id, false);
      }
      configure('lang', 'auto');
    } else if (el.closest('.marks') && el.matches('button')) {
      forElement(el).adjust(el);
    } else if (d.filter || 'clear' in d) {
      if ('clear' in d) archive.group = 'all';
      archive.filter = d.filter || 'all';
      filter();
      analytics?.action('evidence_filter', archive.filter, archive.group);
      historyWrite(false, snapshot(), address({ id: 'ax06' }));
    } else if ('whole' in d) {
      archive.view = 0;
      showDrafts();
      analytics?.action('draft_explore', 'whole', archive.stanza);
      focus(byId('draft-mode'));
    }
  }
  function change(e) {
    const { id, value, checked, selectedIndex } = e.target;
    if (e.target.matches('.language-pair')) return forElement(e.target).adjust(e.target);
    if (['reduce', 'linear', 'say'].includes(id)) return configure(id, checked);
    if (id === 'feature-stanza') {
      archive.group = value;
      filter();
      analytics?.action('evidence_filter', archive.filter, archive.group);
      historyWrite(false, snapshot(), address({ id: 'ax06' }));
      return;
    }
    if (id === 'draft-stanza') {
      archive.stanza = value;
      if (value === 'all') archive.view = 0;
      lastTwo();
    } else if (id === 'draft-mode') {
      archive.view = selectedIndex;
      if (archive.view === 2) lastTwo();
    } else if (id === 'earlier' || id === 'later') archive[id] = +value;
    else if (id === 'diff') archive.changes = checked;
    else if (id === 'line-number') archive.line = +value;
    else return;
    showDrafts();
    const option = id === 'diff' ? (checked ? 'diff_on' : 'diff_off') :
      ['whole', 'line', 'compare'][archive.view];
    if (archive.view !== 2 || archive.earlier !== archive.later)
      analytics?.action('draft_explore', option, archive.stanza);
    historyWrite(false, snapshot(), address({ id: 'ax04' }));
  }
  function start() {
    options('line-number', 4);
    for (const id of ['draft-stanza', 'feature-stanza']) options(id, 7, true);
    for (const id of ['paper', 'size'])
      root.dataset[id] = readPreference(id, id === 'paper' ? 'paper' : 'regular');
    for (const id of ['say', 'linear', 'reduce'])
      byId(id).checked = readPreference(id, 'false') === 'true';
    menu.append(byId('contents'));
    root.classList.add('js');
    settings();
    editions.forEach((r) => r.restore());
    history.scrollRestoration = 'manual';
    // ScrollTrigger otherwise restores its initial 'auto' mode on refresh,
    // letting the browser override the passage restored by popstate.
    window.ScrollTrigger?.clearScrollMemory('manual');
    document.addEventListener('click', click);
    document.addEventListener('change', change);
    // Expanding a note can add another screen of text to a pinned passage.
    byId('guided').addEventListener('toggle', (event) => {
      if (!event.target.matches('details') || !camera?.active || appendix) return;
      cancelAdvance();
      applySize(knownPlace());
    }, true);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.open) (forElement(e.target) || forAct(place?.act))?.close();
      if (e.target !== nextButton || !['Enter', ' '].includes(e.key)) cancelAdvance();
    });
    for (const event of ['wheel', 'touchstart', 'touchmove', 'pointerdown']) {
      window.addEventListener(event, (e) => {
        if (event === 'wheel' || event === 'touchmove' || !e.composedPath().includes(nextButton)) cancelAdvance();
      }, { passive: true });
    }
    window.addEventListener('scroll', requestUpdate, { passive: true });
    // Refreshing after a long reading should not lose the last stop.
    window.addEventListener('pagehide', () => {
      if (!busy) historyWrite(false);
    });
    let previousHash;
    window.addEventListener('popstate', (e) => {
      if (!e.state?.p) return;
      previousHash = location.hash;
      route(location.hash, e.state);
    });
    window.addEventListener('hashchange', () => {
      if (previousHash !== location.hash) route(location.hash, null);
      previousHash = null;
    });
    let timer, width = innerWidth, height = innerHeight;
    const resize = (event) => {
      // Mobile browser bars change the viewport during a swipe. Keep the
      // camera stable unless we cross the short-screen layout boundary.
      if (event.type === 'resize' && matchMedia('(pointer: coarse)').matches &&
          width === innerWidth && Math.abs(innerHeight - height) < height * 0.25 &&
          (height < 440) === (innerHeight < 440)) {
        requestUpdate();
        return;
      }
      cancelAdvance();
      clearTimeout(timer);
      timer = setTimeout(() => {
        width = innerWidth;
        height = innerHeight;
        // Use the position reached during the debounce, including any jump.
        applySize(knownPlace());
      }, 110);
    };
    window.addEventListener('resize', resize);
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', resize);
    const raw = location.hash;
    route(
      raw === '#contents' ? '#opening' : raw || '#opening',
      history.state?.p ? history.state : null,
      null,
      !!raw,
    );
    if (raw === '#contents') openIndex();
    historyWrite(false, snapshot(), raw || location.pathname + location.search);
    const initial = knownPlace();
    const landing = scrollY;
    document.fonts.ready.then(() => {
      if (location.hash !== raw) return;
      if (appendix) {
        const target = byId(parseAddress(raw).id);
        if (target && target.id !== appendix && scrollY === landing)
          scrollTo(0, scrollY + top(target) - mast.offsetHeight - 30);
      } else applySize(scrollY === landing ? initial : knownPlace());
    });
  }

  try {
    start();
  } catch (error) {
    camera?.destroy();
    root.classList.remove('js');
    book.after(byId('contents'));
    show(book, true);
    show(byId('appendices'), true);
    many('.appendix-page,.group,.feature').forEach((el) => show(el, true));
    console.error('Using the static reading.', error);
  }
})();
