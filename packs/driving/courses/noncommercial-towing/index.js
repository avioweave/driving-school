// Course: Noncommercial Class A/B and trailer towing — the weight math that
// defines a commercial motor vehicle (CMV) under federal and Virginia law,
// why towing a heavy personal trailer (RV, horse trailer, boat) usually
// needs NO commercial driver's license at all, and the separate trailer
// brake rule that applies regardless of CDL status. It imports nothing, so
// it can be copied as-is into another pack.
//
// Scope: federal floor (49 CFR 383.5) plus Virginia's own mirrored
// definition and exclusions (Code of Virginia Title 46.2, Chapter 3,
// Article 19 — Uniform Commercial Driver's License Act) and Virginia's
// separate equipment rule on trailer brakes (Title 46.2, Chapter 10,
// Article 9). This is the federal/Virginia floor, not every state's rule.
//
// Facts: fetched live — 49 CFR 383.5 via law.cornell.edu's e-CFR mirror
// (Cornell Legal Information Institute), and Code of Virginia §§ 46.2-341.4,
// 46.2-1068, 46.2-1070 via law.lis.virginia.gov (Virginia's official state
// law portal). See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'cmv-group-a-math', group: 1, label: 'The Group A combination threshold',
    text: '49 CFR \u00a7 383.5 defines a Group A commercial motor vehicle (CMV) as a combination with a gross combination weight rating (GCWR) of 26,001 lb or more, where the TOWED unit alone has a gross vehicle weight rating (GVWR) of more than 10,000 lb \u2014 both conditions together, not either one alone.',
    question: 'Per 49 CFR \u00a7 383.5, what makes a combination vehicle a Group A CMV?',
    options: ['GCWR \u2265 26,001 lb AND the towed unit alone has GVWR > 10,000 lb', 'Any trailer over 10,000 lb GVWR, regardless of the towing vehicle', 'Total combined weight over 10,000 lb', 'Any vehicle that can legally tow a trailer'], correct: 0,
    detail: '\u00a7 383.5: Group A = GCWR or GCW of 26,001 lb or more, inclusive of a towed unit with a GVWR or GVW of more than 10,000 lb \u2014 both parts of the test must be met.' },

  { id: 'gvwr-vs-gcwr', group: 1, label: 'GVWR is one vehicle; GCWR is the whole combination',
    text: 'Gross vehicle weight rating (GVWR) is the manufacturer\u2019s maximum weight for one vehicle alone; gross combination weight rating (GCWR) is the manufacturer\u2019s maximum weight for the towing vehicle plus trailer together \u2014 the CMV math in 49 CFR \u00a7 383.5 uses both numbers for different parts of the test.',
    question: 'What is the difference between GVWR and GCWR?',
    options: ['GVWR rates one vehicle alone; GCWR rates the towing vehicle plus trailer together', 'They are two names for the same number', 'GVWR only applies to trailers; GCWR only applies to trucks', 'GCWR is always exactly double the GVWR'], correct: 0,
    detail: 'GVWR = max weight of a single vehicle, set by its maker. GCWR = max weight of a towing vehicle and its trailer combined, also set by the maker \u2014 both feed the Group A CMV test.' },

  { id: 'virginia-mirrors-federal', group: 1, label: 'Virginia\u2019s own CDL law uses the same numbers',
    text: 'Code of Virginia \u00a7 46.2-341.4 defines \u201ccommercial motor vehicle\u201d for Virginia CDL purposes using the identical federal thresholds: 26,001 lb or more GVWR/GVW, or 26,001 lb or more GCWR/GCW inclusive of a towed vehicle over 10,000 lb \u2014 and applies \u201cwhether or not it is used in a commercial or profit-making activity.\u201d',
    question: 'Per Virginia Code \u00a7 46.2-341.4, does a vehicle have to be used commercially to meet the weight-based CMV definition?',
    options: ['No \u2014 the weight thresholds apply whether or not the activity is commercial or for profit', 'Yes, only paid/for-hire use counts toward the weight thresholds', 'Only government-owned vehicles meet the weight thresholds', 'Weight never matters in Virginia, only vehicle type'], correct: 0,
    detail: '\u00a7 46.2-341.4: the weight-based combination is \u201cconsidered a commercial motor vehicle whether or not it is used in a commercial or profit-making activity\u201d \u2014 the exclusions that follow are what actually carve out personal use.' },

  { id: 'recreational-exclusion', group: 2, label: 'Personal/recreational use is excluded outright',
    text: 'Code of Virginia \u00a7 46.2-341.4 excludes from the CMV definition \u201cany vehicle when used by an individual solely for his own personal purposes, such as personal recreational activities\u201d \u2014 meaning towing a heavy RV, horse trailer, or boat trailer for yourself does not require a CDL, no matter how much it weighs.',
    question: 'Per \u00a7 46.2-341.4, does towing a heavy RV or horse trailer purely for your own personal/recreational use require a CDL?',
    options: ['No \u2014 personal/recreational use is explicitly excluded from the CMV definition regardless of weight', 'Yes, once GCWR passes 26,001 lb, a CDL is always required', 'Only if the trailer itself is registered commercially', 'Only for trailers longer than 30 feet'], correct: 0,
    detail: '\u00a7 46.2-341.4, exclusion 1: \u201cAny vehicle when used by an individual solely for his own personal purposes, such as personal recreational activities\u201d is excluded from the commercial motor vehicle definition \u2014 no CDL, whatever the weight.' },

  { id: 'farm-exclusion', group: 2, label: 'A second, narrower farm exclusion',
    text: 'Code of Virginia \u00a7 46.2-341.4 separately excludes a farmer-controlled vehicle used exclusively for farm use to haul agricultural products, machinery, or supplies to or from a farm, not used by a common/contract carrier, and operated within 150 miles of the farm \u2014 narrower than the personal-use exclusion because every listed condition must hold.',
    question: 'Per \u00a7 46.2-341.4, what must ALL be true for the farm exclusion to apply?',
    options: ['Farmer-controlled, exclusively farm use, not a common/contract carrier, and within 150 miles of the farm', 'Only that the vehicle is painted like farm equipment', 'Only that it is used once a year for harvest', 'Only that the driver holds a learner\u2019s permit'], correct: 0,
    detail: '\u00a7 46.2-341.4, exclusion 2: every condition \u2014 farmer control, exclusive farm use, no common/contract carrier use, and the 150-mile radius \u2014 must hold together; missing any one loses the exclusion.' },

  { id: 'military-exclusion', group: 2, label: 'Military operation is its own exclusion',
    text: 'Code of Virginia \u00a7 46.2-341.4 also excludes vehicles operated for military purposes by active duty personnel, reservists, and national guard members (including full-time guard duty and guard military technicians) \u2014 a third, separate exclusion alongside the personal-use and farm exclusions.',
    question: 'Per \u00a7 46.2-341.4, is the military exclusion the same exclusion as the personal-recreational-use exclusion?',
    options: ['No \u2014 they are separate, independently listed exclusions in the same section', 'Yes, military duty counts as personal recreational use', 'No such military exclusion exists in Virginia law', 'The military exclusion only applies to retired personnel'], correct: 0,
    detail: '\u00a7 46.2-341.4 lists personal/recreational use, the farm exclusion, and the military exclusion as three distinct items \u2014 meeting any one of them is enough, but they are not interchangeable.' },

  { id: 'trailer-brakes-3000lb', group: 3, label: 'Trailer brakes kick in at 3,000 lb, regardless of CDL',
    text: 'Code of Virginia \u00a7 46.2-1070 requires any trailer, semitrailer, or towed vehicle with an actual gross weight of 3,000 lb or more to have brakes controlled by the towing vehicle\u2019s driver \u2014 this equipment rule applies even to a purely personal/recreational tow that is excluded from the CDL definition entirely.',
    question: 'Per \u00a7 46.2-1070, at what gross weight must a towed trailer have driver-controlled brakes in Virginia?',
    options: ['3,000 lb or more', '10,000 lb or more', '26,001 lb or more', 'Trailer brakes are never legally required in Virginia'], correct: 0,
    detail: '\u00a7 46.2-1070: a trailer/semitrailer/towed vehicle of 3,000 lb or more gross weight (vehicle plus load) must have brakes the towing driver can control \u2014 a much lower threshold than the CDL weight math, and it applies regardless of CDL status.' },

  { id: 'trailer-brake-exemptions', group: 3, label: 'Narrow exemptions from the trailer brake rule',
    text: 'Code of Virginia \u00a7 46.2-1070 exempts farm trailers hauling raw agricultural produce within the normal growing area, trailers exempt from registration, and vehicles being towed for repair, repossession, in an emergency, or by a tow truck with two wheels off the ground \u2014 narrow exceptions, not a general pass for heavy personal trailers.',
    question: 'Per \u00a7 46.2-1070, does towing your own heavy personal trailer (e.g. a horse trailer) for everyday use fall under one of the brake-rule exemptions?',
    options: ['No \u2014 the exemptions are narrow (farm produce hauling, repair/repossession/emergency tows, registration-exempt trailers), not personal use', 'Yes, all personal trailers are exempt from the brake rule', 'Yes, but only on weekends', 'Yes, if the trailer is under 30 feet long'], correct: 0,
    detail: '\u00a7 46.2-1070\u2019s exemptions are narrow and specific \u2014 farm produce hauling within the growing area, registration-exempt trailers, and repair/repossession/emergency/two-wheels-off-ground tow-truck moves. An everyday personal trailer over 3,000 lb still needs driver-controlled brakes.' },

  { id: 'parking-brake-combinations', group: 3, label: 'Combinations also need a working parking brake',
    text: 'Code of Virginia \u00a7 46.2-1068 requires every motor vehicle and combination of vehicles, except motorcycles and autocycles, to have emergency or parking brakes adequate to hold the vehicle on any grade it is driven on, under all loading conditions, on a surface free of snow/ice/loose material.',
    question: 'Per \u00a7 46.2-1068, which vehicles are excused from the parking/emergency brake requirement?',
    options: ['Only motorcycles and autocycles', 'All trailers under 3,000 lb', 'All recreational vehicles', 'Nothing is excused \u2014 the rule has no exceptions'], correct: 0,
    detail: '\u00a7 46.2-1068: every motor vehicle and combination, except motorcycles or autocycles, needs a parking/emergency brake adequate to hold it on any grade it is operated on.' },

  { id: 'why-this-matters', group: 1, label: 'Why the distinction matters in practice',
    text: 'A large personal tow rig (heavy pickup plus a big RV or livestock trailer) can easily cross the 26,001 lb GCWR / 10,000 lb towed-GVWR federal math \u2014 which would require a CDL for a commercial driver \u2014 while the same owner towing it purely for personal use stays CDL-free under \u00a7 46.2-341.4\u2019s exclusion, but still must meet the separate, much lower 3,000 lb trailer brake rule.',
    question: 'Can a heavy personal tow rig cross the federal CMV weight math and still need no CDL?',
    options: ['Yes \u2014 crossing the weight math only matters for CDL purposes if the use isn\u2019t personal/recreational; the trailer brake rule still applies separately', 'No \u2014 crossing the weight math always requires a CDL no matter the use', 'No \u2014 the weight math only applies to buses', 'Yes, and no other rule applies to it at all'], correct: 0,
    detail: 'The CDL weight math (49 CFR \u00a7 383.5 / \u00a7 46.2-341.4) and the trailer brake rule (\u00a7 46.2-1070) are separate legal questions: personal use can exit the CDL math entirely, but the equipment rule\u2019s own, lower 3,000 lb threshold still applies.' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const GROUP_NAME = { 1: 'The weight math', 2: 'Who\u2019s excluded', 3: 'Trailer brake rules' };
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
// renderScene draws a plain truck+trailer icon with a colored hitch/group chip.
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
  const svg = el('svg', { viewBox: '0 0 120 120', width: s, height: s, role: 'img', 'aria-label': 'A towing vehicle and trailer with a colored hitch link' });
  const color = GROUP_COLOR[scene.group] || '#9aa7ad';
  svg.append(el('rect', { x: 0, y: 0, width: 120, height: 120, fill: '#111216' }));
  svg.append(el('rect', { x: 14, y: 52, width: 34, height: 22, rx: 3, fill: '#2c2f34', stroke: '#3a3f46', 'stroke-width': 2 }));
  svg.append(el('rect', { x: 62, y: 46, width: 44, height: 28, rx: 3, fill: '#2c2f34', stroke: '#3a3f46', 'stroke-width': 2 }));
  svg.append(el('rect', { x: 46, y: 60, width: 18, height: 4, fill: color }));
  svg.append(el('circle', { cx: 26, cy: 76, r: 6, fill: '#3a3f46' }));
  svg.append(el('circle', { cx: 40, cy: 76, r: 6, fill: '#3a3f46' }));
  svg.append(el('circle', { cx: 76, cy: 76, r: 6, fill: '#3a3f46' }));
  svg.append(el('circle', { cx: 96, cy: 76, r: 6, fill: '#3a3f46' }));
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'noncommercial-towing',
  kind: 'visual',
  title: 'Noncommercial towing & Class A/B',
  summary: 'The federal/Virginia weight math (GCWR, towed-unit GVWR) that defines a commercial motor vehicle, the personal-use/farm/military exclusions that keep a heavy personal tow CDL-free, and the separate trailer brake rule that still applies.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Noncommercial towing & Class A/B', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: '49 CFR \u00a7 383.5 \u2014 Definitions (commercial motor vehicle, GVWR, GCWR)', url: 'https://www.law.cornell.edu/cfr/text/49/383.5' },
    { title: 'Code of Virginia \u00a7 46.2-341.4 \u2014 Definitions (CDL commercial motor vehicle and exclusions)', url: 'https://law.lis.virginia.gov/vacode/46.2-341.4/' },
    { title: 'Code of Virginia \u00a7 46.2-1068 \u2014 Emergency or parking brakes', url: 'https://law.lis.virginia.gov/vacode/46.2-1068/' },
    { title: 'Code of Virginia \u00a7 46.2-1070 \u2014 Brakes on trailers', url: 'https://law.lis.virginia.gov/vacode/46.2-1070/' }
  ]
};
