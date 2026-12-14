// Serve docs/ locally. Exercise the production guard, but fulfill every request
// locally and check the Google tag queue without contacting Google or the site.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const local = new URL(process.argv[2] || 'http://127.0.0.1:8000/');
assert.ok(['localhost', '127.0.0.1'].includes(local.hostname));
const site = 'https://yesenin.victornovikov.com';
const reader = site + '/yesenin-grubym-daetsya-radost/';

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 780 }, reducedMotion: 'reduce' });
    page.setDefaultTimeout(6000);
    const errors = [], tags = [];
    page.on('pageerror', err => errors.push(err.message));
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin === local.origin) return route.continue();
      if (url.origin === site) {
        const response = await route.fetch({ url: local.origin + url.pathname + url.search });
        return route.fulfill({ response });
      }
      if (url.hostname === 'www.googletagmanager.com') tags.push(url.searchParams.get('id'));
      return route.fulfill({ status: 204 });
    });
    const events = name => page.evaluate(name => window.dataLayer
      .filter(([type, key]) => type === 'event' && key === name).map(item => item[2]), name);
    const until = name => page.waitForFunction(name =>
      window.dataLayer.some(item => item[0] === 'event' && item[1] === name), name);
    const config = () => page.evaluate(() => window.dataLayer.filter(item => item[0] === 'config').map(item => item[2]));
    await page.goto(local.href);
    assert.equal(await page.evaluate(() => typeof window.gtag), 'undefined');
    assert.deepEqual(tags, []);
    await page.goto(site + '/?utm_source=newsletter&utm_content=test%40example.com&private=private');
    const [home] = await config();
    assert.equal(home.content_group, 'yesenin_cycle');
    assert.equal(home.page_location, site + '/?utm_source=newsletter');
    await page.click('#cycle-poems li:last-child a');
    await until('select_content');
    assert.deepEqual(await events('select_content'), [{
      content_type: 'poem', content_id: 'yesenin-eta-ulitsa-mne-znakoma',
      reader_option: 'cycle',
    }]);
    await page.reload();
    assert.deepEqual(await events('select_content'), []);
    await page.click('.neighbors a[rel=prev]');
    await until('select_content');
    assert.equal((await events('select_content'))[0].reader_option, 'prev');

    await page.setViewportSize({ width: 390, height: 680 });
    await page.goto(site + '/yesenin-eta-ulitsa-mne-znakoma/#original-s9');
    assert.deepEqual(await events('select_content'), []);
    assert.equal((await config())[0].content_group, 'yesenin_russian');
    await until('original_end');
    assert.equal((await events('original_view')).length, 1);
    assert.ok(!(await events('reading_progress')).some(e => e.reading_milestone === '100_percent'));
    for (const n of [1, 3, 5, 7]) {
      await page.locator('#original-s' + n).evaluate(el => el.scrollIntoView());
      await page.waitForTimeout(1750);
    }
    assert.deepEqual((await events('reading_progress')).map(e => e.reading_milestone),
      ['25_percent', '50_percent', '75_percent', '100_percent']);
    assert.equal((await events('original_end')).length, 1);

    await page.setViewportSize({ width: 1280, height: 780 });
    const previous = tags.length;
    await page.goto(site + '/?utm_source=bookmark#v03-1', { waitUntil: 'commit' });
    await page.waitForURL(reader + '?utm_source=bookmark#v03-1');
    await until('close_reading_view');
    assert.equal(tags.length, previous + 1, 'old bookmark forwards without duplicate tagging');
    const [full] = await config();
    assert.equal(full.content_group, 'yesenin_bilingual');
    assert.equal(full.page_location, reader + '?utm_source=bookmark');
    await page.click('#next-view');
    await page.click('#next-view');
    assert.equal((await events('next_used')).length, 1);
    await page.click('#mast [href="#original"]');
    await page.click('#mast [href="#english"]');
    await page.click('#mast .index');
    await page.waitForTimeout(1800);
    assert.deepEqual(await events('english_view'), [], 'no exposure behind the menu');
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async () => { throw Error('denied'); } }, configurable: true,
    }));
    await page.click('#copy');
    assert.deepEqual(await events('share'), []);
    await page.evaluate(() => { navigator.clipboard.writeText = async () => {}; });
    await page.click('#copy');
    assert.equal((await events('share'))[0].method, 'copy_link');
    await page.click('[data-close]');
    await until('english_view');
    assert.deepEqual(await events('original_view'), [], 'fast passage is not reading');
    assert.equal((await events('reading_jump')).at(-1).reading_section, 'english');
    await page.click('#english [data-lens=sound]');
    await page.click('#english [data-lens=meaning]');
    await page.click('#english [data-action=options]');
    await page.click('#english [data-thread-key=pity]');
    assert.deepEqual((await events('annotation_change')).map(e => e.reader_option), ['rhyme_on', 'meaning_on']);
    assert.equal((await events('meaning_explore'))[0].reader_option, 'pity');
    await page.goBack();
    assert.equal((await events('meaning_explore')).length, 1);
    await page.evaluate(() => { location.hash = 'combined'; });
    await until('comparison_view');
    await page.click('#combined [data-action=options]');
    await page.click('#combined [data-action=notes]');
    await page.click('#combined [data-action=options]');
    await page.click('#compare-note-1 > summary');
    await until('note_open');
    assert.deepEqual((await events('note_open'))[0], {
      reading_section: 'comparison', reader_option: 'stanza', poem_stanza: 's1',
    });
    await page.evaluate(() => { location.hash = 'attempts-2'; });
    await page.selectOption('#draft-mode', { index: 2 });
    await until('appendix_view');
    assert.deepEqual(await events('draft_explore'), [{
      reading_section: 'drafts', reader_option: 'compare', poem_stanza: 's2',
    }]);
    await page.evaluate(() => { location.hash = 'ax06'; });
    await page.click('#ax06 [data-filter=lost]');
    assert.equal((await events('evidence_filter'))[0].reader_option, 'lost');
    assert.equal((await config()).length, 1);
    await page.setViewportSize({ width: 390, height: 740 });
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { value: true, configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
      location.hash = 'v12-1';
    });
    await page.waitForTimeout(1750);
    assert.deepEqual(await events('form_view'), []);
    await page.evaluate(() => {
      delete document.hidden;
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await until('form_view');
    await page.evaluate(() => { location.hash = 'v15-1'; });
    await until('translation_process_view');
    await page.click('#mast .mobile-modes [data-lang=literal]');
    assert.equal((await events('language_change')).at(-1).reader_option, 'literal');
    await page.click('#mast [href="#english"]');
    await page.selectOption('#english .language-pair', 'poetic');
    assert.equal((await events('language_change')).at(-1).reader_option, 'poetic');
    await page.waitForTimeout(1700);
    assert.equal((await events('english_view')).length, 1, 'revisiting English is deduplicated');
    const payloads = await page.evaluate(() => window.dataLayer
      .filter(item => item[0] === 'event').map(item => item[2]));
    for (const payload of payloads) {
      for (const value of Object.values(payload)) assert.match(value, /^[a-z0-9_-]{1,80}$/);
    }
    assert.deepEqual(errors, []);
    await page.addInitScript(() => Object.defineProperty(navigator, 'globalPrivacyControl', { value: true }));
    await page.goto(reader);
    await page.click('#mast [href="#english"]');
    assert.equal(await page.evaluate(() => typeof window.gtag), 'undefined');
    assert.equal(tags.length, previous + 1);
    assert.deepEqual(errors, []);
    console.log('Passed coverage, navigation, annotations, drafts, sharing and privacy checks. Google requests stubbed.');
  } finally {
    await browser.close();
  }
})().catch(err => { console.error(err); process.exitCode = 1; });
