/* Scroll-linked stage. All distances use the natural document scroller. */
(function () {
  'use strict';
  const motion = {
    // travel as a fraction of the available height, travel start/end, cues end
    P: [0.38, 0.15, 0.6, 0.8],
    I: [0.34, 0.2, 0.6, 0.8],
    Z: [0.45, 0.2, 0.75, 0.75],
    H: [0.24, 0.2, 0.2, 0.6],
    C: [0.4, 0.25, 0.55, 0.75],
    B: [0.48, 0.2, 0.55, 0.75],
  };
  const clamp = (x) => Math.max(0, Math.min(1, x));
  const all = (el, selector) => Array.from(el.querySelectorAll(selector));

  function measureTravel(move, height, overflow, hasNote) {
    const arrival = Math.max(height * motion[move][0], move === 'H' ? 280 : 200);
    // Reserve room to stop on an idea. A long passage has its own native travel.
    const rest = hasNote ? Math.max(190, height * 0.34) : Math.max(90, height * 0.13);
    return { arrival, distance: arrival + overflow + rest };
  }

  function frameAt(frames, y) {
    let low = 0,
      high = frames.length - 1;
    while (low < high) {
      const mid = Math.ceil((low + high) / 2);
      if (frames[mid].start <= y) low = mid;
      else high = mid - 1;
    }
    const frame = frames[low];
    const position = Math.max(0, y - frame.start);
    return {
      frame,
      progress: clamp(position / frame.arrival),
      continuation: Math.min(frame.overflow, Math.max(0, position - frame.arrival)),
    };
  }
  if (typeof document === 'undefined') {
    module.exports = { measureTravel, frameAt };
    return;
  }

  const element = (id) => document.getElementById(id);
  const guide = element('guided');
  const stage = element('stage');
  const takes = all(stage, '.take');
  const compact = matchMedia('(max-width:759.98px)');
  const prefersStill = matchMedia('(prefers-reduced-motion: reduce)');
  const available = Boolean(window.gsap && window.ScrollTrigger);
  if (available) gsap.registerPlugin(ScrollTrigger);

  // Each local SVG is anchored to the two actual word baselines. No line is
  // drawn from a Russian rhyme to a translated word in the adjoining column.
  function drawArcs(container, pairs, selected) {
    container.querySelector('.arcs')?.remove();
    if (!selected.length || !container.clientWidth) return;
    const base = container.getBoundingClientRect();
    const paths = [];
    const inset = compact.matches ? 7 : 12;
    for (const key of selected) {
      const pair = pairs[key];
      for (const side of ['ru', 'en']) {
        if (!pair[side]) continue;
        const endpoints = pair.lines.map((i) => {
          const line = container.querySelector('[data-line="' + i + '"] .' + side);
          if (!line?.getClientRects().length) return;
          const rects = all(line, 'em').flatMap((w) => Array.from(w.getClientRects()));
          if (!rects.length) return;
          const lineBox = line.getBoundingClientRect();
          const right = compact.matches ? side === 'en' : key.endsWith('b');
          const p = right ? rects.at(-1) : rects[0];
          const x = (right ? lineBox.right + 5 : lineBox.left - 5) - base.left;
          return { x, y: p.top - base.top + p.height * 0.56, dir: right ? 1 : -1 };
        });
        if (endpoints.some((p) => !p)) continue;
        const [a, b] = endpoints;
        const depth = (inset + (key.endsWith('b') && compact.matches ? 5 : 0)) * a.dir;
        const bend = a.x + depth * 1.4;
        paths.push(
          '<path class="' +
            pair[side] +
            '" d="M' +
            a.x +
            ' ' +
            a.y +
            ' C' +
            bend +
            ' ' +
            a.y +
            ' ' +
            bend +
            ' ' +
            b.y +
            ' ' +
            b.x +
            ' ' +
            b.y +
            '"/>',
        );
        for (const p of endpoints) paths.push('<circle cx="' + p.x + '" cy="' + p.y + '" r="1.7"/>');
      }
    }
    if (paths.length) {
      container.insertAdjacentHTML(
        'beforeend',
        '<svg class="arcs" width="100%" height="100%" aria-hidden="true">' + paths.join('') + '</svg>',
      );
    }
  }

  function create(pairs, onChange) {
    let frames = [],
      travel = 0,
      trigger,
      finish,
      active,
      current,
      timeline;
    const root = document.documentElement;
    const solo = element('english');
    const normal = () =>
      !available ||
      innerHeight < 440 ||
      prefersStill.matches ||
      element('reduce').checked ||
      element('linear').checked;

    function clearFrame() {
      if (!active) return;
      timeline?.revert();
      timeline = null;
      active.node.classList.remove('live', 'pending', 'with-color', 'with-sound', 'with-beats');
      for (const el of all(active.node, '.waiting')) el.classList.remove('waiting');
      const prior = frames[active.i - 1];
      if (prior) {
        prior.node.classList.remove('departing');
        prior.node.removeAttribute('aria-hidden');
        prior.body.style.transform = '';
      }
      active.body.style.transform = '';
      active = null;
    }
    function destroy() {
      clearFrame();
      trigger?.kill();
      trigger = null;
      finish?.scrollTrigger?.kill();
      finish?.revert();
      finish = null;
      guide.style.height = '';
      root.classList.remove('camera');
      for (const node of takes) node.querySelector('.composition').style.top = '';
    }

    function measure(node, i, height, top) {
      const body = node.querySelector('.composition');
      const lines = all(body, '.verse-row').filter((r) => r.offsetHeight);
      const passage = body.querySelector('.passage');
      const caption = body.querySelector('.caption');
      const move = node.dataset.move;
      const space = height - top - 24;
      const overflow = Math.max(0, body.offsetHeight - space);
      const offset = top + Math.max(0, (space - body.offsetHeight) * (compact.matches ? 0.22 : 0.45));
      const { arrival, distance } = measureTravel(move, space, overflow, !!caption.querySelector('p'));
      const start = travel;
      travel += distance;
      const metrics = lines.map((line) => {
        const r = line.querySelector('.ru').getBoundingClientRect();
        return {
          n: +line.dataset.line,
          left: r.left,
          y: r.top - body.getBoundingClientRect().top + r.height / 2 + offset,
          size: r.height,
        };
      });
      return {
        i,
        node,
        body,
        passage,
        caption,
        move,
        offset,
        overflow,
        metrics,
        start,
        arrival,
        distance,
        reveal: motion[move][2],
        id: node.id,
        first: metrics[0].n,
        last: metrics.at(-1).n,
      };
    }

    function clearMarks(frame, p) {
      if (frame.id === 'v24-1') {
        frame.node.classList.toggle('with-color', p < 0.35);
        frame.node.classList.toggle('with-sound', p < 0.5);
        frame.node.classList.toggle('with-beats', p < 0.6);
      }
      if (frame.node.classList.contains('parallel'))
        frame.node.classList.toggle('pending', p < frame.reveal);
      if (frame.id !== 'v04-3') return;
      for (const [n, threshold] of [
        [5, 0.25],
        [6, 0.55],
      ]) {
        for (const span of all(frame.body, '[data-line="' + n + '"] [data-thread]')) {
          span.classList.toggle('waiting', p < threshold);
        }
      }
    }

    // Build a reversible timeline only for the visible arrival. Its origins
    // come from the score, even after a deep link or a skipped scene.
    function transition(f) {
      const prev = frames[f.i - 1];
      const [, from, to, cueEnd] = motion[f.move];
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'none', immediateRender: true } });
      tl.to({ clock: 0 }, { clock: 1, duration: 1 }, 0);
      const locator = f.node.querySelector('.return-map');
      if (locator) {
        tl.fromTo(locator, { opacity: 0 }, { opacity: 1, duration: 0.12 }, from);
        tl.to(locator, { opacity: 0, duration: 0.12 }, to - 0.12);
        const focus = locator.querySelectorAll('.here');
        tl.fromTo(focus, { x: 0 }, { x: 6, duration: to - from }, from);
      }
      if (prev) {
        prev.node.classList.add('departing');
        prev.node.setAttribute('aria-hidden', 'true');
        prev.body.style.transform = 'translateY(-' + prev.overflow + 'px)';
        // On a reverse jump the previous shot may never have been drawn.
        if (!prev.passage.querySelector('.arcs')) {
          drawArcs(prev.passage, pairs, prev.node.dataset.pairs.split(' ').filter(Boolean));
        }
        tl.fromTo(prev.caption, { opacity: 1 }, { opacity: 0, duration: from }, 0);
        tl.fromTo(prev.node, { opacity: 1 }, { opacity: 0, duration: 0.08 }, from - 0.08);
        tl.fromTo(f.node, { opacity: 0 }, { opacity: 1, duration: 0.08 }, from - 0.08);
      }
      const currentLines = f.metrics;
      const common = currentLines.find((row) => prev?.metrics.some((r) => r.n === row.n));
      const old = common && prev.metrics.find((r) => r.n === common.n);
      const delta = old ? old.y - prev.overflow - common.y : 0;
      const scale = old ? Math.max(0.7, Math.min(1.4, old.size / common.size)) : 1;
      const distance = Math.min(165, innerHeight * 0.21);
      const direction = prev && f.first < prev.first ? -1 : 1;
      const pan = old ? delta : direction * distance;
      if (f.move !== 'H') {
        const zoom =
          compact.matches && old
            ? scale
            : f.move === 'Z'
            ? Math.max(1.08, scale)
            : f.move === 'I'
            ? Math.min(0.91, scale)
            : scale;
        const x = f.move === 'B' ? Math.min(110, innerWidth * 0.12) : old ? old.left - common.left : 0;
        const origin = common ? '0px ' + (common.y - f.offset) + 'px' : 'left center';
        tl.fromTo(
          f.passage,
          { transformOrigin: origin, x, y: pan, scale: zoom, opacity: old || !prev ? 1 : 0.45 },
          { x: 0, y: 0, scale: 1, opacity: 1, duration: to - from, ease: 'power1.inOut' },
          from,
        );
      }
      const newEnglish = all(f.body, '.built')
        .filter((row) => +row.dataset.line > +(prev?.node.dataset.built || 0))
        .map((row) => row.querySelector('.en'));
      if (newEnglish.length && !compact.matches) {
        tl.fromTo(newEnglish, { opacity: 0 }, { opacity: 1, duration: 0.08 }, to - 0.04);
      }
      const arcs = f.body.querySelector('.arcs');
      if (arcs && f.node.dataset.pairs !== prev?.node.dataset.pairs)
        tl.fromTo(arcs, { opacity: 0 }, { opacity: 1, duration: 0.16 }, Math.max(0.1, cueEnd - 0.16));
      const groups = new Set(all(f.body, '[data-cue]').map((x) => x.dataset.cue));
      for (const cue of groups) {
        const start = to + ((cueEnd - to - 0.05) * (+cue - 1)) / groups.size;
        const spans = all(f.body, '[data-cue="' + cue + '"]');
        tl.fromTo(
          spans,
          { textDecorationColor: 'transparent' },
          { textDecorationColor: 'var(--red)', duration: 0.08 },
          start,
        );
      }
      tl.fromTo(f.caption, { opacity: 0, y: 9 }, { opacity: 1, y: 0, duration: 0.12 }, cueEnd - 0.1);
      return tl;
    }

    function paint(y) {
      const state = frameAt(frames, y);
      current = state;
      const { frame: f, progress: p, continuation } = state;
      if (f !== active) {
        clearFrame();
        active = f;
        f.node.classList.add('live');
        element('scene-name').textContent = f.node.dataset.name;
        element('scene-ref').textContent =
          f.first === f.last ? 'Line ' + f.first : 'Lines ' + f.first + '–' + f.last;
        drawArcs(f.passage, pairs, f.node.dataset.pairs.split(' ').filter(Boolean));
        timeline = transition(f);
        onChange(f);
      }
      timeline.progress(p);
      clearMarks(f, p);
      f.body.style.transform = continuation ? 'translateY(-' + continuation + 'px)' : '';
      stage.dataset.frame = f.id;
    }

    function rebuild() {
      destroy();
      if (normal()) {
        takes.forEach((node) =>
          drawArcs(
            node.querySelector('.passage'),
            pairs,
            node.dataset.pairs.split(' ').filter(Boolean),
          ),
        );
        return;
      }
      root.classList.add('camera');
      const header = element('mast').querySelector('.top').offsetHeight + 1;
      const top = compact.matches ? 111 : 82;
      const height = Math.max(180, innerHeight - header);
      guide.style.setProperty('--top', header + 'px');
      guide.style.setProperty('--height', height + 'px');
      travel = 0;
      frames = takes.map((node, i) => measure(node, i, height, top));
      // A hold adds cues or a caption without nudging the common lines.
      for (let i = 0; i < frames.length; ) {
        let j = i + 1;
        while (j < frames.length && frames[j].move === 'H' && frames[j].first === frames[i].first) j++;
        const group = frames.slice(i, j);
        const anchor = Math.min(...group.map((f) => f.metrics[0].y));
        for (const f of group) {
          const dy = Math.max(top - f.offset, anchor - f.metrics[0].y);
          f.offset += dy;
          f.metrics.forEach((m) => (m.y += dy));
        }
        i = j;
      }
      frames.forEach((f) => {
        f.body.style.top = f.offset + 'px';
      });
      guide.style.height = height + travel + 'px';
      trigger = ScrollTrigger.create({
        trigger: guide,
        start: () => 'top ' + header + 'px',
        end: () => '+=' + travel,
        onUpdate: (self) => paint(self.progress * travel),
        onRefresh: (self) => paint(self.progress * travel),
      });
      // The actual continuous E poem is the final shot. There is no clone.
      finish = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: solo, start: 'top bottom', end: 'top 48%', scrub: true },
      });
      const tail = frames.at(-1).body;
      finish.to(all(tail, '.ru,.gl,.pron,.map'), { opacity: 0, duration: 0.48 }, 0.12);
      finish.to(all(tail, '.en'), { opacity: 0, duration: 0.34 }, 0.43);
      finish.fromTo(
        solo.querySelector('.english-title'),
        { x: compact.matches ? 0 : 48, opacity: 0.28 },
        { x: 0, opacity: 1, duration: 0.7 },
        0.3,
      );
      paint(trigger.progress * travel);
    }

    function position(id, progress = 1, continuation = 0) {
      if (!trigger) return null;
      const frame = frames.find((f) => f.id === id);
      return frame ? trigger.start + frame.start + frame.arrival * progress + continuation : null;
    }
    function here() {
      const y = scrollY;
      if (!trigger || y < trigger.start - 1 || y > trigger.end + 1) return null;
      const { frame, progress, continuation } = frameAt(frames, y - trigger.start);
      return {
        id: frame.id,
        progress,
        continuation,
        act: +frame.node.dataset.act,
        name: frame.node.dataset.name,
      };
    }
    return {
      rebuild,
      position,
      here,
      destroy,
      update: () => trigger && ScrollTrigger.update(),
      refresh: () => trigger && ScrollTrigger.refresh(),
      get active() {
        return !!trigger;
      },
    };
  }
  window.PoemCamera = { create, drawArcs };
})();
