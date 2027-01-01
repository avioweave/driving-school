// Course: Work zone safety \u2014 Virginia's highway work-zone speed and moving
// violation penalties, and basic work-zone driving practice. It imports
// nothing, so it can be copied as-is into another pack.
//
// Facts: Code of Virginia \u00a7 46.2-878.1 (work-zone speed limits) and
// \u00a7 46.2-808.3 (moving violations in a work zone), fetched live. See
// docs/SOURCES.md.

export const ITEMS = [
  { id: 'workzone-defined', group: 1, label: 'What makes a "highway work zone" legally',
    text: 'Under Virginia law, a "highway work zone" is a construction or maintenance area on or beside a highway, marked by appropriate warning signs, and (for projects contracted on or after July 1, 2012) with attached flashing lights or other traffic control devices showing work is in progress.',
    question: 'What legally defines a "highway work zone" under Virginia law?',
    options: ['A construction/maintenance area marked by warning signs (and, for newer contracts, flashing lights/traffic control devices)', 'Any area where a single orange cone is visible', 'Any road under 25 mph', 'Only areas with a posted detour'], correct: 0,
    detail: '\u00a7 46.2-878.1 defines a highway work zone as a marked construction/maintenance area, with flashing lights or other traffic control devices required for contracts from July 1, 2012 onward.' },

  { id: 'workzone-speed-penalty', group: 1, label: 'Speeding in a work zone with workers present',
    text: 'Exceeding a work-zone-specific posted speed limit, when workers are present and the zone is properly marked with signs showing the limit and the penalty, is unlawful and punishable by a fine of not more than $500.',
    question: 'What is the maximum fine for speeding above a posted work-zone speed limit (workers present, properly marked)?',
    options: ['A fine of not more than $500', 'No fine, only a warning', 'A mandatory license suspension, no fine', 'A flat $50 fine regardless of speed'], correct: 0,
    detail: '\u00a7 46.2-878.1 caps the fine for exceeding a marked work-zone speed limit, with workers present, at not more than $500.' },

  { id: 'workzone-moving-violation-first', group: 1, label: 'Other moving violations in a work zone \u2014 first offense',
    text: 'Any moving violation (not just speeding) committed in a highway work zone, with workers present and the zone properly marked, carries its own fine: at least $300 for a first offense.',
    question: 'What is the MINIMUM fine for a first-offense moving violation (not the speed-limit law itself) inside a marked work zone with workers present?',
    options: ['At least $300', 'At least $3,000', 'No minimum, judge\u2019s full discretion', 'Exactly $30'], correct: 0,
    detail: '\u00a7 46.2-808.3 sets a minimum $300 fine for a first-offense moving violation inside a marked, worker-present highway work zone.' },

  { id: 'workzone-moving-violation-repeat', group: 2, label: 'Repeat moving violations in a work zone',
    text: 'A second or later work-zone moving violation carries a minimum $500 fine \u2014 and if that later offense happens within the same 12 months as any other moving violation committed in a work zone, the minimum fine rises to $750.',
    question: 'What is the minimum fine if a SECOND work-zone moving violation happens within 12 months of another one?',
    options: ['At least $750', 'At least $100', 'The same $300 as a first offense', 'There is no increased penalty for repeat offenses'], correct: 0,
    detail: '\u00a7 46.2-808.3 raises the minimum to $750 when a subsequent work-zone moving violation falls within the same 12-month period as another one.' },

  { id: 'workzone-double-fine-alt', group: 2, label: 'Work zones and reckless driving',
    text: 'The work-zone speed and moving-violation fines do not replace a reckless driving charge. If a driver\u2019s behavior in a work zone \u2014 beyond just speed \u2014 shows a reckless disregard for life, limb or property, they can still be prosecuted for reckless driving.',
    question: 'Does paying a work-zone speeding fine protect a driver from a separate reckless driving charge?',
    options: ['No \u2014 reckless driving can still be charged if the conduct shows reckless disregard for safety', 'Yes, the statutes are mutually exclusive in every case', 'Reckless driving charges are impossible inside a work zone', 'Only out-of-state drivers can be charged with reckless driving there'], correct: 0,
    detail: 'Both \u00a7 46.2-878.1 and \u00a7 46.2-808.3 explicitly preserve the ability to prosecute reckless driving separately when conduct in a work zone shows a reckless disregard for life, limb or property.' },

  { id: 'workzone-lane-shift', group: 2, label: 'Merging early for a lane closure',
    text: 'When you see work-zone signs announcing a lane closure ahead, merge into the open lane as early and smoothly as conditions allow, rather than waiting until the last moment \u2014 late, forced merges are a major cause of work-zone crashes.',
    question: 'What is the safer approach when you see advance signs for a work-zone lane closure?',
    options: ['Merge early and smoothly into the open lane, well before the closure', 'Wait until the very last second to merge, to save time', 'Speed up to pass other vehicles before the closure starts', 'Straddle both lanes until forced to choose'], correct: 0,
    detail: 'Merging early and smoothly reduces sudden braking and last-second lane changes, which are common causes of work-zone crashes.' },

  { id: 'workzone-extra-space', group: 3, label: 'Extra space and attention in a work zone',
    text: 'Work zones often narrow lanes, shift traffic patterns, and place workers and equipment close to moving traffic. Slow down, increase following distance, and stay alert for sudden stops or lane shifts that may not match your usual route.',
    question: 'Why should drivers give extra following distance and attention inside a work zone?',
    options: ['Lanes may narrow or shift, and workers/equipment are close to traffic \u2014 sudden stops are more likely', 'Work zones always have higher speed limits than normal', 'GPS automatically routes around all work zones', 'Work zones are only active at night'], correct: 0,
    detail: 'Narrowed or shifted lanes and nearby workers and equipment raise the chance of sudden stops, so extra space and attention reduce crash risk.' },

  { id: 'workzone-phone-penalty', group: 3, label: 'Handheld phone use inside a work zone',
    text: 'Virginia\u2019s handheld personal-communications-device law sets a higher, mandatory penalty specifically for violations that occur inside a highway work zone, on top of the general distracted-driving rules.',
    question: 'How does Virginia treat a handheld-phone violation that happens specifically inside a highway work zone?',
    options: ['It carries a mandatory, higher fine than the same violation elsewhere', 'It is completely exempt from the phone law inside work zones', 'It is treated exactly the same everywhere, no difference', 'Only commercial drivers face any penalty there'], correct: 0,
    detail: 'Under \u00a7 46.2-818.2(E), a handheld-device violation inside a highway work zone carries a mandatory $250 fine, regardless of whether it is a first offense.' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const GROUP_NAME = { 1: 'The law and the fines', 2: 'Repeat offenses and reckless driving', 3: 'Safer driving through a work zone' };
const GROUP_COLOR = { 1: '#2fb8c9', 2: '#f2a900', 3: '#4caf50' };

function shuffle(list, rng) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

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
  const svg = el('svg', { viewBox: '0 0 120 120', width: s, height: s, role: 'img', 'aria-label': 'A diamond-shaped work-zone warning sign' });
  const color = GROUP_COLOR[scene.group] || '#9aa7ad';
  svg.append(el('rect', { x: 0, y: 0, width: 120, height: 120, fill: '#14110a' }));
  svg.append(el('polygon', { points: '60,15 105,60 60,105 15,60', fill: color, stroke: '#0a0a0c', 'stroke-width': 3 }));
  svg.append(el('rect', { x: 52, y: 40, width: 16, height: 30, fill: '#14110a' }));
  svg.append(el('rect', { x: 52, y: 76, width: 16, height: 10, fill: '#14110a' }));
  container.append(svg);
}

export default {
  id: 'work-zone-safety',
  kind: 'visual',
  title: 'Work zone safety',
  summary: 'Virginia\u2019s work-zone speeding and moving-violation fines, why they rise for repeat offenses, and how to drive through a work zone safely.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Work zone safety', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'Code of Virginia \u00a7 46.2-878.1 \u2014 Maximum speed limits in highway work zones', url: 'https://law.lis.virginia.gov/vacode/title46.2/chapter8/section46.2-878.1/' },
    { title: 'Code of Virginia \u00a7 46.2-808.3 \u2014 Violations committed within a highway work zone', url: 'https://law.lis.virginia.gov/vacode/title46.2/chapter8/section46.2-808.3/' },
    { title: 'Code of Virginia \u00a7 46.2-818.2(E) \u2014 Work-zone handheld-device penalty', url: 'https://law.lis.virginia.gov/vacode/title46.2/chapter8/section46.2-818.2/' },
    { title: 'NHTSA/FHWA: Work zone safety', url: 'https://www.fhwa.dot.gov/workzones/' }
  ]
};
