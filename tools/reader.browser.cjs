// Optional integration checks. Start the local server first. Requires Playwright.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = process.argv[2] || 'http://localhost:8000/';
const edition = new URL('yesenin-grubym-daetsya-radost/', base).href;
const errors = [];

async function open(browser, width, height, options = {}) {
  const page = await browser.newPage({ viewport: { width, height }, ...options });
  page.setDefaultTimeout(6000);
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  const response = await page.goto(edition);
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
  const openingFits = await page.evaluate(() => {
    const box = (s) => document.querySelector(s).getBoundingClientRect();
    const title = box('h1'), subtitle = box('.rtitle'), author = box('.author');
    const project = box('.project'), illustration = box('.plate img');
    const essay = box('#introduction'), quote = box('#introduction blockquote');
    return box('#mast .index').right <= innerWidth + 1 && title.bottom <= subtitle.top &&
      (innerWidth < 760 ? author.top >= subtitle.bottom : author.left >= title.right) &&
      Math.max(subtitle.bottom, author.bottom) <= project.top && project.bottom <= illustration.top &&
      illustration.bottom <= essay.top && quote.bottom <= box('figcaption').top &&
      essay.bottom < box('#original').top && box('#opening').left >= 0 &&
      document.querySelector('#opening').scrollWidth <= innerWidth + 1;
  });
  assert.ok(openingFits, 'The byline, project note, art and historical introduction should fit at ' + width);
  const noteFits = await page.locator('#original-s1').evaluate((stanza) => {
    const note = stanza.querySelector('.gloss-note');
    const box = note.getBoundingClientRect();
    const pairs = [...stanza.querySelectorAll('.pair')];
    const first = pairs[0].getBoundingClientRect();
    const last = pairs.at(-1).getBoundingClientRect();
    const size = (el) => parseFloat(getComputedStyle(el).fontSize);
    return size(note) < size(stanza.querySelector('.ru')) && box.right <= innerWidth &&
      (innerWidth < 760
        ? box.top >= last.bottom && box.bottom <= stanza.nextElementSibling.getBoundingClientRect().top
        : box.left >= first.right && box.top < first.bottom);
  });
  assert.ok(noteFits, 'Small hyphen note belongs beside stanza one or between stanzas on a phone');
  return page;
}

async function visit(page, id) {
  await page.evaluate((id) => {
    location.hash = id;
  }, id);
  await page.waitForFunction((id) => location.hash.slice(1) === id, id);
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
  );
}

async function checkRevisions(page) {
  await visit(page, 'introduction');
  const citation = page.locator('#introduction figcaption a');
  await citation.click();
  await page.waitForURL(/#ax09-2$/);
  assert.match(await page.innerText('#ax09-2'), /Есенин кается еще прежде/);
  await page.click('#ax09 a[data-resume]');
  assert.ok(await citation.isVisible());
  await page.click('#mast a[href="#original"]');
  assert.ok((await page.locator('#original .pair').first().boundingBox()).y < 120);
  for (const [id, pair, lines] of [
    ['v04-1', '1', [2, 4]], ['v05-3', '2', [6, 8]], ['v06-3', '3', [10, 12]],
    ['v10-3', '7', [26, 28]], ['v13-3', '5a', [17, 19]], ['v13-3', '5b', [18, 20]],
  ]) {
    await visit(page, id);
    const positions = await page.evaluate(([pair, lines]) => {
      const section = document.querySelector('.live');
      const dots = section.querySelectorAll('.arcs [data-side="ru"][data-pair="' + pair + '"] circle');
      return lines.map((n, i) => {
        const el = section.querySelector('[data-line="' + n + '"] .ru');
        const glyph = [...el.querySelectorAll('em')].at(-1).getBoundingClientRect();
        const dot = dots[i].getBoundingClientRect();
        const x = dot.left + dot.width / 2;
        const y = dot.top + dot.height / 2;
        return x - glyph.right >= 5 && x - glyph.right < 20 &&
          y > glyph.top && y < glyph.bottom && x < innerWidth;
      });
    }, [pair, lines]);
    assert.deepEqual(positions, [true, true], id);
  }
  await visit(page, 'v13-2');
  assert.equal(await page.locator('.live .arcs:visible').count(), 0);
  await page.locator('.live .support summary').evaluate(el => el.click());
  await page.waitForSelector('.live .arcs:visible');
  assert.equal(await page.locator('.live .arcs circle').count(), 4);
  await page.locator('.live .support summary').evaluate(el => el.click());
  await page.waitForSelector('.live .arcs', { state: 'hidden' });
  await visit(page, 'v04-4');
  assert.equal(await page.locator('.live').getAttribute('id'), 'v04-3');
  assert.match(await page.innerText('.live .caption'), /different sentence structure/);
  assert.equal(await page.locator('.caption details.recall').count(), 12);
  const support = page.locator('#v04-3 details.support');
  for (const expanded of [true, false]) {
    await support.locator('summary').evaluate((summary) => summary.click());
    await page.waitForFunction((expanded) =>
      document.querySelector('#v04-3 details.support').open === expanded, expanded);
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.equal(await support.locator('p').isVisible(), expanded);
    assert.equal(await page.locator('.live').getAttribute('id'), 'v04-3');
  }
  for (const [old, current, text] of [
    ['v06-4', 'v07-1', /no reply/],
    ['v09-2', 'v09-1', /мой милый/],
    ['v10-2', 'v10-3', /затыкать/],
  ]) {
    await visit(page, old);
    assert.equal(await page.locator('.live').getAttribute('id'), current);
    assert.match(await page.innerText('.live .caption'), text);
  }
  await visit(page, 'v06-5');
  assert.match(await page.innerText('.live .earlier-verse'), /Иль я за рюмку водки/);
  await visit(page, 'v19-2');
  assert.match(await page.innerText('.live .endings'), /runny/);
  await visit(page, 'v21-1');
  assert.match(await page.innerText('.live .earlier-verse'), /already gone/);
  await visit(page, 'v22-1');
  await page.click('#english-echo summary');
  const echo = await page.locator('#parallel .en [data-cue]').evaluateAll(parts =>
    parts.filter(el => getComputedStyle(el).outlineStyle === 'solid').map(el => el.textContent).join(''));
  assert.equal(echo, 'homeholenosewholesoul');
  await page.click('#english-echo summary');
  await visit(page, 'v23-4');
  assert.equal(await page.locator('#parallel.show-sound.show-beat.show-meaning .trip').count(), 28);
  assert.equal(await page.locator('#parallel .arcs').count(), 7);
  assert.equal(await page.locator('#translation .ru:visible').count(), 0);
  assert.equal(await page.locator('#start, #mast #next-view').count(), 0);
}

async function checkNext(page) {
  const button = page.locator('#next-view');
  const { width, height } = page.viewportSize();
  const rect = await button.boundingBox();
  assert.ok(rect.width >= 44 && rect.height >= 44 && rect.x > width / 2);
  assert.ok(width < 1000 ? rect.y > height - 64 : Math.abs(rect.y + rect.height / 2 - height / 2) < 1);
  assert.match(await button.innerText(), /Introduction|Continue/);
  // A trackpad or touch gesture must take over an unfinished turn.
  await button.click();
  await page.waitForFunction(() => scrollY > 5 && document.querySelector('#turn').hasAttribute('data-moving'));
  await page.evaluate((type) => window.dispatchEvent(new Event(type)), width < 760 ? 'touchstart' : 'wheel');
  const stopped = await page.evaluate(() => scrollY);
  await page.waitForTimeout(100);
  assert.equal(await page.evaluate(() => scrollY), stopped);
  assert.equal(await page.locator('#turn').getAttribute('data-moving'), null);
  await visit(page, 'opening');
  const opening = await page.evaluate(async () => {
    const dock = document.querySelector('#turn');
    const next = document.querySelector('#next-view');
    const range = document.createRange();
    const text = [...document.querySelectorAll('#opening p, #opening blockquote, #opening figcaption a')];
    const lines = text.flatMap((el) => {
      range.selectNodeContents(el);
      return [...range.getClientRects()].map((rect) => [rect.top + scrollY, rect.bottom + scrollY]);
    });
    const seen = new Set();
    let sawQuote = false;
    for (let i = 0; i < 10; i++) {
      const top = document.querySelector('#mast').offsetHeight;
      const bottom = innerHeight - dock.offsetHeight;
      lines.forEach(([a, b], j) => {
        if (a >= scrollY + top - 1 && b <= scrollY + bottom + 1) seen.add(j);
      });
      const quote = document.querySelector('#introduction figure').getBoundingClientRect();
      if (quote.top >= top && quote.bottom <= bottom + 1) sawQuote = true;
      if (next.innerText.includes('Begin poem')) break;
      next.click();
      do { await new Promise(requestAnimationFrame); } while (dock.hasAttribute('data-moving'));
    }
    return { missing: lines.length - seen.size, sawQuote };
  });
  assert.deepEqual(opening, { missing: 0, sawQuote: true });
  assert.match(await button.innerText(), /Begin poem/);
  await button.click();
  await page.waitForURL(/#original-s1/);
  await button.press('Enter');
  await page.waitForFunction(() => document.querySelector('#turn').hasAttribute('data-moving'));
  await page.waitForURL(/#original-s[2-7]/);
  await page.goBack();
  await page.waitForURL(/#original-s1/);
  const result = await page.evaluate(async () => {
    const dock = document.querySelector('#turn');
    const next = document.querySelector('#next-view');
    const sections = [...document.querySelectorAll('.reading')];
    const visited = new Set(), labels = new Set();
    const lines = [...document.querySelectorAll('.continuous [data-line]')];
    const expected = [...document.querySelectorAll('.take')].map((el) => el.id);
    const frame = () => new Promise(requestAnimationFrame);
    const last = new Map();
    const limit = () => innerHeight - dock.offsetHeight;
    const header = document.querySelector('#mast').offsetHeight;
    const name = (line) => line.closest('.reading').id + '/' + line.dataset.line;
    let count = 0;
    // The opening turns above run at normal speed. Speed up the exhaustive pass.
    gsap.globalTimeline.timeScale(12);
    try {
      while (count++ < 220) {
        for (const section of sections) {
          const edge = header + (section.querySelector('.marks')?.offsetHeight || 0);
          const rows = [...section.querySelectorAll('.continuous [data-line]')].filter((el) => {
            const rect = el.getBoundingClientRect();
            return rect.top >= edge - 1 && rect.bottom <= limit() + 1;
          });
          rows.forEach((el) => visited.add(name(el)));
          if (rows.length && last.has(section) && !rows.includes(last.get(section)))
            throw Error('No overlap at ' + name(rows[0]) + ' after ' + name(last.get(section)));
          if (rows.length) last.set(section, rows.at(-1));
        }
        if (dock.hasAttribute('data-end')) break;
        const before = scrollY;
        labels.add(document.querySelector('#turn-label').textContent);
        next.click();
        do { await frame(); } while (dock.hasAttribute('data-moving'));
        if (scrollY <= before) throw Error('Next stalled at ' + location.hash + ' on ' + innerWidth);
        const live = document.querySelector('.take.live');
        if (!live || Math.abs(document.querySelector('#stage').getBoundingClientRect().top - header) > 1) continue;
        const body = live.querySelector('.composition').getBoundingClientRect();
        if (body.bottom <= limit() + 1 && +getComputedStyle(live.querySelector('.caption')).opacity === 1)
          visited.add(live.id);
      }
    } finally { gsap.globalTimeline.timeScale(1); }
    return {
      missing: [...expected, ...lines.map(name)].filter((id) => !visited.has(id)),
      done: dock.hasAttribute('data-end'), labels: [...labels],
    };
  });
  assert.deepEqual(result.missing, [], 'Unread positions at ' + width + ' ' + result.missing.join(', '));
  assert.ok(result.done);
  for (const label of ['Continue', 'Close reading', 'Next note', 'Full comparison', 'English poem'])
    assert.ok(result.labels.includes(label), label);
}

async function checkComparison(page) {
  const section = page.locator('#combined');
  const marks = section.locator('[data-lens]');
  await visit(page, 'compare-1');
  const line = section.locator('[data-line="1"]');
  assert.equal(await marks.count(), 3);
  assert.equal(await section.locator('[data-lens][aria-pressed=true]').count(), 3);
  await page.mouse.wheel(0, -450);
  await page.waitForTimeout(140);
  await page.mouse.wheel(0, 450);
  await page.waitForTimeout(140);
  assert.equal(await section.locator('[data-lens][aria-pressed=true]').count(), 3);
  assert.ok(await line.locator('.ru').isVisible());
  await visit(page, 'compare-3?line=10');
  const position = () => section.locator('[data-line="10"]').evaluate(el => el.getBoundingClientRect().top);
  const before = await position();
  await marks.first().click();
  assert.ok(Math.abs(await position() - before) < 2);
  if (page.viewportSize().width < 760) {
    await section.locator('select').selectOption('literal');
    assert.equal(await section.locator('.trip .gl:visible').count(), 28);
    assert.equal(await section.locator('.trip .en:visible').count(), 0);
    await section.locator('select').selectOption('poetic');
  } else {
    await section.locator('[data-action=gloss]').click();
    assert.equal(await section.locator('.trip .gl:visible').count(), 28);
    await section.locator('[data-action=gloss]').click();
  }
  assert.ok(Math.abs(await position() - before) < 2);
  await visit(page, 'english');
  assert.equal(await page.locator('#english [data-lens][aria-pressed=true]').count(), 0);
  await page.click('#english [data-lens=sound]');
  await visit(page, 'compare-2');
  assert.equal(await marks.first().getAttribute('aria-pressed'), 'false');
  assert.equal(await page.locator('#english [data-lens=sound]').getAttribute('aria-pressed'), 'true');
}

async function checkWorkshop(page) {
  const phone = page.viewportSize().width < 760;
  const outside = '.take:not(.live):not(.departing) .gl:visible';
  const drafts = await page.evaluate(() =>
    JSON.parse(document.getElementById('edition-data').textContent).stanzas[1].attempts.map(d => d.text.trim()));
  assert.equal(drafts.length, 6);
  const seen = [];
  for (const id of ['v16-1', 'v16-3', 'v16-4']) {
    await visit(page, id);
    const shot = page.locator('#' + id);
    assert.equal(await page.locator(outside).count(), 0, 'Inactive glosses must stay hidden');
    if (phone) {
      assert.equal(await shot.locator('.gl:visible').count(), 4);
      assert.equal(await shot.locator('.draft-excerpt:visible').count(), 2);
      await shot.locator('.expand-drafts').evaluate(el => el.click());
      await shot.locator('.draft-full').first().waitFor({state:'visible'});
    }
    seen.push(...await shot.locator('.draft-full:visible').allInnerTexts());
    for (const toggle of ['.recall summary', '.recall summary', ...(phone ? ['.expand-drafts'] : [])]) {
      await shot.locator(toggle).evaluate(el => el.click());
      await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
      assert.equal(await page.locator('.live').getAttribute('id'), id);
    }
  }
  assert.deepEqual(seen, drafts);
  await visit(page, 'v16-1');
  await page.locator('.live a[href="#v16-4"]').evaluate(el => el.click());
  await page.waitForSelector('#v16-4.live');
  await visit(page, 'v20-2');
  assert.equal(await page.locator(outside).count(), 0);
  assert.deepEqual(await page.locator('.live .scansion b').allTextContents(),
    ['Суй', 'па', 'весь', 'Shove', 'fin', 'whole']);
}

async function walkthrough(page) {
  await checkNext(page);
  const summary = await page.evaluate(() => {
    const trigger = ScrollTrigger.getAll().find((t) => t.trigger.id === 'guided');
    const stops = new Set(),
      reverse = new Set(),
      errors = new Set();
    const stage = document.querySelector('#stage');
    for (let y = trigger.start; y <= trigger.end; y += 70) {
      scrollTo(0, y);
      ScrollTrigger.update();
      const shot = document.querySelector('.live');
      const body = shot.querySelector('.composition');
      const rect = body.getBoundingClientRect();
      if (
        +getComputedStyle(shot.querySelector('.caption')).opacity < 1 ||
        +getComputedStyle(shot).opacity < 1
      )
        continue;
      if (rect.bottom <= innerHeight + 1) stops.add(shot.id);
      if (rect.left < -1 || rect.right > innerWidth + 1 || body.scrollWidth > body.clientWidth + 2)
        errors.add(shot.id);
    }
    for (let y = trigger.end; y >= trigger.start; y -= 140) {
      scrollTo(0, y);
      ScrollTrigger.update();
      reverse.add(stage.dataset.frame);
    }
    return [stops.size, reverse.size, ...errors];
  });
  assert.deepEqual(summary, [28, 28]);
  assert.equal(await page.locator('#original .pair').count(), 28);
  assert.equal(await page.locator('#translation .trip').count(), 28);
  await checkRevisions(page);
  await checkComparison(page);
  await checkWorkshop(page);
  await visit(page, 'v20-2');
  const { width } = page.viewportSize();
  if (width < 760) {
    for (const [mode, expected] of [
      ['literal', 'ggg'],
      ['poetic', 'eee'],
      ['auto', 'eee'],
    ]) {
      await page.click('#mast [data-lang=' + mode + ']');
      const actual = await page.locator('.live .verse-row:visible').evaluateAll((rows) =>
        rows
          .map((row) =>
            [...row.querySelectorAll('.en,.gl')]
              .filter((el) => el.checkVisibility({ visibilityProperty: true }))
              .map((el) => el.className[0])
              .join(''),
          )
          .join(''),
      );
      assert.equal(actual, expected);
    }
  }
  await page.click('#mast a[href="#english"]');
  await page.click('#mast .index');
  await page.click('#menu [data-resume]');
  assert.equal(await page.locator('.live').getAttribute('id'), 'v20-2');
  await visit(page, 'english-s3?line=12&layers=beat.sound.meaning&panel=open');
  const combos = await page.evaluate(() => {
    const seen = new Set(),
      lines = new Set();
    for (const key of ['beat', 'sound', 'beat', 'meaning', 'beat', 'sound', 'beat', 'meaning']) {
      document.querySelector('#english [data-lens=' + key + ']').click();
      seen.add(document.querySelector('#translation').className);
      lines.add(new URLSearchParams(location.hash.split('?')[1]).get('line'));
    }
    return [seen.size, ...lines];
  });
  assert.deepEqual(combos, [8, '12']);
  await page.click('#english [data-thread-key=low]');
  assert.match(await page.innerText('.occurrence'), /shirt/);
  await page.click('#english [data-action=next]');
  assert.match(await page.innerText('.occurrence'), /shot/);
  await page.click('#english [data-thread-key=high]');
  assert.match(await page.innerText('.occurrence'), /of 2/i);
  if (width < 760) await page.selectOption('#english .language-pair', 'poetic');
  else await page.click('#english [data-action=russian]');
  assert.match(await page.innerText('.occurrence'), /of 3/i);
  await visit(page, 'together/24');
  await page.click('#combined [data-action=options]');
  await page.click('#combined [data-action=notes]');
  await page.click('#combined [data-action=options]');
  await page.click('#compare-note-6>summary');
  await page.click('#compare-note-6 details:last-of-type summary');
  await page.click('#compare-note-6 a[href="#s6-dialect"]');
  await page.click('#s6-dialect a[href="#w6-2"]');
  await page.goBack();
  await page.waitForSelector('#s6-dialect[open]');
  await page.click('#ax06 a[data-resume]');
  await page.waitForSelector('#compare-note-6[open] details[open]');
  await visit(page, 'drafts/5?draft=6&show=compare');
  assert.equal(await page.locator('#attempts-2 .compare-lines').count(), 4);
  assert.equal(await page.locator('#attempts-2 ins').first().innerText(), 'Into');
  await visit(page, 'record-lost');
  assert.equal(await page.locator('.feature:visible').count(), 8);
  await visit(page, 'guide/reversal');
  assert.equal(await page.locator('.live').getAttribute('id'), 'v04-3');
  await page.close();
  console.log('Passed walkthrough at', width);
}

async function cycle(browser, width) {
  const page = await open(browser, width, 900, { javaScriptEnabled: false });
  await page.locator('#mast a[href="../#cycle-poems"]').click();
  assert.equal(page.url(), base + '#cycle-poems');
  assert.equal(await page.locator('h1').innerText(), 'Moscow of the Taverns');
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  const entries = page.locator('.cycle-list a');
  assert.equal(await entries.count(), 5);
  assert.equal(await entries.getByText('Russian only').count(), 4);
  const urls = await entries.evaluateAll((links) => links.map((link) => link.href));
  assert.equal(urls[3], edition);
  await entries.first().click();
  for (const [i, count] of [7, 7, 8, 7, 9].entries()) {
    assert.equal(page.url(), urls[i]);
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.equal(await page.locator('[id^="original-s"]').count(), count);
    assert.equal(await page.getByText('Russian only', { exact: true }).count(), i === 3 ? 0 : 1);
    if (i !== 3) {
      const stacked = await page.locator('.russian-text span').evaluateAll((lines) => {
        const boxes = lines.map((line) => line.getBoundingClientRect());
        return boxes.length > 0 && boxes.every((box, n) =>
          box.left === boxes[0].left && (!n || box.top >= boxes[n - 1].bottom - 1));
      });
      assert.ok(stacked, 'Each Russian line should start on its own row in poem ' + (i + 1));
    }
    if (i > 0) {
      assert.equal(await page.locator('.neighbors [rel="prev"]').evaluate((link) => link.href), urls[i - 1]);
    }
    if (i + 1 < urls.length) await page.locator('.neighbors [rel="next"]').click();
  }
  await page.locator('#mast nav a').click();
  assert.equal(page.url(), base + '#cycle-poems');
  await page.goto(base + 'poems/#reading');
  assert.deepEqual(await entries.evaluateAll((links) => links.map((link) => link.href)), urls);
  await page.goto(base + '#english-s5');
  await page.locator('.old-passage a:visible').click();
  assert.equal(page.url(), edition + '#english-s5');
  assert.equal(await page.locator('#english-s5').isVisible(), true);
  await page.close();
  console.log('Passed cycle navigation without JavaScript at', width);
}

async function bookmarks(browser) {
  const page = await browser.newPage({ viewport: { width: 1042, height: 955 } });
  page.setDefaultTimeout(8000);
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto(base);
  assert.equal(await page.locator('img').count(), 0);
  await page.locator('.cycle-list a').nth(3).click();
  assert.equal(page.url(), edition);
  await page.locator('.brand').click();
  assert.equal(page.url(), base);
  for (const [fragment, selector] of [
    ['#opening', '#opening'],
    ['#reading', '#original-s1'],
    ['#english-s5', '#english-s5'],
    ['#guide/reversal', '#v04-3.live'],
    ['#method', '#ax08'],
    ['#drafts/5?draft=6&show=compare', '#attempts-2 .compare-lines'],
    ['#s6-dialect', '#s6-dialect'],
    ['#contents', '#menu[open]'],
  ]) {
    const suffix = '?source=bookmark' + fragment;
    await page.goto(base + suffix, { waitUntil: 'commit' });
    await page.waitForURL(edition + suffix);
    await page.locator(selector).first().waitFor({ state: 'visible' });
    assert.equal(page.url(), edition + suffix);
  }
  await page.goto(base);
  await page.evaluate(() => { location.hash = 'original-s3'; });
  await page.waitForURL(edition + '#original-s3');
  await page.evaluate(() => document.fonts.ready);
  await page.goBack();
  await page.waitForURL(base);
  await page.locator('.cycle-list').waitFor({ state: 'visible' });
  await page.close();
  console.log('Passed legacy bookmarks and return to the cycle.');
}

(async () => {
  const browser = await chromium.launch();
  try {
    await bookmarks(browser);
    for (const width of [320, 390, 1042]) await cycle(browser, width);
    for (const [w, h] of [
      [1440, 900],
      [1280, 720],
      [1042, 955],
      [390, 844],
      [320, 568],
    ]) {
      const page = await open(browser, w, h);
      await walkthrough(page);
    }
    for (const [w, h, options] of [
      [320, 568, { javaScriptEnabled: false }],
      [390, 844, { reducedMotion: 'reduce' }],
      [844, 390, {}],
    ]) {
      const page = await open(browser, w, h, options);
      assert.equal(await page.locator('.take:visible').count(), 28);
      assert.equal(await page.locator('.pair .gl:visible').count(), 28);
      assert.equal(await page.locator('.trip .en:visible').count(), 56);
      if (options.javaScriptEnabled === false) {
        await page.click('#v04-3 details.support summary');
        assert.ok(await page.locator('#v04-3 details.support p').isVisible());
        assert.equal(await page.locator('.draft:visible').count(), 28);
        assert.equal(await page.locator('#next-view').isVisible(), false);
      } else {
        await visit(page, 'v03-1');
        await page.click('#next-view');
        if (options.reducedMotion) assert.equal(await page.locator('#turn').getAttribute('data-moving'), null);
        await page.waitForFunction(() => !document.querySelector('#turn').hasAttribute('data-moving'));
        assert.ok(await page.evaluate(() => document.querySelector('#v03-1').getBoundingClientRect().top < 0));
      }
      await page.close();
    }
    assert.deepEqual(errors, []);
    console.log('Passed static, reduced motion and landscape checks.');
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
