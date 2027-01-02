// Unit tests for the chauffeur-livery course (packs/driving/courses/chauffeur-livery).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import course, { ITEMS } from '../packs/driving/courses/chauffeur-livery/index.js';
import { makeRng, nextPrompt } from '../src/drill.js';
import { newCard, review, introduce, needsIntro } from '../src/scheduler.js';
import { promptInfo, promptView, leaksInView } from './leak-rule.mjs';

const by = (id) => course.itemById(id);

test('facts: a TNC ride must be prearranged and matched through the digital platform (\\u00a7 46.2-2099.48(A))', () => {
  const item = by('tnc-prearranged-match');
  assert.match(item.options[item.correct], /Prearranged and matched to the passenger through the company.s digital platform/);
});

test('facts: fares run through the app, with only a narrow transit-paratransit exception (\\u00a7 46.2-2099.48(B))', () => {
  const item = by('tnc-cash-fare-ban');
  assert.match(item.options[item.correct], /fares must run through the digital platform, with only a narrow transit-paratransit exception/);
});

test('facts: a known violation means removal from the platform for at least a year (\\u00a7 46.2-2099.48(C))', () => {
  const item = by('tnc-partner-removal');
  assert.equal(item.options[item.correct], 'Remove the partner from its platform for at least one year');
});

test("facts: the baseline is age 21+ and a valid driver's license (\\u00a7 46.2-2099.49(A))", () => {
  const item = by('tnc-age-license-baseline');
  assert.equal(item.options[item.correct], 'The person is at least 21 years old and holds a valid driver\u2019s license');
});

test('facts: background checks must recur at least annually, not just at hiring (\\u00a7 46.2-2099.49(B))', () => {
  const item = by('tnc-annual-recheck');
  assert.equal(item.options[item.correct], 'Before authorization, and at least once every year after');
});

test('facts: the check must also cover the sex offender registries (\\u00a7 46.2-2099.49(B))', () => {
  const item = by('tnc-background-check-scope');
  assert.match(item.options[item.correct], /not listed on the state or the national sex offender registry/);
});

test('facts: a violent felony or sex-offender listing bars authorization with no time limit (\\u00a7 46.2-2099.49(C)(1)-(2))', () => {
  const item = by('tnc-violent-felony-permanent-bar');
  assert.match(item.options[item.correct], /No .* these two disqualifiers apply no matter how long ago, with no lookback window/);
});

test('facts: a 7-year lookback covers felonies, DUI-family offenses, and protective-order violations (\\u00a7 46.2-2099.49(C)(3),(5))', () => {
  const item = by('tnc-seven-year-lookback');
  assert.match(item.options[item.correct], /7 years for things like a DUI-family conviction/);
});

test('facts: a shorter 3-year lookback covers moving-record offenses (\\u00a7 46.2-2099.49(C)(4))', () => {
  const item = by('tnc-three-year-lookback');
  assert.match(item.options[item.correct], /Three or more moving violations, or refusing a chemical alcohol\/drug test/);
});

test('facts: a TNC must maintain and publish a zero-tolerance drug/alcohol policy (\\u00a7 46.2-2099.49(D))', () => {
  const item = by('tnc-zero-tolerance-policy');
  assert.equal(item.options[item.correct], 'A zero-tolerance policy on drug and alcohol use by TNC partners');
});

test('the course module: required fields, unique item ids, an intro and grid label for every item', () => {
  assert.equal(course.id, 'chauffeur-livery');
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
  const src = readFileSync(new URL('../packs/driving/courses/chauffeur-livery/index.js', import.meta.url), 'utf8');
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
