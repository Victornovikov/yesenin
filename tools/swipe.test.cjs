const { test } = require('node:test');
const assert = require('node:assert/strict');
const { swipeStep } = require('../docs/app.js');

function swipe(dx, dy, scroll = 0, selected = '') {
  const start = { x: 180, y: 320, page: 917 };
  const end = { clientX: start.x + dx, clientY: start.y + dy };
  return swipeStep(start, end, start.page + scroll, selected);
}

test('deliberate horizontal movement goes one view in either direction', () => {
  assert.equal(swipe(-120, 18), 1);
  assert.equal(swipe(125, -20), -1);
  assert.equal(swipe(-260, 0), 1);
});

test('short, vertical and diagonal movements do not change views', () => {
  for (const [x, y] of [[0, 0], [49, 0], [-50, 1], [12, -130], [75, 80], [-90, -50]]) {
    assert.equal(swipe(x, y), 0);
  }
});

test('ordinary scrolling, cancelled touches and text selection take priority', () => {
  assert.equal(swipe(-125, 6, 15), 0);
  assert.equal(swipe(125, -5, 0, 'Мне никого не жаль.'), 0);
  assert.equal(swipeStep(null, { clientX: 0, clientY: 0 }, 0), 0);
});
