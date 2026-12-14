/* Reader events for the production Google tag. No stored reading history. */
(function () {
  'use strict';
  if (typeof window.gtag !== 'function' || window.forwardingBookmark) return;

  const menu = document.getElementById('menu');
  const slug = new URL(document.querySelector('link[rel=canonical]').href).pathname.split('/')[1];
  if (!slug) return;
  const acts = ['', 'original', 'close_reading', 'form', 'translation_process', 'comparison', 'english', 'closing'];
  const appendices = {
    ax01: 'appendix', ax02: 'assessment', ax03: 'six_drafts', ax04: 'drafts', ax05: 'word_choices',
    ax06: 'evidence', ax07: 'additions', ax08: 'method', ax09: 'sources', ax10: 'colophon',
  };
  const sectionFor = (id, act) =>
    appendices[id] || (id === 'opening' || id === 'introduction' ? id : acts[act]);
  let current = 'original';
  function send(event, params) {
    try {
      window.gtag('event', event, params);
    } catch {
      // A blocked tag must never interfere with reading or navigation.
    }
  }
  function action(event, option, stanza, section = current) {
    const params = { reading_section: section };
    if (option) params.reader_option = option;
    if (Number.isInteger(+stanza) && +stanza > 0) params.poem_stanza = 's' + stanza;
    send(event, params);
  }

  // Record successful navigation on arrival. A tag queued on the departing
  // page can be lost. Never delay the link or record reloads and old bookmarks.
  if (document.referrer && !location.hash && performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
    const from = new URL(document.referrer);
    if (from.origin === location.origin) {
      const neighbor = [...document.querySelectorAll('.neighbors a')].find(a => a.pathname === from.pathname);
      const source = /^\/(poems\/)?(index\.html)?$/.test(from.pathname) ? 'cycle' :
        neighbor?.rel === 'prev' ? 'next' : neighbor?.rel === 'next' ? 'prev' : null;
      if (source) send('select_content', { content_type: 'poem', content_id: slug, reader_option: source });
    }
  }

  // History restoration can open notes without a user choosing them.
  document.addEventListener('click', (event) => {
    const details = event.target.closest('summary')?.parentElement;
    if (!details || details.open) return;
    const group = details.closest('.stanza, .group');
    let kind;
    if (details.matches('.choice')) kind = 'word_choice';
    else if (details.matches('.feature')) kind = 'feature_' + details.dataset.state;
    else if (details.matches('.stanza-note')) kind = 'stanza';
    else if (details.closest('.stanza-note'))
      kind = details.querySelector('.evidence-links') ? 'evidence' : 'sound_pairs';
    else if (details.closest('.study-draft')) kind = 'draft_original';
    if (!kind) return;
    const section = details.closest('#combined') ? 'comparison' : details.closest('#english') ? 'english' : current;
    requestAnimationFrame(() => {
      if (details.open) action('note_open', kind, group?.dataset.n, section);
    });
  });

  // Exposure means 1.5 continuous seconds in a visible tab. A jump to the last
  // line counts as reaching the end, never as having seen the intervening lines.
  const dwell = 1500;
  const visible = new Map();
  const timers = new Map();
  const seen = new Set();
  const counts = new Map();
  const advanced = new Set();
  let suspended = false;
  const paused = () => suspended || document.hidden || menu?.open;
  function start(el, record) {
    if (paused() || seen.has(el) || timers.has(el)) return;
    timers.set(el, setTimeout(() => {
      timers.delete(el);
      if (paused()) return;
      seen.add(el);
      visible.delete(el);
      record();
    }, dwell));
  }
  function enter(el, record) {
    if (seen.has(el)) return;
    visible.set(el, record);
    start(el, record);
  }
  function leave(el) {
    visible.delete(el);
    clearTimeout(timers.get(el));
    timers.delete(el);
  }
  function pauseOrResume() {
    if (paused()) {
      for (const timer of timers.values()) clearTimeout(timer);
      timers.clear();
    } else visible.forEach((record, el) => start(el, record));
  }
  document.addEventListener('visibilitychange', pauseOrResume);
  window.addEventListener('pagehide', () => { suspended = true; pauseOrResume(); });
  window.addEventListener('pageshow', () => { suspended = false; pauseOrResume(); });
  if (menu) new MutationObserver(pauseOrResume).observe(menu, { attributes: true, attributeFilter: ['open'] });

  function countUnit(section, total, lastLine = false) {
    const count = (counts.get(section) || 0) + 1;
    counts.set(section, count);
    if (count === 1) action(section + '_view', null, null, section);
    if (lastLine) action(section + '_end', null, null, section);
    const quarters = Math.floor(4 * count / total);
    if (quarters > Math.floor(4 * (count - 1) / total)) {
      send('reading_progress', { reading_section: section, reading_milestone: quarters * 25 + '_percent' });
    }
  }

  // The camera stacks its notes on top of each other. The reader knows which
  // one is active, including in the reduced-motion and linear layouts.
  let active;
  function position(id, act) {
    current = sectionFor(id, act);
    const section = current;
    const guided = act >= 2 && act <= 4;
    const el = guided || appendices[id] ? document.getElementById(id) : null;
    if (active === el) return;
    if (active) leave(active);
    active = el;
    if (!el) return;
    if (guided) enter(el, () => countUnit(section, document.querySelectorAll('.take[data-act="' + act + '"]').length));
    else enter(el, () => action('appendix_view', null, null, section));
  }
  window.readingAnalytics = {
    position, action,
    advance() {
      if (advanced.has(current)) return;
      advanced.add(current);
      action('next_used');
    },
    jump(method, id, act) {
      action('reading_jump', method, null, sectionFor(id, act));
    },
    copied() {
      send('share', { method: 'copy_link', content_type: 'poem', item_id: slug, reading_section: current });
    },
  };

  // Observe only the continuous poem texts. Exclude sticky controls and
  // recompute their margins when type, layout or the annotation panel changes.
  if (!window.IntersectionObserver) return;
  const mast = document.getElementById('mast');
  const turn = document.getElementById('turn');
  function observeText(id, section) {
    const parent = document.getElementById(id);
    if (!parent) return;
    const lines = [...parent.querySelectorAll('.pair, .trip, .russian-text > p > span')];
    const bar = parent.querySelector('.marks');
    let observer, margin;
    function observe() {
      const top = mast.offsetHeight + (bar?.offsetHeight || 0);
      const bottom = turn?.offsetHeight || 0;
      const rootMargin = '-' + top + 'px 0px -' + bottom + 'px 0px';
      if (rootMargin === margin) return;
      margin = rootMargin;
      observer?.disconnect();
      for (const line of lines) leave(line);
      observer = new IntersectionObserver((entries, source) => {
        if (source !== observer) return;
        for (const { target, intersectionRatio } of entries) {
          if (intersectionRatio < 0.5) leave(target);
          else enter(target, () => {
            observer.unobserve(target);
            countUnit(section, lines.length, target === lines.at(-1));
          });
        }
      }, { threshold: 0.5, rootMargin });
      for (const line of lines) if (!seen.has(line)) observer.observe(line);
    }
    observe();
    if (window.ResizeObserver) {
      const sizes = new ResizeObserver(observe);
      for (const el of [mast, turn, bar]) if (el) sizes.observe(el);
    }
  }
  observeText('original', 'original');
  observeText('combined', 'comparison');
  observeText('english', 'english');
})();
