// Course: Motorcycle licensing in Virginia \\u2014 how a motorcycle
// classification is added to a driver's license, the special exam required,
// what happens after two failed road tests, and the equipment/passenger
// rules that apply once riding. It imports nothing, so it can be copied
// as-is into another pack.
//
// Scope: Virginia only (Code of Virginia Title 46.2). Other states license
// motorcycles differently (some issue a literal separate "Class M" card);
// this course teaches Virginia's own rule, not a generic national one.
//
// Facts: Code of Virginia Title 46.2, fetched live from law.lis.virginia.gov
// (Virginia's official state law portal) \\u2014 \\u00a7 46.2-328 (how a
// motorcycle classification attaches to a driver's license), \\u00a7 46.2-337
// (the special written + road test, and the two-fail rider-training rule),
// \\u00a7 46.2-910 (helmet and eye protection requirements, all ages), and
// \\u00a7 46.2-909 (passenger seating rules). See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'motorcycle-classification', group: 1, label: 'Classification, not a separate license',
    text: 'Code of Virginia \\u00a7 46.2-328 treats motorcycle driving as a classification/endorsement added to an ordinary driver\\u2019s license, not a separate license document \\u2014 Virginia has no standalone plastic \\u201cClass M\\u201d card.',
    question: 'Under Code of Virginia \\u00a7 46.2-328, how does Virginia license motorcycle driving?',
    options: ['As a classification/endorsement added to the regular driver\\u2019s license', 'As a separate standalone motorcycle-only license card', 'Only through a commercial CDL endorsement', 'Motorcycles require no licensing in Virginia'], correct: 0,
    detail: '\\u00a7 46.2-328: every license contains the appropriate classifications/endorsements where applicable, including motorcycle \\u2014 one license document, not a separate card.' },

  { id: 'special-exam-required', group: 1, label: 'Special written + road test required',
    text: 'Code of Virginia \\u00a7 46.2-337 bars driving a motorcycle on a Virginia highway until the driver has passed a special examination with written material and a road test, beyond the standard license exam.',
    question: 'Per \\u00a7 46.2-337, what must happen before driving a motorcycle on a Virginia highway?',
    options: ['Passing a special exam with written material and a road test', 'Nothing beyond the regular passenger-car license', 'Only a vision screening', 'Only proof of motorcycle insurance'], correct: 0,
    detail: '\\u00a7 46.2-337: no person may drive a motorcycle on a Virginia highway without passing the special examination (written material and road test).' },

  { id: 'separate-2-3-wheel-tests', group: 1, label: 'Two-wheel and three-wheel tests differ',
    text: 'Code of Virginia \\u00a7 46.2-337 requires the road test for two-wheeled motorcycles and the road test for three-wheeled motorcycles to be separate, distinct examinations, each emphasizing the skills that type of vehicle needs.',
    question: 'Per \\u00a7 46.2-337, are the two-wheel and three-wheel motorcycle road tests the same exam?',
    options: ['No \\u2014 they are separate, distinct examinations', 'Yes, identical for both vehicle types', 'Only the written portion differs', 'Three-wheeled motorcycles are exempt from any road test'], correct: 0,
    detail: '\\u00a7 46.2-337: the road test for two-wheeled motorcycles and the road test for three-wheeled motorcycles shall be separate and distinct examinations.' },

  { id: 'two-fail-rule', group: 2, label: 'Fail the road test twice: training required',
    text: 'Code of Virginia \\u00a7 46.2-337 says a person who fails the motorcycle road test twice is not eligible for the classification again until completing a motorcycle rider safety training course from a Virginia-licensed provider.',
    question: 'Per \\u00a7 46.2-337, what happens after failing the motorcycle road test two times?',
    options: ['Must complete a licensed motorcycle rider safety training course before trying again', 'Automatically issued a learner-only permit', 'A 30-day waiting period, then retest with no other requirement', 'Permanently barred from a motorcycle classification'], correct: 0,
    detail: '\\u00a7 46.2-337: no person who fails the road test portion twice is eligible for the classification until completing a rider safety training course offered by a provider licensed under Article 23 of Chapter 10.' },

  { id: 'training-course-waiver', group: 2, label: 'Training course can waive the exam',
    text: 'Code of Virginia \\u00a7 46.2-337 lets the Commissioner waive the written material, the road test, or both, if the applicant already completed a licensed motorcycle rider safety training course demonstrating the same proficiency.',
    question: 'Per \\u00a7 46.2-337, can completing a licensed rider training course replace the special exam?',
    options: ['Yes \\u2014 the Commissioner may waive the written and/or road test for a graduate of a licensed course', 'No, the special exam can never be waived', 'Only the road test can ever be waived, never the written test', 'Only for three-wheeled motorcycles'], correct: 0,
    detail: '\\u00a7 46.2-337: if satisfied a rider safety training course graduate has demonstrated the same proficiency, the Commissioner may waive the written material or road test portion, or both.' },

  { id: 'helmet-universal', group: 3, label: 'Helmets: every rider, every age',
    text: 'Code of Virginia \\u00a7 46.2-910(A) requires every motorcycle/autocycle operator AND any passenger to wear a protective helmet meeting Snell/ANSI (or equivalent) standards \\u2014 Virginia\\u2019s helmet law applies to all ages, unlike states that only require it under a certain age.',
    question: 'Per \\u00a7 46.2-910, who in Virginia must wear a protective helmet while on a motorcycle?',
    options: ['Every operator and every passenger, regardless of age', 'Only riders under 21', 'Only the operator, never a passenger', 'Helmets are optional for everyone in Virginia'], correct: 0,
    detail: '\\u00a7 46.2-910(A): operators and any passengers on a motorcycle or autocycle shall wear protective helmets \\u2014 a universal law with no age exemption.' },

  { id: 'eye-protection', group: 3, label: 'Eye protection or a windshield',
    text: 'Code of Virginia \\u00a7 46.2-910(A) also requires every motorcycle/autocycle operator to wear a face shield, safety glasses, or goggles, OR have the vehicle equipped with safety glass or a windshield, at all times while operating.',
    question: 'Per \\u00a7 46.2-910, what satisfies the eye-protection requirement for a motorcycle operator?',
    options: ['A face shield, safety glasses or goggles, OR a windshield/safety glass on the vehicle', 'Sunglasses of any kind always qualify', 'Nothing \\u2014 eye protection is optional in Virginia', 'Only a full-face helmet visor qualifies, nothing else'], correct: 0,
    detail: '\\u00a7 46.2-910(A): the operator must wear a face shield/safety glasses/goggles or have the motorcycle equipped with safety glass or a windshield, at all times while operating.' },

  { id: 'illegal-helmet-sale', group: 3, label: 'Selling a non-compliant helmet is a crime',
    text: 'Code of Virginia \\u00a7 46.2-910(B) makes it unlawful to sell or offer for sale, for Virginia highway use, a protective helmet that fails to meet the required safety standard; violating this is a Class 4 misdemeanor.',
    question: 'Per \\u00a7 46.2-910(B), what is the penalty for selling a non-compliant motorcycle helmet for highway use in Virginia?',
    options: ['A Class 4 misdemeanor', 'No penalty \\u2014 it is only a recommendation', 'A felony', 'A civil fine only, set by the buyer\\u2019s locality'], correct: 0,
    detail: '\\u00a7 46.2-910(B): selling or offering for sale, for highway use in Virginia, a helmet that fails the required standard is a Class 4 misdemeanor.' },

  { id: 'passenger-seat-design', group: 3, label: 'Passengers need a vehicle designed for it',
    text: 'Code of Virginia \\u00a7 46.2-909 says an operator may not carry a passenger unless the motorcycle is designed to carry more than one person, in which case the passenger rides on a two-person seat or a separate seat firmly attached behind or beside the operator\\u2019s seat, with a footrest.',
    question: 'Per \\u00a7 46.2-909, when may a motorcycle operator carry a passenger?',
    options: ['Only if the motorcycle is designed to carry more than one person, with a proper seat and footrest', 'Any motorcycle may carry a passenger on the gas tank or fenders', 'Passengers are never allowed on motorcycles in Virginia', 'Only if the passenger wears a helmet, regardless of seat design'], correct: 0,
    detail: '\\u00a7 46.2-909: a passenger may ride only if the motorcycle is designed for more than one person, on a two-person seat or a separate attached seat, which must include a footrest.' },

  { id: 'rider-seated-position', group: 3, label: 'Ride seated, not standing',
    text: 'Code of Virginia \\u00a7 46.2-909 requires a motorcycle operator (excluding three-wheeled vehicles) to ride only on the permanent seat, standing on the footpegs only as long as safety requires and no longer.',
    question: 'Per \\u00a7 46.2-909, how must a two-wheeled motorcycle operator ride, other than briefly for safety?',
    options: ['Seated on the permanent seat', 'Standing on the footpegs at all times', 'Either position, operator\\u2019s choice, at all times', 'Kneeling on the seat is permitted for any duration'], correct: 0,
    detail: '\\u00a7 46.2-909: the operator shall ride only upon the permanent seat, unless safety dictates standing on both footpegs for no longer than necessary.' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const GROUP_NAME = { 1: 'Licensing mechanism', 2: 'After a failed road test', 3: 'Equipment and passenger rules' };
const GROUP_COLOR = { 1: '#2fb8c9', 2: '#f2a900', 3: '#e0544a' };

function shuffle(list, rng) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---- prompts ----------------------------------------------------------------
function factPrompt(item, rng) {
  const order = shuffle(item.options.map((_, i) => i), rng);
  const options = order.map((i) => ({ label: item.options[i] }));
  const right = order.indexOf(item.correct);
  return {
    items: [item.id], label: item.label, topic: GROUP_NAME[item.group],
    question: item.question, hint: 'Press 1-4.',
    scene: { group: item.group }, answer: { type: 'choose', options },
    text: item.options[item.correct], solution: right,
    check: (i) => ({ correct: i === right, expected: right, detail: item.detail })
  };
}

function makePrompt(item, rng) { return factPrompt(item, rng); }

// ---- drawing ----------------------------------------------------------------
// renderScene draws a plain helmet icon with a colored visor/group chip.
// No words on the drawing.
const SVG = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}) {
  const n = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 120 120', width: s, height: s, role: 'img', 'aria-label': 'A motorcycle helmet with a colored visor' });
  const color = GROUP_COLOR[scene.group] || '#9aa7ad';
  svg.append(el('rect', { x: 0, y: 0, width: 120, height: 120, fill: '#111216' }));
  svg.append(el('circle', { cx: 60, cy: 58, r: 34, fill: '#2c2f34', stroke: '#3a3f46', 'stroke-width': 2 }));
  svg.append(el('path', { d: 'M 28 60 A 32 32 0 0 0 92 60 L 92 72 A 32 32 0 0 1 28 72 Z', fill: color }));
  svg.append(el('rect', { x: 52, y: 90, width: 16, height: 10, rx: 3, fill: '#3a3f46' }));
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'motorcycle-class-m',
  kind: 'visual',
  title: 'Motorcycle (Class M)',
  summary: 'How Virginia licenses a motorcycle, the special exam, the two-fail training rule, and the helmet/passenger rules that apply once riding.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Motorcycle (Class M)', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
  autoLevel() { return this.levels[0]; },
  itemById: (id) => BY_ID.get(id) || null,
  gridLabel: (item) => ({ big: String(item.group), small: GROUP_NAME[item.group] }),
  intro(itemId) {
    const item = BY_ID.get(itemId);
    return { title: item.label, text: item.text, scene: { group: item.group }, answer: item.options[item.correct] };
  },
  renderScene,
  keysLine: 'Keys: 1-4 pick an answer \\\\u00b7 ?: show the answer \\\\u00b7 Esc: pause',
  sources: [
    { title: 'Code of Virginia \\\\u00a7 46.2-328 \\\\u2014 Endorsements, classifications, and restrictions', url: 'https://law.lis.virginia.gov/vacode/46.2-328/' },
    { title: 'Code of Virginia \\\\u00a7 46.2-337 \\\\u2014 Examination and road test required for license to operate motorcycle', url: 'https://law.lis.virginia.gov/vacode/46.2-337/' },
    { title: 'Code of Virginia \\\\u00a7 46.2-910 \\\\u2014 Motorcycle and autocycle operators to wear helmets, etc.', url: 'https://law.lis.virginia.gov/vacode/46.2-910/' },
    { title: 'Code of Virginia \\\\u00a7 46.2-909 \\\\u2014 Riding on motorcycles, generally', url: 'https://law.lis.virginia.gov/vacode/46.2-909/' }
  ]
};
