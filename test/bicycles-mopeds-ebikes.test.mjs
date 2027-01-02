// Unit tests for the bicycles-mopeds-ebikes course (packs/driving/courses/bicycles-mopeds-ebikes).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import course, { ITEMS } from '../packs/driving/courses/bicycles-mopeds-ebikes/index.js';
import { makeRng, nextPrompt } from '../src/drill.js';
import { newCard, review, introduce, needsIntro } from '../src/scheduler.js';
import { promptInfo, promptView, leaksInView } from './leak-rule.mjs';

const by = (id) => course.itemById(id);

test('facts: a bicycle is defined as human-power-only', () => {
  const item = by('bike-bicycle-definition');
  assert.match(item.options[item.correct], /A device propelled solely by human power/);
});

test('facts: a moped above 35 mph is treated as a motorcycle', () => {
  const item = by('bike-moped-definition');
  assert.equal(item.options[item.correct], 'It is treated as a motorcycle for that operation');
});

test('facts: Class 3 e-bikes are pedal-assist-only with a 28 mph cutoff', () => {
  const item = by('bike-ebike-three-classes');
  assert.match(item.options[item.correct], /cuts off at a higher 28 mph/);
});

test('facts: e-bikes are exempt from license/registration/title/insurance/plate rules', () => {
  const item = by('bike-ebike-no-license-needed');
  assert.match(item.options[item.correct], /Driver.s license, registration, title, insurance and license-plate requirements/);
});

test('facts: e-bikes must comply with CPSC 16 C.F.R. Part 1512', () => {
  const item = by('bike-ebike-cpsc-compliance');
  assert.match(item.options[item.correct], /16 C\.F\.R\. Part 1512/);
});

test('facts: an e-bike motor must disengage when pedaling stops or brakes apply', () => {
  const item = by('bike-ebike-motor-cutoff');
  assert.equal(item.options[item.correct], 'The motor must disengage or cease to function');
});

test('facts: local helmet ordinances only apply to riders 14 and under', () => {
  const item = by('bike-helmet-ordinance-age');
  assert.equal(item.options[item.correct], 'Only riders 14 years of age or younger');
});

test('facts: the carrying rule requires a free hand and caps rider count (with a secured-under-6 exception)', () => {
  const item = by('bike-carrying-rule');
  assert.match(item.options[item.correct], /no more riders than designed for \(with a secured-under-6 exception\)/);
});

test('the course module: required fields, unique item ids, an intro and grid label for every item', () => {
  assert.equal(course.id, 'bicycles-mopeds-ebikes');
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
  const src = readFileSync(new URL('../packs/driving/courses/bicycles-mopeds-ebikes/index.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /^\s*import\s/m);
});

test('400 drills from a fresh profile: teach before test, accepts its own solution, rejects a wrong one, no leaks', () => {
  const rng = makeRng(23);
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
