const { test } = require('node:test');
const assert = require('node:assert/strict');
const { measureTravel, frameAt, nextFrame } = require('../docs/camera.js');

test('long passages consume their full extra height before another shot', () => {
  for (const move of 'PIZHCB') {
    const fit = measureTravel(move, 690, 0, true);
    const tall = measureTravel(move, 690, 960, true);
    assert.ok(fit.arrival > 0 && fit.distance > fit.arrival);
    assert.equal(tall.arrival, fit.arrival);
    assert.ok(Math.abs(tall.distance - fit.distance - 960) < 1e-8);
    assert.ok(measureTravel(move, 690, 0, false).distance < fit.distance);
  }
});

test('scroll position alone selects a shot, in either direction and after a skip', () => {
  const frames = [0, 600, 2100, 2500].map((start, i) => ({
    start,
    overflow: i === 1 ? 960 : 0,
    arrival: 200,
  }));
  for (const [y, i, progress, continuation] of [
    [-20, 0, 0, 0],
    [599, 0, 1, 0],
    [600, 1, 0, 0],
    [650, 1, 0.25, 0],
    [800, 1, 1, 0],
    [850, 1, 1, 50],
    [2100, 2, 0, 0],
    [5000, 3, 1, 0],
    [2099, 1, 1, 960],
    [1472, 1, 1, 672],
    [200, 0, 1, 0],
  ]) {
    assert.deepEqual(frameAt(frames, y), { frame: frames[i], progress, continuation });
  }
});

test('the denial and reversal fit within a short scroll at the reported laptop size', () => {
  const { distance, arrival } = measureTravel('P', 786, 0, true);
  assert.ok(arrival < 210);
  assert.ok(distance < 410);
});

test('Next finishes a reveal and pages through a tall note before leaving it', () => {
  const frames = [
    { i: 0, id: 'a', start: 0, arrival: 1, overflow: 0 },
    { i: 1, id: 'b', start: 200, arrival: 100, move: 'P', overflow: 540, space: 360 },
    { i: 2, id: 'c', start: 990, arrival: 100, move: 'H', overflow: 0 },
  ];
  assert.deepEqual(nextFrame(frames, 5), { id: 'b' });
  assert.deepEqual(nextFrame(frames, 240), { id: 'b' });
  assert.deepEqual(nextFrame(frames, 300), { id: 'b', continuation: 270 });
  assert.deepEqual(nextFrame(frames, 570), { id: 'b', continuation: 540 });
  assert.deepEqual(nextFrame(frames, 830), { id: 'c' });
  assert.deepEqual(nextFrame(frames, 839.8), { id: 'c' });
  assert.deepEqual(nextFrame(frames, 1120), { id: 'combined' });
});
