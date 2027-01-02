// Course: CDL endorsements \u2014 the single-letter codes (T, P, N, H, S, X)
// that get added to a CDL for specific vehicle types or cargo, which tests
// each one requires, and the extra federal security-screening rule behind
// the hazardous materials (H) endorsement. It imports nothing, so it can be
// copied as-is into another pack.
//
// Scope: federal minimum standards only (49 CFR Part 383, FMCSA). States can
// add their own rules on top; this course teaches the federal floor, not
// any one state's CDL manual.
//
// Facts: 49 CFR Part 383 (FMCSA), fetched live from eCFR \u2014 \u00a7 383.93
// (endorsements: descriptions and required tests), \u00a7 383.153 (the letter
// codes printed on the CDL document), \u00a7 383.141 (hazardous materials
// endorsement: TSA security threat assessment / TWIC, 5-year renewal cycle).
// See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'endorsement-t', group: 1, label: 'T: double/triple trailers',
    text: '49 CFR 383.153(a)(9)(i) assigns the letter T to the double/triple trailers endorsement \\u2014 needed to pull more than one trailer at once.',
    question: 'Under 49 CFR 383.153, which letter marks the double/triple trailers endorsement on a CDL?',
    options: ['T', 'P', 'N', 'X'], correct: 0,
    detail: '\\u00a7 383.153(a)(9)(i): T = double/triple trailers.' },

  { id: 'endorsement-p', group: 1, label: 'P: passenger vehicles',
    text: '49 CFR 383.153(a)(9)(ii) assigns the letter P to the passenger endorsement, required per 383.93(b)(2) to operate a CMV built to carry passengers (buses, vans built for the purpose).',
    question: 'Under 49 CFR 383.153, which letter marks the passenger vehicle endorsement?',
    options: ['P', 'S', 'N', 'T'], correct: 0,
    detail: '\\u00a7 383.153(a)(9)(ii): P = passenger. Required by \\u00a7 383.93(b)(2) for passenger-carrying CMVs.' },

  { id: 'endorsement-n', group: 1, label: 'N: tank vehicles',
    text: '49 CFR 383.153(a)(9)(iii) assigns the letter N to the tank vehicle endorsement, required per 383.93(b)(3) for CMVs built to carry liquid or gas in bulk.',
    question: 'Under 49 CFR 383.153, which letter marks the tank vehicle endorsement?',
    options: ['N', 'H', 'P', 'T'], correct: 0,
    detail: '\\u00a7 383.153(a)(9)(iii): N = tank vehicle. Required by \\u00a7 383.93(b)(3).' },

  { id: 'endorsement-h', group: 1, label: 'H: hazardous materials',
    text: '49 CFR 383.153(a)(9)(iv) assigns the letter H to the hazardous materials endorsement, required per 383.93(b)(4) to haul materials defined as hazardous under \\u00a7 383.5.',
    question: 'Under 49 CFR 383.153, which letter marks the hazardous materials endorsement?',
    options: ['H', 'N', 'X', 'S'], correct: 0,
    detail: '\\u00a7 383.153(a)(9)(iv): H = hazardous materials. Required by \\u00a7 383.93(b)(4) for materials defined as hazardous under \\u00a7 383.5.' },

  { id: 'endorsement-s', group: 1, label: 'S: school bus',
    text: '49 CFR 383.153(a)(9)(vi) assigns the letter S to the school bus endorsement, required per 383.93(b)(5) to drive a school bus.',
    question: 'Under 49 CFR 383.153, which letter marks the school bus endorsement?',
    options: ['S', 'P', 'T', 'H'], correct: 0,
    detail: '\\u00a7 383.153(a)(9)(vi): S = school bus. Required by \\u00a7 383.93(b)(5).' },

  { id: 'endorsement-x', group: 1, label: 'X: tank + hazmat combined',
    text: '49 CFR 383.153(a)(9)(v) assigns the letter X to a single combined endorsement standing in for both the tank vehicle (N) and hazardous materials (H) endorsements together \\u2014 it is not a separate vehicle category of its own.',
    question: 'Under 49 CFR 383.153, what does the X endorsement code represent?',
    options: ['A combination of the tank vehicle (N) and hazardous materials (H) endorsements', 'A new vehicle class beyond Groups A, B and C', 'Cross-border driving authority', 'An examiner-only test code, never printed on a CDL'], correct: 0,
    detail: '\\u00a7 383.153(a)(9)(v): X = tank vehicle endorsement combined with hazardous materials endorsement.' },

  { id: 'knowledge-only-endorsements', group: 2, label: 'Knowledge-test-only endorsements',
    text: '49 CFR 383.93(c) requires only a knowledge test (no skills/driving test) for three endorsements: double/triple trailers, tank vehicle, and hazardous materials.',
    question: 'Per 49 CFR 383.93(c), which of these endorsements requires only a knowledge test, no skills test?',
    options: ['Tank vehicle (N)', 'Passenger (P)', 'School bus (S)', 'All endorsements require a skills test'], correct: 0,
    detail: '\\u00a7 383.93(c)(1),(3),(4): double/triple trailers, tank vehicle, and hazardous materials each require a knowledge test only.' },

  { id: 'knowledge-and-skills-endorsements', group: 2, label: 'Knowledge-and-skills endorsements',
    text: '49 CFR 383.93(c) requires both a knowledge test and a driving skills test for two endorsements: passenger, and school bus \\u2014 the two endorsements that put passengers directly in the vehicle with the driver.',
    question: 'Per 49 CFR 383.93(c), which endorsements require BOTH a knowledge test and a skills test?',
    options: ['Passenger (P) and school bus (S)', 'Tank vehicle (N) and hazardous materials (H)', 'Double/triple trailers (T) only', 'None; all endorsements are knowledge-only'], correct: 0,
    detail: '\\u00a7 383.93(c)(2),(5): passenger and school bus each require a knowledge test AND a skills test.' },

  { id: 'h-tsa-threat-assessment', group: 3, label: 'H requires a federal security check',
    text: 'Per 49 CFR 383.141(b), a State may not issue, renew, upgrade or transfer a hazardous materials endorsement unless the Transportation Security Administration has determined the applicant does not pose a security risk, or the applicant already holds a valid TWIC (Transportation Worker Identification Credential).',
    question: 'Per 49 CFR 383.141(b), what must happen before a State may issue an H endorsement?',
    options: ['A TSA security threat assessment clears the applicant, or the applicant holds a valid TWIC', 'Nothing beyond the standard knowledge test', 'A state-level background check only, no federal involvement', 'A medical exam only'], correct: 0,
    detail: '\\u00a7 383.141(b): the State may not issue/renew/upgrade/transfer an H endorsement unless TSA clears the applicant as not posing a security risk, or the applicant holds a valid TWIC.' },

  { id: 'h-renewal-cycle', group: 3, label: 'H endorsement: 5-year renewal cycle',
    text: 'Per 49 CFR 383.141(d), every State must require hazardous materials endorsements to be renewed at least every 5 years, so holders repeat the TSA security screening on that same cycle.',
    question: 'Per 49 CFR 383.141(d), how often must a hazardous materials (H) endorsement be renewed at minimum?',
    options: ['At least every 5 years', 'Every year', 'Once, for the life of the CDL', 'Every 10 years'], correct: 0,
    detail: '\\u00a7 383.141(d): States must require H-endorsement renewal every 5 years or less, repeating the TSA security screening on that cycle.' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const GROUP_NAME = { 1: 'Endorsement letters', 2: 'What each test requires', 3: 'The H endorsement\\u2019s security rule' };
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
// renderScene draws a plain license-card badge: a rounded card outline with a
// colored endorsement chip sized/placed by group. No words on the drawing.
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
  const svg = el('svg', { viewBox: '0 0 120 120', width: s, height: s, role: 'img', 'aria-label': 'A license card with a colored endorsement chip' });
  const color = GROUP_COLOR[scene.group] || '#9aa7ad';
  svg.append(el('rect', { x: 0, y: 0, width: 120, height: 120, fill: '#111216' }));
  svg.append(el('rect', { x: 14, y: 36, width: 92, height: 56, rx: 6, fill: '#2c2f34', stroke: '#3a3f46', 'stroke-width': 2 }));
  svg.append(el('rect', { x: 22, y: 46, width: 22, height: 22, rx: 3, fill: '#3a3f46' }));
  svg.append(el('rect', { x: 52, y: 48, width: 42, height: 6, rx: 2, fill: '#3a3f46' }));
  svg.append(el('rect', { x: 52, y: 60, width: 30, height: 6, rx: 2, fill: '#3a3f46' }));
  svg.append(el('circle', { cx: 94, cy: 74, r: 8, fill: color }));
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'cdl-endorsements',
  kind: 'visual',
  title: 'CDL endorsements',
  summary: 'H, N, P, S, T and X: what each endorsement actually certifies, and why H requires a TSA background check.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'CDL endorsements', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
  autoLevel() { return this.levels[0]; },
  itemById: (id) => BY_ID.get(id) || null,
  gridLabel: (item) => ({ big: String(item.group), small: GROUP_NAME[item.group] }),
  intro(itemId) {
    const item = BY_ID.get(itemId);
    return { title: item.label, text: item.text, scene: { group: item.group }, answer: item.options[item.correct] };
  },
  renderScene,
  keysLine: 'Keys: 1-4 pick an answer \\u00b7 ?: show the answer \\u00b7 Esc: pause',
  sources: [
    { title: '49 CFR Part 383 \\u2014 Commercial Driver\\u2019s License Standards (FMCSA)', url: 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383' }
  ]
};
