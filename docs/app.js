/* A reading place is a line or a camera cue. Keep it across reflow and excursions. */
(function () {
  'use strict';
  const byId = (id) => document.getElementById(id);
  const many = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));
  const root = document.documentElement;
  const edition = JSON.parse(byId('edition-data').textContent);
  const aliases = Object.fromEntries(many('[data-alias]').map((a) => [a.id, a.dataset.alias]));
  const menu = byId('menu'),
    mast = byId('mast'),
    book = byId('book');
  const translation = byId('translation');
  const mobile = matchMedia('(max-width:759.98px)');
  const acts = ['original', 'v03-1', 'v12-1', 'v15-1', 'v22-1', 'english', 'v26-1'];
  const labels = { beat: 'Beats', sound: 'Rhyme and echo', meaning: 'Meaning' };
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
  const inset = () => mast.offsetHeight + (byId('lensbar').hidden ? 0 : byId('lensbar').offsetHeight);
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
  const row = (line, section = translation) => section.querySelector('[data-line="' + line + '"]');
  const blank = () => ({
    beat: false,
    sound: false,
    meaning: false,
    arcs: true,
    russian: false,
    gloss: true,
    lower: 'poetic',
    thread: 'all',
    open: false,
    exploring: false,
  });
  let lens = blank(),
    appendix = '',
    resume = null,
    fromMenu,
    busy = false,
    tick = 0;
  let chosen,
    occurrences = [],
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
  const readRows = many('#original .pair'),
    englishRows = many('#translation .trip');
  const takes = many('.take');
  const nextButton = byId('next-view');
  const endLinks = byId('v26-2').querySelector('nav');
  const originalStops = many('#original .stanza');
  const englishStops = many('#english, #translation .stanza, #v26-1, #v26-2');

  function knownPlace() {
    if (appendix) return { id: appendix, y: scrollY };
    const shot = camera?.here();
    if (shot) return shot;
    const y = mast.offsetHeight + 34;
    if (
      (!lens.exploring && top(byId('v26-1')) < innerHeight * 0.61) ||
      top(byId('v26-2')) < innerHeight * 0.42
    ) {
      const id = top(byId('v26-2')) < innerHeight * 0.76 ? 'v26-2' : 'v26-1';
      return { id, act: 7, offset: top(byId(id)) };
    }
    if (top(byId('english')) <= y) {
      if (top(englishRows[0]) > inset() + 36)
        return { id: 'english', act: 6, offset: top(byId('english')) };
      return anchorLine();
    }
    if (top(byId('guided')) <= y) {
      const el = camera?.active ? takes.at(-1) : takes.findLast((el) => top(el) <= y + 65) || takes[0];
      return { id: el.id, name: el.dataset.name, act: +el.dataset.act, offset: top(el) };
    }
    if (top(byId('original')) > y) return { id: 'opening', act: 1, offset: top(byId('opening')) };
    const el = readRows.findLast((el) => top(el) <= y);
    if (!el) return { id: 'original', act: 1, offset: top(byId('original')) };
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
    if (act < 6 && lens.exploring) {
      lens = blank();
      paintLenses();
    }
    if (lastID !== id) {
      lastID = id;
      byId('step-label').textContent = appendix ? 'Appendix' : act + ' of 7';
      byId('step-name').textContent = appendix
        ? byId(appendix).querySelector('h2').textContent
        : edition.acts[act - 1];
      many('#chapters a').forEach((el, i) => {
        if (act === i + 1) el.setAttribute('aria-current', 'step');
        else el.removeAttribute('aria-current');
      });
      many('[data-short]').forEach((a) =>
        a.classList.toggle('active', a.hash === '#english' ? act === 6 : act === 1 && id !== 'opening'),
      );
      show(
        mast.querySelector('.mobile-modes'),
        !appendix &&
          mobile.matches &&
          (act === 4 ||
            (act === 5 && id !== 'v22-1') ||
            ((act === 1 || act === 2 || act === 3) && root.dataset.language !== 'auto')),
      );
      const mode = root.dataset.language;
      const current = byId(id);
      const count = +(current?.dataset.built || 0);
      const pending = current?.querySelector('.verse-row:not(.built)');
      byId('step-label').title = place.name || '';
      if (mobile.matches && mode === 'poetic' && act < 6 && count < 28)
        byId('scene-ref').textContent = 'Reading ahead';
      if (mobile.matches && mode === 'auto' && act === 4 && count && pending)
        byId('scene-ref').textContent = 'Literal until the verse arrives';
    }
    const end = document.documentElement.scrollHeight - innerHeight;
    // The footer has blank space after its links. Stop once they are in view.
    show(nextButton, !appendix && !lens.exploring && scrollY < end - 1 &&
      endLinks.getBoundingClientRect().bottom > innerHeight);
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
    if (!appendix && lens.exploring && p.act >= 6) {
      params.set(
        'layers',
        Object.keys(labels)
          .filter((k) => lens[k])
          .join('.'),
      );
      if (lens.russian) params.set('parallel', '1');
      if (!lens.gloss) params.set('gloss', 'off');
      if (lens.lower === 'literal') params.set('lower', 'literal');
      if (!lens.arcs) params.set('arcs', 'off');
      if (lens.thread !== 'all') params.set('thread', lens.thread);
      if (chosen) params.set('hit', chosen.id);
      if (lens.open) params.set('panel', 'open');
    }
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
      lens: { ...lens },
      archive: { ...archive },
      selected: chosen?.id,
      resume,
      appendix,
      opened: many('#translation details[open],.appendix-page:not([hidden]) details[open]').map(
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
    const el = p.line ? row(p.line, p.act === 1 ? byId('original') : translation) : byId(p.id);
    if (!el) return;
    let target = camera?.position(p.id, p.progress, p.continuation);
    if (target == null) {
      let offset = p.offset ?? (el === byId('opening') ? mast.offsetHeight : inset() + 14);
      if (el.matches('.take') && p.progress != null) offset = mast.offsetHeight;
      target = scrollY + top(el) - offset;
    }
    scrollTo(0, Math.max(0, target));
    camera?.update();
    if (giveFocus) focus(el);
    lastID = null;
  }

  // Outside the camera the article itself supplies the stops. Leave an overlap
  // if a tall stanza or a linear reading excerpt needs more than one screen.
  function advanceArticle() {
    const edge = inset() + mast.querySelector('.mobile-modes').offsetHeight + 14;
    const stops = camera?.active ? [byId('guided')] : takes;
    const target = [...originalStops, ...stops, ...englishStops].find((el) =>
      top(el) > (el.id === 'guided' ? mast.offsetHeight : edge + 16));
    const remaining = root.scrollHeight - innerHeight - scrollY;
    const distance = target ? Math.min(remaining, top(target) - edge) : remaining;
    if (target !== originalStops[0] && distance > innerHeight - edge) {
      const pages = Math.ceil(distance / Math.max(1, innerHeight - edge - 36));
      scrollBy(0, distance / pages);
    } else if (!target) {
      scrollBy(0, remaining);
    } else if (target.id === 'guided') {
      locate({ id: takes[0].id });
    } else {
      locate({ id: target.id, offset: edge });
    }
  }

  function advance() {
    historyWrite(false);
    const shot = camera?.next();
    if (shot) locate(shot);
    else advanceArticle();
    update();
    historyWrite(true);
    // Keep focus on Next for repeated keyboard activation until the last stop.
    if (nextButton.hidden) focus(byId(place.id));
    else if (place.name) status(place.name + '. ' + byId(place.id).querySelector('.caption').innerText);
    else status(edition.acts[place.act - 1] + (place.line ? ', stanza ' + step(place.line) : ''));
  }
  function applySize(p) {
    const before = p || place || knownPlace();
    if (!appendix) {
      measure();
      drawReading();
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

  // The same English quatrains become the interactive edition at the reader's request.
  function drawReading() {
    for (const stanza of many('.stanza', translation)) {
      const pairs = Object.keys(edition.pairs).filter(
        (k) => step(edition.pairs[k].lines[0]) === +stanza.dataset.n,
      );
      window.PoemCamera?.drawArcs(stanza, edition.pairs, lens.sound && lens.arcs ? pairs : []);
    }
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
  function collect() {
    const counts = {};
    const hits = [];
    for (const el of englishRows) {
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
      locate({ id: 'english-s' + step(hit.n), line: hit.n, act: 6 }, true);
      status(label + '. ' + hit.text);
    }
    drawReading();
  }
  function paintLenses() {
    const active = lens.exploring;
    root.classList.toggle('exploring', active);
    const panel = byId('lens-options');
    show(byId('lensbar'), active);
    show(panel, lens.open);
    byId('toggle-lenses').setAttribute('aria-expanded', String(lens.open));
    const destination = active ? panel : byId('lens-home');
    if (byId('lenses').parentNode !== destination) destination.append(byId('lenses'));
    byId('summary').textContent =
      Object.keys(labels)
        .filter((k) => lens[k])
        .map((k) => labels[k])
        .join(' · ') || 'English';
    for (const key of [...Object.keys(labels), 'russian']) {
      translation.classList.toggle('show-' + key, !!lens[key]);
      show(document.querySelector('[data-help="' + key + '"]'), lens[key]);
    }
    translation.classList.toggle('lower-literal', lens.lower === 'literal');
    translation.classList.toggle('no-gloss', !lens.gloss);
    byId('syllables').textContent = '';
    translation.dataset.threadChoice = lens.thread;
    many('[data-thread-key]').forEach((el) => pressed(el, lens.thread === el.dataset.threadKey));
    many('[data-lens]').forEach((el) => pressed(el, lens[el.dataset.lens]));
    many('[data-lower]').forEach((el) => pressed(el, lens.lower === el.dataset.lower));
    for (const key of ['russian', 'arcs', 'gloss']) {
      const el = document.querySelector('[data-action="' + key + '"]');
      pressed(el, lens[key]);
      if (key === 'russian') el.textContent = lens.russian ? 'Hide Russian' : 'Show Russian';
    }
    if (!active) many('details', translation).forEach((el) => (el.open = false));
    clearOccurrence();
    occurrences = collect();
    drawReading();
  }
  function anchorLine() {
    const y = inset();
    const visible = englishRows.find((el) => top(el) >= y - 4 && top(el) < innerHeight);
    const el = visible || englishRows.findLast((item) => top(item) < y) || englishRows[0];
    return {
      id: 'english-s' + step(+el.dataset.line),
      act: 6,
      line: +el.dataset.line,
      offset: top(el),
    };
  }
  function adjustLenses(btn) {
    const { action, lens: key, threadKey, lower } = btn.dataset;
    const p = anchorLine();
    const gap = p.offset - inset();
    const before = chosen;
    if (action === 'syllables') {
      const line = chosen?.n || p.line;
      const text = many('.en strong', row(line))
        .map((x) => x.textContent)
        .join(' · ');
      byId('syllables').textContent = 'Line ' + line + ' · ' + text;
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
      historyWrite(true);
      return;
    }
    if (action === 'pairs') {
      const note = byId('note-' + step(p.line));
      const pairs = note.querySelector('details');
      const opening = !(note.open && pairs.open);
      pairs.open = opening;
      note.open = opening;
      if (opening) {
        const panel = byId('toggle-lenses');
        if (lens.open) {
          lens.open = false;
          show(byId('lens-options'), false);
          panel.setAttribute('aria-expanded', 'false');
        }
        scrollTo(0, scrollY + top(note) - inset() - 20);
        focus(pairs.querySelector('summary'));
      }
      return;
    }
    const first = !lens.exploring;
    if (action === 'exit') lens = blank();
    else if (action === 'clear') {
      Object.assign(lens, { beat: false, meaning: false, sound: false, thread: 'all' });
      for (const item of many('.stanza-note details:first-of-type', translation)) item.open = false;
    } else {
      lens.exploring = true;
      if (first) lens.open = true;
      if (key) lens[key] = !lens[key];
      if (threadKey) lens.thread = threadKey;
      if (lower) lens.lower = lower;
      if (['russian', 'gloss', 'arcs'].includes(action)) lens[action] = !lens[action];
      if (btn.id === 'toggle-lenses') lens.open = !lens.open;
    }
    paintLenses();
    const id = before?.id;
    if (id && lens.meaning)
      selectOccurrence(
        occurrences.find((x) => x.id === id),
        false,
      );
    if (threadKey && lens.meaning) {
      const hit = occurrences.find((x) => x.n >= p.line) || occurrences[0];
      selectOccurrence(hit, true);
    } else if (!first || lens.exploring) {
      const initialRow = row(p.line);
      p.offset = Math.max(
        inset() + 8,
        Math.min(inset() + gap, innerHeight - initialRow.offsetHeight - 16),
      );
      locate(p);
      if (first && lens.exploring) {
        if (p.line >= 25) locate({ id: 'english-s7', act: 6, line: 25, offset: inset() + 25 });
        focus(btn);
      }
    }
    status(lens.exploring ? byId('summary').textContent : 'Plain English');
    requestUpdate();
    historyWrite(false);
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
  function applyLink(params, mode) {
    if (params.has('language') && ['literal', 'poetic', 'auto'].includes(params.get('language')))
      root.dataset.language = params.get('language');
    if (params.has('layers')) {
      const layers = params.get('layers').split('.');
      lens.beat = layers.includes('beat');
      lens.sound = layers.includes('sound') || layers.includes('rhyme');
      lens.meaning = layers.includes('thread') || layers.includes('meaning');
    }
    if (params.has('parallel')) lens.russian = true;
    if (mode) lens.russian = true;
    if (names.includes(params.get('thread'))) lens.thread = params.get('thread');
    lens.arcs = params.get('arcs') !== 'off';
    lens.gloss = params.get('gloss') !== 'off';
    lens.lower = params.get('lower') === 'literal' ? 'literal' : 'poetic';
    if (params.has('layers') || lens.russian) lens.exploring = true;
    if (params.get('panel') === 'open') lens.open = true;
  }
  function route(raw, saved, evidence, giveFocus = true) {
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
          lens: blank(),
          p: { id: from.id, act: +from.dataset.act, name: from.dataset.name },
        };
    }
    if (!byId(id)) {
      id = /^d\d/.test(id) ? 'ax04' : /^w\d/.test(id) ? 'ax05' : /^s\d/.test(id) ? 'ax06' : 'opening';
      status('That passage could not be found. Open contents.');
    }
    const cameFromArchive = !!appendix;
    if (saved) {
      lens = { ...saved.lens };
      root.dataset.language = saved.language;
      resume = saved.resume;
      Object.assign(archive, saved.archive);
      for (const el of many('#translation details,.appendix-page details')) {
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
      const jump = id.match(/^(plain|sound|meaning-(\w+)|compare)-(\d)$/);
      if (!saved && (jump || params.has('layers') || id === 'v26-1' || target.matches('.take')))
        lens = blank();
      if (jump) {
        const [, key, thread, n] = jump;
        if (key === 'plain') lens = blank();
        if (key === 'compare' && !evidence)
          Object.assign(lens, { beat: true, meaning: true, sound: true });
        if (key === 'sound') Object.assign(lens, { beat: true, sound: true });
        if (thread) Object.assign(lens, { meaning: true, thread });
        id = (key === 'plain' ? 'original' : 'english') + '-s' + n;
      }
      if (!saved) {
        if (id === 'english' || id === 'opening') lens = blank();
        if (id === 'original' || id.startsWith('original-')) root.dataset.language = 'auto';
        applyLink(params, jump && jump[1] !== 'plain');
      }
      settings();
      paintLenses();
      if (
        cameFromArchive ||
        saved ||
        !camera?.active ||
        params.has('language') ||
        id.startsWith('original')
      )
        measure();
      const selected = saved?.selected || params.get('hit');
      if (selected)
        selectOccurrence(
          occurrences.find((x) => x.id === selected),
          false,
        );
      if (params.has('note')) byId('note-1').open = true;
      if (evidence) {
        for (const el of many('[data-f~="' + CSS.escape(evidence) + '"]', translation))
          el.classList.add('hit');
      }
      let line = +params.get('line');
      if (!Number.isInteger(line) || line < 1 || line > 28) line = null;
      const p = saved?.p || { id, line, act: id.startsWith('original') ? 1 : 6 };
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
      if (part && lens.meaning && !String(getSelection())) {
        const hit = occurrences.find((x) => x.nodes.includes(part));
        if (hit) {
          selectOccurrence(hit, false);
          historyWrite(false);
        }
      }
      return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const d = el.dataset;
    if (el.matches('a[href^="#"]')) {
      e.preventDefault();
      if (el.hash === '#contents') {
        openIndex();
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
        })
        .catch(() => {});
    } else if ('lang' in d || 'paper' in d || 'size' in d) {
      const key = 'lang' in d ? 'lang' : 'size' in d ? 'size' : 'paper';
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
    } else if (el.closest('#explorer') && el.matches('button')) {
      adjustLenses(el);
    } else if (d.filter || 'clear' in d) {
      if ('clear' in d) archive.group = 'all';
      archive.filter = d.filter || 'all';
      filter();
      historyWrite(false, snapshot(), address({ id: 'ax06' }));
    } else if ('whole' in d) {
      archive.view = 0;
      showDrafts();
      focus(byId('draft-mode'));
    }
  }
  function change(e) {
    const { id, value, checked, selectedIndex } = e.target;
    if (['reduce', 'linear', 'say'].includes(id)) return configure(id, checked);
    if (id === 'feature-stanza') {
      archive.group = value;
      filter();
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
    history.scrollRestoration = 'manual';
    // ScrollTrigger otherwise restores its initial 'auto' mode on refresh,
    // letting the browser override the passage restored by popstate.
    window.ScrollTrigger?.clearScrollMemory('manual');
    document.addEventListener('click', click);
    document.addEventListener('change', change);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.open && lens.open) {
        adjustLenses(byId('toggle-lenses'));
        byId('toggle-lenses').focus();
      }
    });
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
    let timer, resizePlace;
    const resize = () => {
      resizePlace ??= place;
      clearTimeout(timer);
      timer = setTimeout(() => {
        applySize(resizePlace);
        resizePlace = null;
      }, 110);
    };
    window.addEventListener('resize', resize);
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', resize);
    byId('translation').addEventListener('toggle', drawReading, true);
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
        if (target && target.id !== appendix && Math.abs(scrollY - landing) < 150)
          scrollTo(0, scrollY + top(target) - mast.offsetHeight - 30);
      } else applySize(Math.abs(scrollY - landing) < 150 ? initial : knownPlace());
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
