// Regression checks for native scrolling before the guided reading.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const pageURL = new URL('yesenin-grubym-daetsya-radost/', process.argv[2] || 'http://127.0.0.1:8000/');

async function check(browser, width, height, phone) {
  const page = await browser.newPage({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => Object.defineProperty(navigator, 'globalPrivacyControl', { value: true }));
  let release;
  const fonts = new Promise(resolve => { release = resolve; });
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== pageURL.origin) return route.abort();
    if (url.pathname.endsWith('.woff2')) await fonts;
    return route.continue();
  });
  await page.goto(pageURL.href, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.documentElement.classList.contains('camera'));
  await page.mouse.wheel(0, 100);
  await page.waitForFunction(() => scrollY === 100);
  assert.equal(await page.evaluate(() => document.fonts.status), 'loading');
  release();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  assert.equal(await page.evaluate(() => scrollY), 100, 'font loading rewound the first scroll');

  // Scroll during the resize debounce, first on the cover and then in the intro.
  for (const delta of [55, 0]) {
    if (!delta) await page.evaluate(() => document.querySelector('#introduction').scrollIntoView());
    await page.waitForTimeout(250);
    await page.setViewportSize({ width, height: height + delta });
    const reached = await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => {
      scrollBy(0, 125);
      resolve(scrollY);
    })));
    await page.waitForTimeout(450);
    assert.equal(await page.evaluate(() => scrollY), reached, 'resize undid manual scrolling');
  }
  assert.deepEqual(errors, []);
  console.log('Passed delayed fonts and scroll during resize at', width, 'on', pageURL.host);
  await page.close();
}

(async () => {
  const browser = await chromium.launch();
  try {
    await check(browser, 390, 700, true);
    await check(browser, 1280, 800, false);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
