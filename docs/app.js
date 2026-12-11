(function () {
  'use strict';

  var P = window.POEM;
  if (!P) { return; }

  var STEPS = [
    { name: 'Original', note: 'The poem as Yesenin wrote it.' },
    { name: 'Word for word', note: 'A literal crib under each line, before any choices are made.' },
    { name: 'Sound', note: 'Accents mark the three beats in each line. Underlined words do something with sound. Tap one to see what.' },
    { name: 'Threads', note: 'Six strands of meaning run through the poem. Tap a strand to follow it, or an underlined word to see what it is doing.' },
    { name: 'Attempts', note: 'Every version that was tried, in order, with the reason each was kept or dropped.' },
    { name: 'English', note: 'The translation, line under line.' },
    { name: 'What survived', note: 'Both texts with the same accents and strands. Each thing the Russian does is marked carried, moved, changed or lost.' }
  ];
  var STATE_ORDER = ['carried', 'changed', 'moved', 'lost'];
  var VERDICT = { kept: 'Kept', rejected: 'Rejected', superseded: 'Superseded' };
  var ACUTE = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', y: 'ý', A: 'Á', E: 'É', I: 'Í', O: 'Ó', U: 'Ú', Y: 'Ý' };

  var features = {};
  var counts = {};
  P.stanzas.forEach(function (s) {
    s.features.forEach(function (f) {
      features[f.id] = { f: f, stanza: s.n };
      counts[f.state] = (counts[f.state] || 0) + 1;
    });
  });

  var view = { step: 1, feature: null, thread: null, filter: null, open: { 1: true } };

  var $note = document.getElementById('stepnote');
  var $poem = document.getElementById('poem');
  var $after = document.getElementById('after');
  var $stepper = document.getElementById('stepper');

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }

  function layers() {
    var s = view.step;
    return {
      gloss: s === 2,
      beats: s === 3 || s === 7,
      threads: s === 4 || s === 7,
      attempts: s === 5,
      english: s >= 6,
      anchors: s === 3 || s === 4 || s === 5 || s === 7,
      chips: s === 3 || s === 4 || s === 7,
      states: s === 7
    };
  }

  function featureVisible(f) {
    if (view.step === 3) { return f.kind === 'sound'; }
    if (view.step === 4) { return f.kind !== 'sound'; }
    if (view.step === 7) { return !view.filter || f.state === view.filter; }
    return view.step === 5;
  }

  function withAccent(t, a) {
    var ch = t.charAt(a);
    return t.slice(0, a) + (ACUTE[ch] || ch + '́') + t.slice(a + 1);
  }

  function runsHTML(runs, L) {
    return runs.map(function (r) {
      var t = r.t;
      if (L.beats && r.a !== undefined) { t = withAccent(t, r.a); }
      var cls = ['r'];
      if (r.b) { cls.push('b'); }
      if (r.th) { cls.push('th', 'th-' + r.th); }
      var ids = L.anchors && r.f ? r.f.filter(function (id) { return featureVisible(features[id].f); }) : [];
      var attrs = '';
      if (ids.length) {
        if (ids.indexOf(view.feature) !== -1) { cls.push('hit'); }
        attrs = ' data-f="' + ids.join(' ') + '" role="button" tabindex="0"';
      }
      return '<span class="' + cls.join(' ') + '"' + attrs + '>' + esc(t) + '</span>';
    }).join('');
  }

  function chipHTML(id, extra) {
    var f = features[id].f;
    var pressed = view.feature === id;
    var dot = view.step === 7 ? '<span class="dot st-' + f.state + '" aria-hidden="true"></span>' : '';
    return '<button type="button" class="chip' + (extra ? ' ' + extra : '') + '" data-feature="' + id + '" aria-pressed="' + pressed + '">' +
      dot + esc(f.name) + '</button>';
  }

  function usesHTML(s, id) {
    var out = [];
    s.attempts.forEach(function (a) {
      if ((a.serves || []).indexOf(id) !== -1) { out.push('Attempt ' + a.n + ' kept it.'); }
      if ((a.breaks || []).indexOf(id) !== -1) { out.push('Attempt ' + a.n + ' broke it.'); }
    });
    s.choices.forEach(function (c) {
      if ((c.serves || []).indexOf(id) !== -1) { out.push('Choosing “' + c.picked + '” served it.'); }
      if ((c.breaks || []).indexOf(id) !== -1) { out.push('Choosing “' + c.picked + '” cost it.'); }
    });
    if (!out.length) { return ''; }
    return '<ul class="uses">' + out.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
  }

  function cardHTML(s) {
    var entry = features[view.feature];
    if (!entry || entry.stanza !== s.n) { return ''; }
    var f = entry.f;
    var L = layers();
    var h = '<div class="card" id="card" tabindex="-1">';
    h += '<button type="button" class="close" data-close aria-label="Close">×</button>';
    h += '<h3>' + esc(f.name) + '</h3>';
    h += '<dl class="sides"><dt>Russian</dt><dd lang="ru">' + esc(f.ru) + '</dd>';
    if (L.states) { h += '<dt>English</dt><dd>' + esc(f.en) + '</dd>'; }
    h += '</dl>';
    if (L.states) {
      h += '<p class="state st-' + f.state + '"><span class="dot st-' + f.state + '" aria-hidden="true"></span><strong>' +
        cap(f.state) + '</strong> ' + esc(P.states[f.state]) + '</p>';
    }
    h += '<p class="what">' + esc(f.what) + '</p>';
    if (L.states && f.note) { h += '<p class="what">' + esc(f.note) + '</p>'; }
    if (view.step >= 5) { h += usesHTML(s, f.id); }
    h += '</div>';
    return h;
  }

  function marksHTML(label, ids) {
    if (!ids || !ids.length) { return ''; }
    return '<p class="marks"><span class="lbl">' + label + '</span>' + ids.map(function (id) { return chipHTML(id, 'small'); }).join('') + '</p>';
  }

  function attemptsHTML(s) {
    var open = view.open[s.n] ? ' open' : '';
    var h = '<details class="attempts" data-stanza="' + s.n + '"' + open + '>';
    h += '<summary>' + plural(s.attempts.length, 'attempt') + ' and ' + plural(s.choices.length, 'word choice') + '</summary>';
    h += '<ol class="trail">';
    s.attempts.forEach(function (a) {
      h += '<li class="att v-' + a.verdict + '">';
      h += '<p class="verdict">Attempt ' + a.n + '<span>' + VERDICT[a.verdict] + '</span></p>';
      h += '<p class="text">' + esc(a.text.trim()) + '</p>';
      h += '<p class="why">' + esc(a.why) + '</p>';
      h += marksHTML('Keeps', a.serves) + marksHTML('Breaks', a.breaks);
      h += '</li>';
    });
    h += '</ol>';
    if (s.choices.length) {
      h += '<h3>Word choices</h3><ul class="choices">';
      s.choices.forEach(function (c) {
        var rest = c.options.filter(function (o) { return o !== c.picked; });
        h += '<li><p class="pick"><span lang="ru">' + esc(c['for']) + '</span><strong>' + esc(c.picked) + '</strong></p>';
        if (rest.length) { h += '<p class="rest">Not ' + rest.map(esc).join(', ') + '</p>'; }
        h += '<p class="why">' + esc(c.why) + '</p></li>';
      });
      h += '</ul>';
    }
    h += '</details>';
    return h;
  }

  function panelHTML(s) {
    var L = layers();
    if (!L.anchors) { return ''; }
    var h = '<div class="panel"><p class="role">' + esc(s.role) + '</p>';
    if (L.chips) {
      var visible = s.features.filter(featureVisible);
      if (visible.length) {
        h += '<p class="chips">' + visible.map(function (f) { return chipHTML(f.id); }).join('') + '</p>';
      } else {
        h += '<p class="empty">Nothing ' + esc(view.filter || '') + ' in this stanza.</p>';
      }
    }
    if (L.attempts) { h += attemptsHTML(s); }
    h += cardHTML(s);
    h += '</div>';
    return h;
  }

  function stanzaHTML(s) {
    var L = layers();
    var h = '<section class="stanza" id="s' + s.n + '"><div class="lines' + (L.english ? ' with-en' : '') + '">';
    for (var i = 0; i < s.ru.length; i++) {
      h += '<div class="pair"><p class="ru" lang="ru">' + runsHTML(s.ru[i], L) + '</p>';
      if (L.gloss) { h += '<p class="gloss">' + esc(s.gloss[i]) + '</p>'; }
      if (L.english) { h += '<p class="en">' + runsHTML(s.en[i], L) + '</p>'; }
      h += '</div>';
    }
    h += '</div>' + panelHTML(s) + '</section>';
    return h;
  }

  function noteHTML() {
    var L = layers();
    var step = STEPS[view.step - 1];
    var h = '<h2>' + step.name + '</h2><p>' + step.note + '</p>';
    if (L.threads) {
      h += '<p class="controls" role="group" aria-label="Strands">' + P.threads.map(function (t) {
        return '<button type="button" class="chip thread th-' + t.id + '" data-thread="' + t.id + '" aria-pressed="' + (view.thread === t.id) + '">' + esc(t.name) + '</button>';
      }).join('') + '</p>';
      if (view.thread) {
        var th = P.threads.filter(function (t) { return t.id === view.thread; })[0];
        h += '<p class="threadnote">' + esc(th.note) + '</p>';
      }
    }
    if (L.states) {
      h += '<p class="controls" role="group" aria-label="Show only">' + STATE_ORDER.map(function (st) {
        return '<button type="button" class="chip" data-filter="' + st + '" aria-pressed="' + (view.filter === st) + '">' +
          '<span class="dot st-' + st + '" aria-hidden="true"></span>' + cap(st) + ' ' + (counts[st] || 0) + '</button>';
      }).join('') + '</p>';
      if (view.filter) { h += '<p class="threadnote">' + cap(view.filter) + ': ' + esc(P.states[view.filter]) + '.</p>'; }
    }
    return h;
  }

  function afterHTML() {
    var h = '';
    if (view.step === 5) {
      h += '<h2>Rules the attempts taught</h2><ol class="rules">' + P.principles.map(function (p) {
        return '<li><p>' + esc(p.rule) + '</p><p class="why">' + esc(p.learned_from) + '</p></li>';
      }).join('') + '</ol>';
    }
    if (view.step === 7) {
      var total = Object.keys(features).length;
      h += '<h2>What the English adds</h2>';
      h += '<p>Of ' + total + ' things the Russian does, ' + counts.carried + ' are carried, ' + counts.changed + ' changed, ' +
        counts.moved + ' moved and ' + counts.lost + ' lost. The English also does a few things the Russian does not.</p>';
      h += '<ul class="rules">' + P.additions.map(function (a) {
        return '<li><p>' + esc(a.what) + '</p>' + (a.note ? '<p class="why">' + esc(a.note) + '</p>' : '') + '</li>';
      }).join('') + '</ul>';
    }
    return h;
  }

  function stepperHTML() {
    var h = '<button type="button" class="nav" data-step-to="prev" aria-label="Previous layer"' + (view.step === 1 ? ' disabled' : '') + '>‹</button>';
    h += '<div class="mid"><p class="now">' + view.step + ' of ' + STEPS.length + '<strong>' + STEPS[view.step - 1].name + '</strong></p><ol class="pips">';
    STEPS.forEach(function (st, i) {
      var n = i + 1;
      h += '<li><button type="button" data-step-to="' + n + '" aria-label="' + n + '. ' + st.name + '"' +
        (n === view.step ? ' aria-current="step"' : '') + '>' + n + '</button></li>';
    });
    h += '</ol></div>';
    h += '<button type="button" class="nav" data-step-to="next" aria-label="Next layer"' + (view.step === STEPS.length ? ' disabled' : '') + '>›</button>';
    return h;
  }

  function render() {
    var L = layers();
    var b = document.body;
    b.setAttribute('data-step', view.step);
    b.classList.toggle('beats', L.beats);
    b.classList.toggle('threads', L.threads);
    if (L.threads && view.thread) { b.setAttribute('data-thread', view.thread); } else { b.removeAttribute('data-thread'); }
    $note.innerHTML = noteHTML();
    $poem.innerHTML = P.stanzas.map(stanzaHTML).join('');
    $after.innerHTML = afterHTML();
    $stepper.innerHTML = stepperHTML();
  }

  function setStep(n) {
    n = Math.max(1, Math.min(STEPS.length, n));
    if (n === view.step) { return; }
    view.step = n;
    var entry = features[view.feature];
    if (entry && !(layers().anchors && featureVisible(entry.f))) { view.feature = null; }
    render();
    // Sandboxed previews refuse history changes. The step has already rendered, so ignore that.
    try { history.replaceState(null, '', '#' + n); } catch (e) { /* no address bar to update */ }
  }

  function selectFeature(id) {
    view.feature = view.feature === id ? null : id;
    render();
    var card = document.getElementById('card');
    if (card && card.scrollIntoView) { card.scrollIntoView({ block: 'nearest' }); }
  }

  function activate(target) {
    var t = target.closest('[data-step-to]');
    if (t) {
      var to = t.getAttribute('data-step-to');
      setStep(to === 'prev' ? view.step - 1 : to === 'next' ? view.step + 1 : parseInt(to, 10));
      return true;
    }
    t = target.closest('[data-feature]');
    if (t) { selectFeature(t.getAttribute('data-feature')); return true; }
    t = target.closest('[data-thread]');
    if (t) {
      var th = t.getAttribute('data-thread');
      view.thread = view.thread === th ? null : th;
      render();
      return true;
    }
    t = target.closest('[data-filter]');
    if (t) {
      var st = t.getAttribute('data-filter');
      view.filter = view.filter === st ? null : st;
      view.feature = null;
      render();
      return true;
    }
    t = target.closest('[data-close]');
    if (t) { view.feature = null; render(); return true; }
    t = target.closest('[data-f]');
    if (t) {
      var ids = t.getAttribute('data-f').split(' ');
      var at = ids.indexOf(view.feature);
      var next = at === -1 ? ids[0] : ids[at + 1];
      if (next) { view.feature = null; selectFeature(next); } else { view.feature = null; render(); }
      return true;
    }
    return false;
  }

  document.addEventListener('click', function (e) { activate(e.target); });

  document.addEventListener('keydown', function (e) {
    var tag = e.target.tagName;
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('span[data-f]')) {
      e.preventDefault();
      activate(e.target);
      return;
    }
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) { return; }
    if (e.key === 'ArrowRight') { setStep(view.step + 1); }
    if (e.key === 'ArrowLeft') { setStep(view.step - 1); }
    if (e.key === 'Escape' && view.feature) { view.feature = null; render(); }
  });

  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (d.matches && d.matches('details.attempts')) { view.open[d.getAttribute('data-stanza')] = d.open; }
  }, true);

  window.addEventListener('hashchange', function () {
    var n = parseInt(location.hash.slice(1), 10);
    if (n) { setStep(n); }
  });

  var first = parseInt(location.hash.slice(1), 10);
  if (first >= 1 && first <= STEPS.length) { view.step = first; }
  render();
})();
