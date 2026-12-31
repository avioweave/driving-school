// Unit tests for the license-ladder course (packs/driving/courses/license-ladder):
// facts, the drill contract (teach before test, accepts its own solution,
// rejects a wrong one) and the "no question answers itself" rule.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import course, { ITEMS } from '../packs/driving/courses/license-ladder/index.js';
import { makeRng, nextPrompt } from '../src/drill.js';
import { newCard, review, introduce, needsIntro } from '../src/scheduler.js';
import { promptInfo, promptView, leaksInView } from './leak-rule.mjs';

const by = (id) => course.itemById(id);

test('facts: learner\u2019s permit minimum age is 15 years 6 months (\u00a7 46.2-335)', () => {
  assert.equal(by('permit-age').correct, 0);
  assert.match(by('permit-age').options[0], /15 years, 6 months/);
});

test('facts: the under-18 permit holding period is 9 months, the adult path is 60 days or driver ed (\u00a7 46.2-335.2)', () => {
  assert.match(by('permit-holding-period').options[by('permit-holding-period').correct], /9 months/);
  assert.match(by('standard-adult-path').options[by('standard-adult-path').correct], /60 days/);
});

test('facts: provisional passenger limit is 1 (family exempt), rising to 3 only under 3 named conditions after a year (\u00a7 46.2-334.01)', () => {
  const item = by('provisional-passengers');
  assert.match(item.options[item.correct], /school activities/);
  assert.match(item.options[item.correct], /emergency/);
});

test('facts: provisional restrictions expire automatically at 18, no retest (\u00a7 46.2-334.01(D))', () => {
  const item = by('provisional-graduate');
  assert.match(item.options[item.correct], /expire automatically at 18/);
});

test('facts: a restricted license is court/DMV-ordered after suspension, NOT a farm/hardship class \u2014 corrects the plan\u2019s original assumption', () => {
  const item = by('restricted-license');
  assert.equal(item.stage, 4);
  assert.match(item.options[item.correct], /after a license suspension\/revocation/);
  // the wrong option naming a farm-use class must exist and must NOT be the right answer (tests the correction)
  const farmOption = item.options.find((o) => /farm work/i.test(o));
  assert.ok(farmOption, 'a farm-license distractor option exists');
  assert.notEqual(item.options.indexOf(farmOption), item.correct, 'the farm-license option is wrong, not the real answer');
});

test('the course module: required fields, unique item ids, an intro and grid label for every item', () => {
  assert.equal(course.id, 'license-ladder');
  assert.ok(course.title && course.summary && course.items.length >= 8);
  const ids = course.items.map((i) => i.id);
  assert.equal(new Set(ids).size, ids.length, 'unique item ids');
  for (const item of course.items) {
    const intro = course.intro(item.id);
    assert.ok(intro.title && intro.text && intro.scene, `${item.id} intro`);
    const grid = course.gridLabel(item);
    assert.ok(grid.big && grid.small, `${item.id} grid label`);
  }
  assert.ok(course.sources.length >= 1);
});

test('the course imports nothing (copy it as-is into another pack)', () => {
  const src = readFileSync(new URL('../packs/driving/courses/license-ladder/index.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /^\s*import\s/m);
});

test('400 drills from a fresh profile: teach before test, accepts its own solution, rejects a wrong one, no leaks', () => {
  const rng = makeRng(7);
  const cards = {};
  let now = 1_800_000_000_000;
  const modes = new Set();
  for (let i = 0; i < 400; i++) {
    now += 2000;
    const p = nextPrompt(course, cards, { rng, now });
    const id = p.items[0];
    if (p.intro) { cards[id] = introduce(cards[id] || newCard(id), now); continue; }
    assert.ok(!needsIntro(cards[id]), 'teach before test');
    modes.add(p.answer.type);
    assert.equal(p.check(p.solution).correct, true, `${id} accepts its own solution`);
    const wrong = (p.solution + 1) % p.answer.options.length;
    assert.equal(p.check(wrong).correct, false, `${id} rejects a wrong answer`);
    const info = promptInfo(course, p);
    assert.deepEqual(leaksInView(info, promptView(p, info)), [], `${id}: no question answers itself`);
    cards[id] = review(cards[id], { correct: true, ms: 1500, now });
  }
  assert.deepEqual([...modes], ['choose']);
  assert.ok(ITEMS.every((it) => cards[it.id]), 'every item comes up over 400 drills');
});
