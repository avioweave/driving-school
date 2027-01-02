// Course: Commercial Driver's License (CDL) basics \u2014 the three vehicle
// groups (A, B, C), the knowledge/skills test structure, and the commercial
// learner's permit (CLP) that comes before the CDL itself. It imports
// nothing, so it can be copied as-is into another pack.
//
// Scope: federal minimum standards only (49 CFR Part 383, FMCSA). States can
// add their own rules on top; this course teaches the federal floor, not
// any one state's CDL manual.
//
// Facts: 49 CFR Part 383 (FMCSA), fetched live from eCFR \u2014 \u00a7 383.5
// (definitions), \u00a7 383.21 (single-license rule), \u00a7 383.25 (commercial
// learner's permit), \u00a7 383.91 (vehicle groups), \u00a7 383.93 (endorsements,
// general), \u00a7 383.111 (required knowledge), \u00a7 383.113 (required skills).
// See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'group-a-combination', group: 1, label: 'Group A: combination vehicle',
    text: '49 CFR 383.91 defines a Group A CDL as any combination of vehicles with a gross combination weight rating (GCWR) of 26,001 pounds or more, provided the towed unit\u2019s own GVWR is more than 10,000 pounds. A typical example is a tractor-trailer.',
    question: 'Under 49 CFR 383.91, what makes a combination of vehicles require a Group A CDL?',
    options: ['GCWR \u2265 26,001 lb, with the towed unit\u2019s GVWR over 10,000 lb', 'Any trailer at all, regardless of weight', 'Carrying 16 or more passengers', 'Carrying placarded hazardous materials only'], correct: 0,
    detail: 'Group A (combination vehicle): GCWR of 26,001 lb or more, towing a unit whose own GVWR exceeds 10,000 lb \u2014 49 CFR 383.91(a)(1).' },

  { id: 'group-b-straight', group: 1, label: 'Group B: heavy straight vehicle',
    text: 'A Group B CDL covers any single vehicle with a gross vehicle weight rating (GVWR) of 26,001 pounds or more \u2014 or that same vehicle towing something no heavier than 10,000 pounds GVWR. Straight trucks, dump trucks and city transit buses are common Group B vehicles.',
    question: 'Under 49 CFR 383.91, what defines a Group B (heavy straight vehicle) CDL?',
    options: ['A single vehicle with GVWR \u2265 26,001 lb (towing \u2264 10,000 lb GVWR if anything)', 'Any vehicle towing a trailer over 10,000 lb GVWR', 'Any vehicle designed for 16+ passengers', 'A vehicle under 26,001 lb used for hazmat'], correct: 0,
    detail: 'Group B (heavy straight vehicle): a single vehicle \u2265 26,001 lb GVWR, optionally towing a unit \u2264 10,000 lb GVWR \u2014 49 CFR 383.91(a)(2).' },

  { id: 'group-c-small', group: 1, label: 'Group C: small vehicle',
    text: 'Group C catches vehicles that don\u2019t meet the Group A or B weight thresholds but still need a CDL for another reason: they\u2019re designed to carry 16 or more passengers including the driver, or they\u2019re used to transport hazardous materials that require placarding.',
    question: 'Under 49 CFR 383.91, when does a vehicle under the Group A/B weight thresholds still need a Group C CDL?',
    options: ['If it\u2019s designed for 16+ passengers (incl. driver), or carries placarded hazmat', 'If it has more than two axles', 'If it\u2019s towing any trailer at all', 'If it\u2019s driven more than 100 miles from home'], correct: 0,
    detail: 'Group C (small vehicle): under the A/B weight thresholds, but designed to transport 16+ passengers including the driver, or used to transport hazardous materials as defined in \u00a7 383.5 \u2014 49 CFR 383.91(a)(3).' },

  { id: 'knowledge-20-areas', group: 2, label: 'The knowledge test\u2019s scope',
    text: 'Per 49 CFR 383.111, every CMV operator must be tested on knowledge across 20 general areas \u2014 things like safe-operations regulations, vehicle control systems, basic control maneuvers, shifting, backing, visual search, communication and speed management, not just traffic law.',
    question: 'Per 49 CFR 383.111, how many general knowledge areas must every CMV operator be tested on?',
    options: ['20', '5', '50', 'There is no fixed number'], correct: 0,
    detail: '\u00a7 383.111(a) lists 20 general knowledge areas every CMV operator must know, covering far more than traffic law \u2014 vehicle systems, basic maneuvers, shifting, backing, visual search, communication and speed management among them.' },

  { id: 'pretrip-inspection-skill', group: 2, label: 'Pre-trip vehicle inspection skills',
    text: 'The skills test isn\u2019t just driving. Under 49 CFR 383.113(a), applicants must demonstrate pre-trip inspection skills \u2014 identifying each safety-related part (engine compartment, steering, suspension, brakes, wheels, etc.) and explaining what to check to confirm it\u2019s safe to operate.',
    question: 'Under 49 CFR 383.113(a), what must an applicant demonstrate before the driving portion of the skills test?',
    options: ['A pre-trip inspection: identify safety-related parts and what to check on each', 'Nothing; the skills test is driving only', 'A written-only inspection checklist, no vehicle walkaround', 'Only the brake system, nothing else on the vehicle'], correct: 0,
    detail: '\u00a7 383.113(a) requires applicants to identify each safety-related part of the vehicle (engine compartment, steering, suspension, brakes, wheels, and more) and explain what needs inspecting to confirm safe operating condition.' },

  { id: 'basic-control-skills', group: 2, label: 'Basic vehicle control skills',
    text: 'Beyond the pre-trip inspection, 49 CFR 383.113(b) requires demonstrated basic control skills: starting and stopping smoothly, backing in a straight line and on a curved path, turning without off-tracking problems, and shifting correctly for speed and road conditions.',
    question: 'Which of these is one of the basic vehicle control skills required by 49 CFR 383.113(b)?',
    options: ['Backing the vehicle in a straight line and checking clearance', 'Passing a written-only test with no vehicle present', 'Operating only in a simulator, with no on-street driving ever', 'Memorizing the vehicle\u2019s owner\u2019s manual'], correct: 0,
    detail: '\u00a7 383.113(b) lists basic control skills including starting/stopping smoothly, backing in a straight line and on a curved path, turning without off-tracking problems, and shifting appropriately for speed and conditions.' },

  { id: 'clp-precondition', group: 3, label: 'The CLP comes before the CDL',
    text: 'You can\u2019t go straight to a CDL skills test. Per 49 CFR 383.25(d)\u2013(e), issuance of a commercial learner\u2019s permit (CLP) is a precondition to a first CDL (and to any upgrade requiring a new skills test), and the CLP holder isn\u2019t eligible to take the CDL skills test until at least 14 days after the CLP was issued.',
    question: 'Per 49 CFR 383.25, how soon after getting a CLP can you take the CDL skills test?',
    options: ['Not before 14 days after the CLP was issued', 'Immediately, the same day', 'Only after holding the CLP for a full year', 'There is no minimum wait'], correct: 0,
    detail: 'The CLP is a precondition to a first CDL (or an upgrade needing a new skills test), and \u00a7 383.25(e) bars taking the skills test in the first 14 days after the CLP is issued.' },

  { id: 'single-license-rule', group: 3, label: 'Only one driver\u2019s license at a time',
    text: '49 CFR 383.21 is short and absolute: no person who operates a CMV may, at any time, hold more than one driver\u2019s license. Holding a CLP or CDL from one state while also holding any other driver\u2019s license elsewhere violates this rule.',
    question: 'Under 49 CFR 383.21, how many driver\u2019s licenses may a person who operates a CMV hold at one time?',
    options: ['Only one, ever', 'Up to two, one commercial and one personal', 'As many as the states involved allow', 'Unlimited, as long as none are suspended'], correct: 0,
    detail: '\u00a7 383.21: \u201cNo person who operates a commercial motor vehicle shall at any time have more than one driver\u2019s license.\u201d' },

  { id: 'clp-endorsement-limit', group: 3, label: 'What a CLP can (and can\u2019t) carry',
    text: 'A commercial learner\u2019s permit isn\u2019t a lightweight CDL. Per 49 CFR 383.93(a)(2), the only endorsements a CLP may ever carry are Passenger (P), School bus (S) and Tank vehicle (N); every other federal endorsement is prohibited on a CLP.',
    question: 'Per 49 CFR 383.93(a)(2), which endorsements may a CLP (commercial learner\u2019s permit) carry?',
    options: ['Only Passenger (P), School bus (S) and Tank vehicle (N)', 'Any CDL endorsement at all', 'Only the Hazmat (H) endorsement', 'None; a CLP can never carry an endorsement'], correct: 0,
    detail: 'A CLP may only carry the P, S and N endorsements; \u00a7 383.93(a)(2)(iii) flatly prohibits all other federal endorsements on a CLP.' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const GROUP_NAME = { 1: 'Vehicle groups', 2: 'Knowledge and skills tests', 3: 'Rules around the CDL' };
const GROUP_COLOR = { 1: '#2fb8c9', 2: '#f2a900', 3: '#4caf50' };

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
// renderScene draws a plain truck-cab badge: a boxy cab-and-trailer outline
// with a colored class badge sized/placed by group. No words on the drawing.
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
  const svg = el('svg', { viewBox: '0 0 120 120', width: s, height: s, role: 'img', 'aria-label': 'A truck cab with a colored class badge' });
  const color = GROUP_COLOR[scene.group] || '#9aa7ad';
  svg.append(el('rect', { x: 0, y: 0, width: 120, height: 120, fill: '#111216' }));
  svg.append(el('rect', { x: 0, y: 95, width: 120, height: 25, fill: '#1c1d21' }));
  svg.append(el('rect', { x: 20, y: 50, width: 24, height: 30, rx: 3, fill: '#3a3f46' }));
  svg.append(el('rect', { x: 46, y: 62, width: 54, height: 18, rx: 2, fill: '#2c2f34' }));
  svg.append(el('circle', { cx: 32, cy: 88, r: 6, fill: '#0a0a0c' }));
  svg.append(el('circle', { cx: 86, cy: 88, r: 6, fill: '#0a0a0c' }));
  svg.append(el('circle', { cx: 60, cy: 40, r: 6, fill: color }));
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'cdl-basics',
  kind: 'visual',
  title: 'Commercial Driver\u2019s License (CDL) basics',
  summary: 'Class A, B and C: the weight and passenger thresholds that decide which CDL class you need, and the knowledge/skills test structure.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'CDL basics', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
  autoLevel() { return this.levels[0]; },
  itemById: (id) => BY_ID.get(id) || null,
  gridLabel: (item) => ({ big: String(item.group), small: GROUP_NAME[item.group] }),
  intro(itemId) {
    const item = BY_ID.get(itemId);
    return { title: item.label, text: item.text, scene: { group: item.group }, answer: item.options[item.correct] };
  },
  renderScene,
  keysLine: 'Keys: 1-4 pick an answer \u00b7 ?: show the answer \u00b7 Esc: pause',
  sources: [
    { title: '49 CFR Part 383 \u2014 Commercial Driver\u2019s License Standards (FMCSA)', url: 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383' }
  ]
};
