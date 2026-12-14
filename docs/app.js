// All text is in the static page. Enhance it only when a modal reader is available.
(function () {
  'use strict';
  if (typeof document.getElementById('surface').showModal !== 'function') return;

  const el = (id) => document.getElementById(id),
    all = (q, r = document) => Array.from(r.querySelectorAll(q)),
    book = el('stream'),
    box = el('surface'),
    zone = el('reader'),
    library = el('library'),
    x = el('explore'),
    read = el('poem'),
    rec = el('record'),
    sections = all('.unit,.reading,.estanza,.cover,.cap,.finish,.colophon', book),
    ch = all('.chapter', book),
    stz = el('stz'),
    thread = el('thread'),
    modes = all('[data-lens]', el('lenscontrols')),
    targets = all('.inspect', x),
    mainTitle = el('where'),
    back = el('returnJump');
  const settings = el('contents').querySelector('.preferences');
  function pressed(buttons, active) {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === active));
  }

  function preferences() {
    for (const [key, fallback] of [
      ['size', 'regular'],
      ['paper', 'paper'],
    ]) {
      const buttons = all('[data-' + key + ']', settings);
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
    settings.hidden = false;
  }

  preferences();

  const legacy = Object.fromEntries(all('[data-alias]').map((a) => [a.id, a.dataset.alias]));
  function route() {
    const [key, feat] = location.hash.slice(1).split('/');
    return { id: legacy[key] || key || 'opening', feat };
  }
  const draftCount = all('.draftseq .unit').length;

  let languageBar = read.querySelector('.tabbar'),
    desiredRead = 0;
  languageBar.id = 'languageBar';
  function placeBar(on) {
    if (on) box.insertBefore(languageBar, zone);
    else if (languageBar.parentElement !== read) read.prepend(languageBar);
  }
  function matchRead() {
    const items = all('.estanza', lang === 'en' ? el('unmarked') : el('rus'));
    if (zone.scrollTop < 28) return 0;
    const aim = zone.getBoundingClientRect().top + 32;
    if (desiredRead && items[desiredRead - 1]) {
      const r = items[desiredRead - 1].getBoundingClientRect();
      if (r.bottom >= aim && r.top < zone.getBoundingClientRect().bottom - 30) return desiredRead;
    }
    let idx = items.findIndex((t) => t.getBoundingClientRect().bottom > aim);
    return idx === -1 ? items.length : idx + 1;
  }
  function alignRead(n) {
    desiredRead = n;
    zone.scrollTop = n ? topOf(el((lang === 'en' ? 'read-' : 'rus-') + n), zone) : 0;
  }
  let state = { id: 'opening' },
    trail = [],
    s = 1,
    currentScene,
    previousScene,
    busy = false,
    activeLens = 'plain',
    lang = 'en',
    sourceLink = null;
  function historyStep(m, replace) {
    try {
      const suffix = m.feat && m.id.startsWith('compare-') ? '/' + m.feat : '';
      history[replace ? 'replaceState' : 'pushState'](m, '', '#' + m.id + suffix);
    } catch {
      // The reader still works when a browser limits history updates.
    }
  }
  function topOf(node, container) {
    return Math.max(
      0,
      Math.round(
        node.getBoundingClientRect().top -
          container.getBoundingClientRect().top +
          container.scrollTop -
          13,
      ),
    );
  }
  function focusEl(node) {
    if (!node) return;
    if (!node.matches('a,button,summary,input,select,[tabindex]')) node.tabIndex = -1;
    node.focus({ preventScroll: true });
  }
  function remember() {
    state.pos = book.scrollTop;
    state.panelPos = zone.scrollTop;

    historyStep(state, true);
  }
  // Scrolling sets the chapter, progress and contextual Explore destination.
  function guide() {
    let h = book.getBoundingClientRect().top + Math.min(book.clientHeight * 0.32, 210);
    currentScene = sections[0];
    for (let q of sections)
      if (
        q.getBoundingClientRect().top <=
        (q.classList.contains('estanza') ? book.getBoundingClientRect().top + 75 : h)
      )
        currentScene = q;
    let chap = currentScene.closest('[data-chapter]'),
      n = Number(chap?.dataset.chapter || 1);
    s = Number(currentScene.dataset.stanza || chap?.querySelector('.unit')?.dataset.stanza || 1);
    let stage =
      chap?.id === 'english' ? 'English translation' : ch[n - 1].querySelector('h2').textContent;
    let dx = currentScene.id.match(/^draft-(\d+)$/);
    el('masterIndex').textContent = n + ' of ' + ch.length;
    mainTitle.textContent = stage;
    let pct = Math.min(
      100,
      Math.round((book.scrollTop / Math.max(1, book.scrollHeight - book.clientHeight)) * 100),
    );
    el('overall').textContent = dx ? 'Draft ' + dx[1] + ' / ' + draftCount : pct + '%';
    el('meter').style.width = pct + '%';
    const key = currentScene.id,
      hot = key === 'village' || key === 'warning' ? 's6-dialect' : key === 'host' ? 's7-host' : '';
    let variant =
      key === 'reversal'
        ? 'meaning-pity-2'
        : key === 'gesture'
        ? 'meaning-soul-6'
        : key === 'joy'
        ? 'meaning-joy-5'
        : key === 'heat'
        ? 'meaning-heat-4'
        : /rhyme|beats|road|crowd|boy|rhythm/.test(key)
        ? 'sound-' + s
        : hot
        ? 'compare-' + s
        : dx
        ? 'attempt-2-' + dx[1]
        : 'plain-' + s;
    if (previousScene !== currentScene) {
      all('#contents a').forEach((link) => {
        const id = chap?.id || ch[0].id;
        if (link.hash === '#' + id) link.setAttribute('aria-current', 'step');
        else link.removeAttribute('aria-current');
      });
      el('openX').setAttribute('href', '#' + variant);
      el('openX').dataset.focus = hot;
      previousScene = currentScene;
    }
  }
  function readMode(k) {
    lang = k;
    el('unmarked').hidden = k !== 'en';
    el('rus').hidden = k === 'en';
    el('glossCheck').parentElement.hidden = k === 'en';
    all('[data-read]', languageBar).forEach((b) =>
      b.setAttribute('aria-pressed', String(k === b.dataset.read)),
    );
    all('.gl', el('rus')).forEach((l) => (l.hidden = !el('glossCheck').checked));
  }
  // Reading lenses reuse the three aligned texts and one selection per feature.
  function mark(id, lens, th, feat) {
    let passage = el('plain-' + id),
      pick = passage.querySelector('select'),
      note = passage.querySelector('.focusnote');
    activeLens = lens;
    stz.value = id;
    x.dataset.lens = lens;
    if (th) thread.value = th;
    el('meaning-tools').hidden = lens !== 'meaning';
    modes.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.lens === lens)));
    targets.forEach((t) => (t.hidden = t !== passage));
    all('[data-thread]', passage).forEach((p) => {
      p.hidden = lens !== 'meaning' || p.dataset.thread !== thread.value;
    });
    if (feat && all('option', pick).some((o) => o.value === feat)) pick.value = feat;
    let target = lens === 'sound' ? passage.dataset.default : pick.value;
    all('.hit', x).forEach((t) => t.classList.remove('hit'));
    note.replaceChildren();
    if (lens === 'meaning') all('.th-' + thread.value, passage).forEach((t) => t.classList.add('hit'));
    if (lens === 'compare' && target === 's1-three-beats')
      all('.beat', passage).forEach((t) => t.classList.add('hit'));
    if (lens === 'sound' || lens === 'compare')
      all('[data-f~="' + target + '"]', passage).forEach((t) => t.classList.add('hit'));
    const msg = el('lensnote');
    msg.textContent =
      lens === 'plain'
        ? 'Russian, literal English and finished verse.'
        : lens === 'sound'
        ? 'Stress and rhyme · Pronunciation guide pending review.'
        : lens === 'meaning'
        ? thread.selectedOptions[0].dataset.note +
          (passage.querySelector('.hit')
            ? ''
            : ' No marked word in this stanza. Follow a nearby occurrence.')
        : 'Tap a phrase or use the list. The underlines connect the wording. The judgment below concerns its effect.';
    if (lens === 'compare' || lens === 'sound') {
      let data = el(target),
        label = document.createElement('p'),
        link = document.createElement('a');
      label.className = 'ref';
      label.textContent = data.querySelector('summary b').textContent + ' · ' + data.dataset.state;
      note.append(label);
      note.append(data.querySelector('.sourcepair').cloneNode(true));
      all(':scope > p', data).forEach((p) => note.append(p.cloneNode(true)));
      link.href = '#' + target;
      link.textContent = 'Open the record ↗';
      link.className = 'links';
      note.append(link);
    }
    if (lens === 'meaning') {
      let count = targets.filter((t) => t.querySelector('.th-' + thread.value)).length;
      el('prevhit').disabled = el('nexthit').disabled = count < 2 && !!passage.querySelector('.hit');
    }
  }
  function record(id) {
    let filter = id.startsWith('record-') ? id.slice(7) : 'all';
    all('.recordgroup', rec).forEach((g) => {
      let count = 0;
      all('.feature', g).forEach((f) => {
        f.hidden = filter !== 'all' && filter !== f.dataset.state;
        if (!f.hidden) count++;
      });
      g.hidden = !count;
    });
    el('record-added').hidden = filter !== 'all' && filter !== 'added';
    all('a', el('filters')).forEach((a) =>
      a.setAttribute('aria-current', String(a.hash === (filter === 'all' ? '#record' : '#' + id))),
    );
    el('filter-note').textContent =
      filter === 'added'
        ? 'These English additions are counted separately.'
        : 'A phrase can correspond to the Russian even when the effect is lost.';
  }
  function conceal() {
    placeBar(false);
    if (zone.firstElementChild) library.append(zone.firstElementChild);
    if (box.open) box.close();
  }
  // Move a single, pre-rendered section into the reader. Leave the essay at its exact scroll position.
  function render(m, restore = false) {
    let id = m.id,
      node = el(id) || el('opening'),
      panel = node.closest('.drawer');
    state = m;
    if (panel) {
      if (!box.open) {
        guide();
        box.showModal();
      }
      placeBar(panel === read);
      if (zone.firstElementChild !== panel) {
        if (zone.firstElementChild) library.append(zone.firstElementChild);
        zone.append(panel);
      }
      el('paneTitle').textContent = panel.dataset.title;
      el('navback').hidden = trail.length < 1;
      if (panel === read) {
        desiredRead = +(id.split('-')[1] || 0);
        readMode(
          id === 'rus' || id.startsWith('rus-') ? 'ru' : id.startsWith('read-') ? 'en' : m.lang || lang,
        );
      }
      if (panel === rec) record(id);
      let spot = node === panel || id.startsWith('record-') ? null : node;
      if (panel === x) {
        let tag = id.split('-');
        mark(
          +tag.at(-1) || s,
          tag[0] === 'explore' ? 'plain' : tag[0],
          tag.length === 3 ? tag[1] : null,
          m.feat,
        );
        spot = null;
        el('openX').setAttribute('href', '#' + id);
        el('openX').dataset.focus = m.feat || '';
      }
      if (node.matches('details')) node.open = true;
      zone.scrollTop = restore && m.panelPos != null ? m.panelPos : spot ? topOf(spot, zone) : 0;
      focusEl(spot?.querySelector('summary') || spot || el('closePane'));
    } else {
      conceal();
      if (node.matches('details')) node.open = true;
      book.scrollTop = restore && m.pos != null ? m.pos : topOf(node, book);
      guide();
      if (!restore && id !== 'opening') focusEl(node.querySelector('h2,h3') || node);
      if (restore && sourceLink?.isConnected && book.contains(sourceLink)) focusEl(sourceLink);
    }
  }
  function go(id, feat, sub = false) {
    id = legacy[id] || id;
    if (!el(id)) return;
    let was = box.open;
    if (!was || !sub) {
      remember();
      if (was) trail.push({ ...state });
    }
    let m = { id, feat, pos: book.scrollTop, lang };
    if (!el(id).closest('.drawer')) {
      delete m.pos;
      trail = [];
    }
    historyStep(m, sub);
    render(m);
  }
  function close(returnOne) {
    let m = returnOne ? trail.pop() : null;
    if (!m) {
      m = {
        id: currentScene?.id || currentScene?.closest('.chapter')?.id || 'opening',
        pos: book.scrollTop,
      };
      trail = [];
    }
    historyStep(m, true);
    render(m, true);
  }
  el('closePane').onclick = () => close(false);
  el('navback').onclick = () => close(true);
  box.addEventListener('cancel', (e) => {
    e.preventDefault();
    close(false);
  });
  book.addEventListener(
    'scroll',
    () => {
      if (!busy) {
        busy = true;
        requestAnimationFrame(() => {
          guide();
          busy = false;
        });
      }
    },
    { passive: true },
  );
  // Keep the same passage in view across a phone rotation or a column change.
  let previousWidth = book.clientWidth;
  window.addEventListener('resize', () => {
    if (previousWidth !== book.clientWidth && currentScene) {
      book.scrollTop = topOf(currentScene, book);
      previousWidth = book.clientWidth;
    }
    guide();
  });
  window.addEventListener('popstate', (e) => {
    trail = [];
    let m = e.state?.id ? e.state : route();
    render(m, true);
  });
  document.addEventListener('click', (e) => {
    let a = e.target.closest('a[href^="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || !el(a.hash.slice(1))) return;
    e.preventDefault();
    let id = a.hash.slice(1);
    if (!box.open) sourceLink = a;
    if (a.dataset.return) {
      let offset = book.scrollTop,
        from = a.dataset.return;
      back.textContent = from === 'endings' ? 'Return to the endings ↓' : 'Return to the judgment ↓';
      back.hidden = false;
      back.onclick = () => {
        back.hidden = true;
        let m = { id: from, pos: offset };
        historyStep(m, false);
        render(m, true);
        focusEl(a);
      };
    } else if (!el(id).closest('.drawer')) back.hidden = true;
    if (id === 'poem' && currentScene?.classList.contains('estanza')) id = 'read-' + s;
    go(id, a.dataset.focus);
  });
  all('[data-read]', languageBar).forEach(
    (b) =>
      (b.onclick = () => {
        let n = matchRead();
        readMode(b.dataset.read);
        state.lang = lang;
        alignRead(n);
        state.id = n ? (lang === 'en' ? 'read-' : 'rus-') + n : lang === 'en' ? 'poem' : 'rus';
        remember();
      }),
  );
  el('glossCheck').onchange = () => {
    let n = matchRead();
    readMode(lang);
    alignRead(n);
    remember();
  };
  function change(lens = activeLens, n = +stz.value, feat = '') {
    let id = lens + '-' + (lens === 'meaning' ? thread.value + '-' : '') + n;
    let keep = document.activeElement;
    go(id, feat, true);
    if (keep?.isConnected && !keep.closest('[hidden]')) focusEl(keep);
  }
  modes.forEach((b) => (b.onclick = () => change(b.dataset.lens)));
  stz.onchange = () => change();
  thread.onchange = () => change('meaning');
  function follow(direction) {
    let n = +stz.value - 1;
    for (let k = 1; k <= targets.length; k++) {
      let j = (n + targets.length + direction * k) % targets.length;
      if (targets[j].querySelector('.th-' + thread.value)) {
        change('meaning', j + 1);
        break;
      }
    }
  }
  el('prevhit').onclick = () => follow(-1);
  el('nexthit').onclick = () => follow(1);
  x.addEventListener('click', (e) => {
    if (activeLens !== 'compare' || window.getSelection()?.toString()) return;
    let phrase = e.target.closest('[data-f]');
    if (!phrase) return;
    let ids = phrase.dataset.f.split(' '),
      n = stz.value,
      active = el('plain-' + n).querySelector('select').value;
    let id = ids[(ids.indexOf(active) + 1) % ids.length];
    let top = zone.scrollTop;
    mark(+n, 'compare', null, id);
    state.feat = id;
    historyStep(state, true);
    zone.scrollTop = top;
  });
  targets.forEach((t) => {
    let select = t.querySelector('select');
    select.onchange = () => change('compare', +t.dataset.n, select.value);
  });
  window.addEventListener('hashchange', () => {
    const next = route();
    if (next.id !== state.id && el(next.id)) {
      trail = [];
      render(next);
    }
  });
  document.body.classList.add('livebook');
  guide();
  const direct = route();
  if (location.hash && el(direct.id)) {
    render(direct);
    if (document.fonts)
      document.fonts.ready.then(() => {
        if (state === direct) render(direct);
      });
  } else if (document.fonts) document.fonts.ready.then(guide);
})();
