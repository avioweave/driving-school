// Unit tests for the idp course (packs/driving/courses/idp).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import course, { ITEMS } from '../packs/driving/courses/idp/index.js';
import { makeRng, nextPrompt } from '../src/drill.js';
import { newCard, review, introduce, needsIntro } from '../src/scheduler.js';
import { promptInfo, promptView, leaksInView } from './leak-rule.mjs';

const by = (id) => course.itemById(id);

test('facts: an IDP translates a license, it is not a license itself', () => {
  const item = by('idp-translation-not-license');
  assert.match(item.options[item.correct], /Translates your driver.s license information into 10 languages; it is not a license itself/);
});

test('facts: it only works alongside a valid US driver\'s license, never alone', () => {
  const item = by('idp-must-accompany-license');
  assert.match(item.options[item.correct], /only issued and valid alongside a current U\.S\. driver.s license/);
});

test('facts: international recognition traces to the 1949 Geneva Convention on Road Traffic', () => {
  const item = by('idp-geneva-convention');
  assert.equal(item.options[item.correct], 'The 1949 Geneva Convention on Road Traffic');
});

test('facts: only two organizations are authorized to issue a US IDP (AAA and AATA)', () => {
  const item = by('idp-two-authorized-issuers');
  assert.match(item.options[item.correct], /AAA and the American Automobile Touring Alliance \(AATA\)/);
});

test('facts: AAA issues only to US license holders, not foreign-licensed visitors', () => {
  const item = by('idp-only-for-us-license-holders');
  assert.equal(item.options[item.correct], 'No \u2014 AAA issues IDPs only to holders of a valid U.S. driver\u2019s license');
});

test('facts: an IDP accompanying a US license can only be issued in the USA', () => {
  const item = by('idp-issued-in-usa-only');
  assert.match(item.options[item.correct], /an IDP accompanying a US license can only be issued in the USA/);
});

test('facts: an IDP cannot be issued more than six months ahead of the effective date', () => {
  const item = by('idp-six-month-advance-limit');
  assert.equal(item.options[item.correct], 'No more than six months in advance');
});

test('facts: Brazil requires an IADP instead for stays of 180+ days', () => {
  const item = by('idp-brazil-iadp-exception');
  assert.match(item.options[item.correct], /Brazil requires an IADP instead, specifically for stays of 180 days or longer/);
});

test('the course module: required fields, unique item ids, an intro and grid label for every item', () => {
  assert.equal(course.id, 'idp');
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
  const src = readFileSync(new URL('../packs/driving/courses/idp/index.js', import.meta.url), 'utf8');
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
