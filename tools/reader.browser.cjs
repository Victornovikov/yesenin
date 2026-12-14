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

async function walkthrough(page) {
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
    for (let y = trigger.end; y >= trigger.start; y -= 235) {
      scrollTo(0, y);
      ScrollTrigger.update();
      reverse.add(stage.dataset.frame);
    }
    return [stops.size, reverse.size, ...errors];
  });
  assert.deepEqual(summary, [74, 74]);
  assert.equal(await page.locator('#original .pair').count(), 28);
  assert.equal(await page.locator('#translation .trip').count(), 28);
  await visit(page, 'v16-1');
  const { width } = page.viewportSize();
  if (width < 760) {
    for (const [mode, expected] of [
      ['literal', 'ggg'],
      ['poetic', 'eee'],
      ['auto', 'eeg'],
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
      assert.equal(await page.locator('.take:visible').count(), 74);
      assert.equal(await page.locator('.pair .gl:visible').count(), 28);
      assert.equal(await page.locator('.trip .en:visible').count(), 28);
      if (options.javaScriptEnabled === false)
        assert.equal(await page.locator('.draft:visible').count(), 28);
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
