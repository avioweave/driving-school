// Unit tests for the noncommercial-towing course (packs/driving/courses/noncommercial-towing).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import course, { ITEMS } from '../packs/driving/courses/noncommercial-towing/index.js';
import { makeRng, nextPrompt } from '../src/drill.js';
import { newCard, review, introduce, needsIntro } from '../src/scheduler.js';
import { promptInfo, promptView, leaksInView } from './leak-rule.mjs';

const by = (id) => course.itemById(id);

test('facts: Group A CMV needs both GCWR >= 26,001 lb AND towed unit GVWR > 10,000 lb (49 CFR 383.5)', () => {
  const item = by('cmv-group-a-math');
  assert.match(item.options[item.correct], /GCWR .* 26,001 lb AND the towed unit alone has GVWR > 10,000 lb/);
});

test('facts: GVWR rates one vehicle, GCWR rates the combination', () => {
  const item = by('gvwr-vs-gcwr');
  assert.match(item.options[item.correct], /GVWR rates one vehicle alone; GCWR rates the towing vehicle plus trailer together/);
});

test('facts: Virginia CDL law uses the federal weight thresholds regardless of commercial use (\\u00a7 46.2-341.4)', () => {
  const item = by('virginia-mirrors-federal');
  assert.match(item.options[item.correct], /whether or not the activity is commercial or for profit/);
});

test('facts: personal/recreational towing is excluded from the CMV definition, any weight (\\u00a7 46.2-341.4)', () => {
  const item = by('recreational-exclusion');
  assert.match(item.options[item.correct], /personal\/recreational use is explicitly excluded/);
});

test('facts: the farm exclusion requires every listed condition together (\\u00a7 46.2-341.4)', () => {
  const item = by('farm-exclusion');
  assert.match(item.options[item.correct], /Farmer-controlled, exclusively farm use/);
});

test('facts: the military exclusion is separate from the personal-use exclusion (\\u00a7 46.2-341.4)', () => {
  const item = by('military-exclusion');
  assert.match(item.options[item.correct], /No .* they are separate, independently listed exclusions/);
});

test('facts: trailer brakes are required starting at 3,000 lb gross weight (\\u00a7 46.2-1070)', () => {
  const item = by('trailer-brakes-3000lb');
  assert.equal(item.options[item.correct], '3,000 lb or more');
});

test('facts: the trailer brake exemptions are narrow, not a general personal-use pass (\\u00a7 46.2-1070)', () => {
  const item = by('trailer-brake-exemptions');
  assert.match(item.options[item.correct], /the exemptions are narrow/);
});

test('facts: combinations need a parking/emergency brake except motorcycles/autocycles (\\u00a7 46.2-1068)', () => {
  const item = by('parking-brake-combinations');
  assert.equal(item.options[item.correct], 'Only motorcycles and autocycles');
});

test('facts: crossing the CDL weight math and needing no CDL can both be true for personal use', () => {
  const item = by('why-this-matters');
  assert.match(item.options[item.correct], /the trailer brake rule still applies separately/);
});

test('the course module: required fields, unique item ids, an intro and grid label for every item', () => {
  assert.equal(course.id, 'noncommercial-towing');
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
  const src = readFileSync(new URL('../packs/driving/courses/noncommercial-towing/index.js', import.meta.url), 'utf8');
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
