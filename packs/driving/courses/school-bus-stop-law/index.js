// Course: School bus stop law \u2014 when drivers must stop for a stopped
// school bus, the divided-highway exception, and the reckless-driving
// penalty for passing illegally. It imports nothing, so it can be copied
// as-is into another pack.
//
// Facts: Code of Virginia \u00a7 46.2-859 (passing a stopped school bus) and
// \u00a7\u00a7 46.2-1089/46.2-1090 (school bus markings and warning devices),
// fetched live. See docs/SOURCES.md.

export const ITEMS = [
  { id: 'must-stop-any-direction', group: 1, label: 'You must stop from ANY direction',
    text: 'When a school bus is stopped on a highway, private road or school driveway to take on or let off passengers, a driver approaching FROM ANY DIRECTION must stop and remain stopped until every passenger is clear of the road and the bus moves again.',
    question: 'From which direction(s) must a driver stop for a school bus that is stopped to load or unload passengers?',
    options: ['From any direction approaching the bus', 'Only drivers behind the bus', 'Only drivers coming toward the bus', 'Only on roads with a posted school zone sign'], correct: 0,
    detail: '\u00a7 46.2-859(A) requires a driver approaching "from any direction" to stop for a school bus stopped to load or unload passengers.' },

  { id: 'stay-stopped-until', group: 1, label: 'How long you must remain stopped',
    text: 'It is not enough to stop briefly. You must remain stopped until ALL passengers are clear of the highway, private road or school driveway, AND the bus has been put back into motion.',
    question: 'When are you legally allowed to move again after stopping for a school bus?',
    options: ['Only after all passengers are clear of the road AND the bus starts moving again', 'As soon as the stop arm starts to fold', 'As soon as you no longer see any child nearby', 'After waiting exactly 10 seconds, regardless of what you see'], correct: 0,
    detail: '\u00a7 46.2-859(A) requires staying stopped until all passengers are clear of the road and the bus itself is moving again \u2014 not just until the stop arm begins to retract.' },

  { id: 'violation-is-reckless', group: 1, label: 'The penalty for illegally passing a stopped bus',
    text: 'Illegally passing a stopped school bus in Virginia is not treated as an ordinary traffic ticket \u2014 it is classified as reckless driving, which can carry up to 12 months in jail and/or a fine of up to $2,500, plus possible license suspension or vehicle impoundment.',
    question: 'How does Virginia classify illegally passing a stopped school bus?',
    options: ['As reckless driving (up to 12 months in jail and/or up to a $2,500 fine)', 'As a simple parking violation', 'It is not actually illegal if no children are visible', 'As a civil matter with no criminal penalty at all'], correct: 0,
    detail: '\u00a7 46.2-859(A) states that violating the stop requirement is "guilty of reckless driving," which can mean up to 12 months in jail and/or up to a $2,500 fine, plus license suspension or impoundment.' },

  { id: 'divided-highway-exception', group: 2, label: 'The divided-highway exception',
    text: 'You do NOT have to stop if the bus is stopped on the OTHER roadway of a divided highway, an access road, or a driveway, when that other roadway is separated from yours by a physical barrier or an unpaved median \u2014 a painted centerline or turn lane alone does NOT count as that separation.',
    question: 'When does a driver NOT have to stop for a bus stopped on the opposite side of the road?',
    options: ['When a physical barrier or unpaved median \u2014 not just a painted line \u2014 separates the roadways', 'Whenever there is any center turn lane at all', 'Whenever the posted speed limit is over 45 mph', 'Never \u2014 this exception does not exist in Virginia law'], correct: 0,
    detail: '\u00a7 46.2-859(B)(1) requires an actual physical barrier or unpaved area, not merely a painted centerline or turn lane, to create the separated-roadway exception.' },

  { id: 'crossing-guard-exception', group: 2, label: 'The school-property crossing-guard exception',
    text: 'The stop requirement also does not apply when a bus is loading or unloading passengers onto property immediately adjacent to a school, if a law-enforcement officer or an authorized uniformed school crossing guard directs you to pass.',
    question: 'When can you legally pass a bus loading/unloading students right next to a school?',
    options: ['Only when directed to do so by a law-enforcement officer or an authorized crossing guard', 'Any time it is within 100 feet of a school building', 'Whenever the bus driver waves you past informally', 'Never, under any circumstance'], correct: 0,
    detail: '\u00a7 46.2-859(B)(2) limits this exception to when a law-enforcement officer or duly authorized uniformed school crossing guard directs a driver to pass.' },

  { id: 'bus-markings-required', group: 2, label: 'What makes a vehicle a legally recognized "school bus"',
    text: 'The stop law applies to buses painted yellow, with the words "School Bus" in black letters at least 8 inches high on the front and rear, equipped with the prescribed warning devices (alternating red flashing lights and an extendable stop arm).',
    question: 'What markings/equipment does a vehicle need to be treated as a "school bus" under the stop law?',
    options: ['Yellow paint, "School Bus" lettering at least 8 inches high, and the prescribed warning devices', 'Any van used to transport five or more children', 'A posted speed-limit sign on the rear bumper', 'Any vehicle with a yellow light on the roof'], correct: 0,
    detail: '\u00a7\u00a7 46.2-859(C) and 46.2-1089/46.2-1090 require yellow paint, 8-inch "School Bus" lettering, and the prescribed alternating red lights and stop arm for the law to apply.' },

  { id: 'amber-vs-red-lights', group: 3, label: 'Amber lights vs. red lights',
    text: 'A school bus uses two light stages: flashing AMBER (yellow) lights come on first, warning that the bus is about to stop \u2014 slow down and prepare to stop. Flashing RED lights with the extended stop arm mean the bus is actively loading or unloading \u2014 you must stop.',
    question: 'What does it mean when a school bus\u2019s flashing AMBER lights (not yet red) come on?',
    options: ['The bus is about to stop \u2014 slow down and prepare to stop', 'Nothing \u2014 amber lights have no legal meaning', 'It means the bus has finished and is leaving', 'It means you may now safely pass'], correct: 0,
    detail: 'Amber flashing lights are the bus\u2019s advance warning that it is about to stop; flashing red lights with the extended stop arm are the signal that you must actually stop.' },

  { id: 'stopped-without-lights', group: 3, label: 'A bus loading without its lights on',
    text: 'The stop requirement can still apply even if the warning lights are not yet activated, as long as the bus is actually stopped and loading or unloading passengers \u2014 a missing signal is not permission to treat the bus as clear to pass.',
    question: 'If a school bus is clearly loading or unloading students but its warning lights haven\u2019t activated yet, may you pass?',
    options: ['No \u2014 the stop requirement can still apply based on the bus actually loading/unloading', 'Yes, lights are the only thing that legally matters', 'Yes, but only if you honk first', 'Only trucks are exempt from this rule, not cars'], correct: 0,
    detail: 'Virginia DMV guidance stresses stopping when passengers are loading or unloading even if the lights are not yet flashing \u2014 a missing signal does not make passing safe or legal.' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const GROUP_NAME = { 1: 'The basic stop rule', 2: 'Exceptions', 3: 'Reading the bus\u2019s signals' };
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
  const svg = el('svg', { viewBox: '0 0 120 120', width: s, height: s, role: 'img', 'aria-label': 'An octagon stop-arm shape beside a bus body' });
  const color = GROUP_COLOR[scene.group] || '#9aa7ad';
  svg.append(el('rect', { x: 0, y: 0, width: 120, height: 120, fill: '#14110a' }));
  svg.append(el('rect', { x: 15, y: 35, width: 70, height: 45, rx: 6, fill: '#f2a900' }));
  svg.append(el('circle', { cx: 32, cy: 82, r: 7, fill: '#222' }));
  svg.append(el('circle', { cx: 70, cy: 82, r: 7, fill: '#222' }));
  const oct = [
    [95, 40], [103, 47], [103, 58], [95, 65], [85, 65], [77, 58], [77, 47], [85, 40]
  ].map((p) => p.join(',')).join(' ');
  svg.append(el('polygon', { points: oct, fill: color, stroke: '#0a0a0c', 'stroke-width': 2 }));
  container.append(svg);
}

export default {
  id: 'school-bus-stop-law',
  kind: 'visual',
  title: 'School bus stop law',
  summary: 'When you must stop for a stopped school bus, the divided-highway exception, and why passing illegally is reckless driving.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'School bus stop law', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'Code of Virginia \u00a7 46.2-859 \u2014 Passing a stopped school bus; prima facie evidence', url: 'https://law.lis.virginia.gov/vacode/title46.2/chapter8/section46.2-859/' },
    { title: 'Code of Virginia \u00a7 46.2-1089 \u2014 Paint and lettering on school bus', url: 'https://law.lis.virginia.gov/vacode/title46.2/chapter10/section46.2-1089/' },
    { title: 'Code of Virginia \u00a7 46.2-1090 \u2014 School bus warning devices', url: 'https://law.lis.virginia.gov/vacode/title46.2/chapter10/section46.2-1090/' },
    { title: 'Virginia DMV: School Bus Safety', url: 'https://www.dmv.virginia.gov/safety/programs/school-bus' }
  ]
};
