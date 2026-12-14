// Optional integration checks. Start the local server first. Requires Playwright.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = process.argv[2] || 'http://localhost:8000/';
const errors = [];

async function open(browser, width, height, options = {}) {
  const page = await browser.newPage({ viewport: { width, height }, ...options });
  page.setDefaultTimeout(6000);
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  const response = await page.goto(base);
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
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
  const header = await page.locator('.plate').evaluate((plate) => {
    const rect = (selector) => plate.querySelector(selector).getBoundingClientRect();
    return rect('h1').bottom <= rect('.rtitle').top &&
      rect('.rtitle').bottom <= rect('img').top && rect('.author').bottom <= rect('img').top &&
      rect('.author').left > rect('h1').right;
  });
  assert.ok(header, 'The title, subtitle and byline should clear the art');
  for (const [id, pair, lines] of [
    ['v04-1', '1', [2, 4]], ['v05-3', '2', [6, 8]], ['v06-3', '3', [10, 12]],
    ['v13-2', '4a', [13, 15]], ['v13-3', '5a', [17, 19]], ['v13-3', '5b', [18, 20]],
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
  await visit(page, 'v04-4');
  assert.equal(await page.locator('.live').getAttribute('id'), 'v04-3');
  assert.match(await page.innerText('.live .caption'), /exceptions/);
  await visit(page, 'v06-5');
  assert.match(await page.innerText('.live .earlier-verse'), /Иль я за рюмку водки/);
  await visit(page, 'v19-2');
  assert.match(await page.innerText('.live .earlier-verse'), /nose runny/);
  await visit(page, 'v22-1');
  assert.equal(await page.locator('.live .en:visible').count(), 5);
  assert.equal(await page.locator('.live .ru:visible').count(), 0);
  await visit(page, 'v23-4');
  await page.click('.live .caption a[href="#compare-1"]');
  assert.equal(await page.locator('#translation.show-sound.show-beat.show-meaning .trip').count(), 28);
}

async function checkNext(page) {
  const button = page.getByRole('button', { name: 'Next reading position' });
  const rect = await button.boundingBox();
  assert.ok(rect.width >= 44 && rect.height >= 44 && rect.y >= 0 && rect.y < 20);
  await button.click();
  await page.waitForURL(/#original-s1/);
  await button.press('Enter');
  await page.waitForURL(/#original-s2/);
  await page.goBack();
  await page.waitForURL(/#original-s1/);
  const result = await page.evaluate(async () => {
    const next = document.querySelector('#next-view');
    const visited = new Set();
    const stanzas = [...document.querySelectorAll('.continuous .stanza')];
    const expected = [...stanzas, ...document.querySelectorAll('.take')].map((el) => el.id);
    let count = 0;
    while (!next.hidden && count++ < 160) {
      for (const stanza of stanzas) {
        const box = stanza.getBoundingClientRect();
        if (box.top >= document.querySelector('#mast').offsetHeight && box.bottom <= innerHeight)
          visited.add(stanza.id);
      }
      const before = scrollY;
      next.click();
      await new Promise(requestAnimationFrame);
      if (scrollY <= before) throw Error('Next stalled at ' + location.hash);
      const live = document.querySelector('.take.live');
      if (!live || document.querySelector('#stage').getBoundingClientRect().top >
        document.querySelector('#mast').offsetHeight + 1) continue;
      const body = live.querySelector('.composition').getBoundingClientRect();
      if (body.bottom <= innerHeight + 1 && +getComputedStyle(live.querySelector('.caption')).opacity === 1)
        visited.add(live.id);
    }
    return { missing: expected.filter((id) => !visited.has(id)), done: next.hidden };
  });
  assert.deepEqual(result, { missing: [], done: true });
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
  assert.deepEqual(summary, [63, 63]);
  assert.equal(await page.locator('#original .pair').count(), 28);
  assert.equal(await page.locator('#translation .trip').count(), 28);
  await checkRevisions(page);
  await visit(page, 'v16-1');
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
  assert.equal(await page.locator('.live').getAttribute('id'), 'v16-1');
  await visit(page, 'english-s3?line=12&layers=beat.sound.meaning&panel=open');
  assert.equal(await page.locator('#next-view').isVisible(), false);
  const combos = await page.evaluate(() => {
    const seen = new Set(),
      lines = new Set();
    for (const key of ['beat', 'sound', 'beat', 'meaning', 'beat', 'sound', 'beat', 'meaning']) {
      document.querySelector('[data-lens=' + key + ']').click();
      seen.add(document.querySelector('#translation').className);
      lines.add(new URLSearchParams(location.hash.split('?')[1]).get('line'));
    }
    return [seen.size, ...lines];
  });
  assert.deepEqual(combos, [8, '12']);
  await page.click('[data-thread-key=low]');
  assert.match(await page.innerText('.occurrence'), /shirt/);
  await page.click('[data-action=next]');
  assert.match(await page.innerText('.occurrence'), /shot/);
  await page.click('[data-thread-key=high]');
  assert.match(await page.innerText('.occurrence'), /of 2/i);
  await page.click('[data-action=russian]');
  assert.match(await page.innerText('.occurrence'), /of 3/i);
  await visit(page, 'together/24');
  await page.click('#note-6>summary');
  await page.click('#note-6 details:last-of-type summary');
  await page.click('#note-6 a[href="#s6-dialect"]');
  await page.click('#s6-dialect a[href="#w6-2"]');
  await page.goBack();
  await page.waitForSelector('#s6-dialect[open]');
  await page.click('#ax06 a[data-resume]');
  await page.waitForSelector('#note-6[open] details[open]');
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

(async () => {
  const browser = await chromium.launch();
  try {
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
      assert.equal(await page.locator('.take:visible').count(), 63);
      assert.equal(await page.locator('.pair .gl:visible').count(), 28);
      assert.equal(await page.locator('.trip .en:visible').count(), 28);
      if (options.javaScriptEnabled === false) {
        assert.equal(await page.locator('.draft:visible').count(), 28);
        assert.equal(await page.locator('#next-view').isVisible(), false);
      } else {
        await visit(page, 'v03-1');
        await page.click('#next-view');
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
