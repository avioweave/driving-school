// Unit tests for the motorcycle-class-m course (packs/driving/courses/motorcycle-class-m).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import course, { ITEMS } from '../packs/driving/courses/motorcycle-class-m/index.js';
import { makeRng, nextPrompt } from '../src/drill.js';
import { newCard, review, introduce, needsIntro } from '../src/scheduler.js';
import { promptInfo, promptView, leaksInView } from './leak-rule.mjs';

const by = (id) => course.itemById(id);

test('facts: motorcycle driving is a classification on a license, not a separate card (\\u00a7 46.2-328)', () => {
  const item = by('motorcycle-classification');
  assert.match(item.options[item.correct], /classification\/endorsement added to the regular driver/);
});

test('facts: a special written + road test is required (\\u00a7 46.2-337)', () => {
  const item = by('special-exam-required');
  assert.match(item.options[item.correct], /special exam with written material and a road test/);
});

test('facts: two-wheel and three-wheel road tests are separate exams (\\u00a7 46.2-337)', () => {
  const item = by('separate-2-3-wheel-tests');
  assert.match(item.options[item.correct], /separate, distinct examinations/);
});

test('facts: failing the road test twice requires a rider training course (\\u00a7 46.2-337)', () => {
  const item = by('two-fail-rule');
  assert.match(item.options[item.correct], /licensed motorcycle rider safety training course/);
});

test('facts: a licensed training course can waive the exam (\\u00a7 46.2-337)', () => {
  const item = by('training-course-waiver');
  assert.match(item.options[item.correct], /Commissioner may waive/);
});

test('facts: helmets are required for every operator and passenger, all ages (\\u00a7 46.2-910)', () => {
  const item = by('helmet-universal');
  assert.match(item.options[item.correct], /Every operator and every passenger, regardless of age/);
});

test('facts: eye protection or a windshield is required (\\u00a7 46.2-910)', () => {
  const item = by('eye-protection');
  assert.match(item.options[item.correct], /windshield\/safety glass/);
});

test('facts: selling a non-compliant helmet for VA highway use is a Class 4 misdemeanor (\\u00a7 46.2-910)', () => {
  const item = by('illegal-helmet-sale');
  assert.equal(item.options[item.correct], 'A Class 4 misdemeanor');
});

test('facts: a passenger needs a motorcycle designed to carry more than one person (\\u00a7 46.2-909)', () => {
  const item = by('passenger-seat-design');
  assert.match(item.options[item.correct], /designed to carry more than one person/);
});

test('facts: the operator rides seated on the permanent seat (\\u00a7 46.2-909)', () => {
  const item = by('rider-seated-position');
  assert.equal(item.options[item.correct], 'Seated on the permanent seat');
});

test('the course module: required fields, unique item ids, an intro and grid label for every item', () => {
  assert.equal(course.id, 'motorcycle-class-m');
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
  const src = readFileSync(new URL('../packs/driving/courses/motorcycle-class-m/index.js', import.meta.url), 'utf8');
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
