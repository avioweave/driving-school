// Course: Distracted driving awareness \u2014 Virginia's handheld phone ban,
// what counts as "holding" a device, penalties, and the work-zone penalty.
// It imports nothing, so it can be copied as-is into another pack.
//
// Facts: Code of Virginia \u00a7 46.2-818.2 (handheld personal communications
// devices) and the Virginia DMV's public distracted-driving page, fetched
// live. See docs/SOURCES.md.

export const ITEMS = [
  { id: 'handheld-ban-all-drivers', group: 1, label: 'Virginia bans holding a phone while driving \u2014 for everyone',
    text: 'Since a law effective January 1, 2021, it is unlawful for ANY driver in Virginia to hold a handheld personal communications device while driving a moving motor vehicle on the highways. This applies to all drivers, not just teens or new drivers.',
    question: 'Who does Virginia\u2019s handheld-device ban (\u00a7 46.2-818.2) apply to?',
    options: ['Every driver of a moving vehicle, regardless of age or experience', 'Only drivers under 18', 'Only commercial truck drivers', 'Only drivers with a learner\u2019s permit'], correct: 0,
    detail: 'Code of Virginia \u00a7 46.2-818.2 makes it unlawful for ANY person driving a moving motor vehicle on Virginia highways to hold a handheld personal communications device \u2014 no age carve-out.' },

  { id: 'handheld-ban-exceptions', group: 1, label: 'Exceptions to the handheld ban',
    text: 'The handheld ban does not apply to: emergency-vehicle operators on duty, a driver who is lawfully parked or stopped, someone using the device to report an emergency, amateur or citizens band (CB) radio use, and certain VDOT safety/incident-management vehicle operators on duty.',
    question: 'Which of these IS a listed exception to Virginia\u2019s handheld-device ban?',
    options: ['A driver who is lawfully parked or stopped', 'A driver stuck at a long red light', 'A driver going under the speed limit', 'A driver using a handheld phone to check email while moving'], correct: 0,
    detail: 'Being lawfully parked or stopped is one of the statute\u2019s listed exceptions; idling at a red light while the vehicle is still "driving" in traffic is not the same thing as being lawfully parked/stopped.' },

  { id: 'handheld-fine-first', group: 2, label: 'The fine for a first offense',
    text: 'A first violation of the handheld-device ban is a traffic infraction punishable by a $125 fine. A court may instead order completion of a driver improvement clinic in lieu of a conviction, but only for a first offense.',
    question: 'What is the fine for a FIRST offense under Virginia\u2019s handheld-device law?',
    options: ['$125', '$1,000', '$25', '$500'], correct: 0,
    detail: '\u00a7 46.2-818.2(C) sets a $125 fine for a first offense, with an option for a driver improvement clinic in lieu of conviction on a first offense only.' },

  { id: 'handheld-fine-second', group: 2, label: 'The fine for a second or later offense',
    text: 'A second or subsequent violation of the handheld-device ban carries a higher fine of $250, and the driver-improvement-clinic option no longer applies.',
    question: 'What is the fine for a SECOND or later offense under \u00a7 46.2-818.2?',
    options: ['$250', '$125 again, no increase', '$1,000', '$50'], correct: 0,
    detail: '\u00a7 46.2-818.2(D) raises the fine to $250 for a second or subsequent offense.' },

  { id: 'handheld-fine-workzone', group: 2, label: 'The penalty inside a highway work zone',
    text: 'If a handheld-device violation happens inside a highway work zone, the law sets a mandatory $250 fine \u2014 regardless of whether it is a first offense.',
    question: 'What fine applies if a handheld-device violation happens inside a highway work zone?',
    options: ['A mandatory $250 fine', 'The fine is waived in work zones', 'Double the normal second-offense fine, or $500', 'Only a warning, no fine'], correct: 0,
    detail: '\u00a7 46.2-818.2(E) makes the fine a mandatory $250 for a violation that occurs in a highway work zone, even on a first offense.' },

  { id: 'navigation-allowed', group: 3, label: 'Using a phone for navigation',
    text: 'Virginia\u2019s driver manual notes that a phone can be used for navigation while driving, as long as the driver is not holding it and not entering information into it while the vehicle is moving \u2014 for example, a mounted phone giving spoken directions.',
    question: 'How can a driver legally use a phone for navigation while driving in Virginia?',
    options: ['Without holding it, and without entering data into it while the vehicle is moving', 'By holding it in one hand while steering with the other', 'Navigation apps are banned entirely while driving', 'Only passengers may operate navigation, never the driver, under any setup'], correct: 0,
    detail: 'The device must not be held, and the driver must not be entering information into it while the vehicle moves \u2014 a dashboard-mounted phone giving spoken turn-by-turn directions fits that.' },

  { id: 'why-distraction-matters', group: 3, label: 'Why distraction is dangerous even briefly',
    text: 'Taking your eyes off the road for even a few seconds \u2014 to glance at a text or notification \u2014 means traveling a significant distance essentially blind, since a moving vehicle covers ground continuously even while your attention is elsewhere.',
    question: 'Why is even a brief glance at a phone dangerous while driving?',
    options: ['Your vehicle keeps moving the whole time, covering distance while your eyes and attention are off the road', 'It is only dangerous above 70 mph', 'Phones interfere with a vehicle\u2019s brakes directly', 'It is only a legal issue, not a safety issue'], correct: 0,
    detail: 'A vehicle keeps moving the entire time attention is diverted, so even a short glance covers real distance with reduced ability to react to a hazard.' },

  { id: 'distraction-categories', group: 3, label: 'The three kinds of driving distraction',
    text: 'Safety guidance groups distractions into three kinds: visual (eyes off the road), manual (hands off the wheel), and cognitive (mind off driving). Texting is often singled out because it combines all three at once.',
    question: 'What are the three recognized categories of driving distraction?',
    options: ['Visual, manual, and cognitive', 'Fast, medium, and slow', 'Legal, illegal, and gray-area', 'Daytime, nighttime, and weather-related'], correct: 0,
    detail: 'Visual (eyes off road), manual (hands off wheel) and cognitive (mind off driving) are the three recognized distraction categories; texting combines all three.' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const GROUP_NAME = { 1: 'The Virginia law', 2: 'Fines and penalties', 3: 'Why it matters' };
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
  const svg = el('svg', { viewBox: '0 0 120 120', width: s, height: s, role: 'img', 'aria-label': 'A phone with a slashed circle' });
  const color = GROUP_COLOR[scene.group] || '#9aa7ad';
  svg.append(el('rect', { x: 0, y: 0, width: 120, height: 120, fill: '#14110a' }));
  svg.append(el('rect', { x: 45, y: 25, width: 30, height: 56, rx: 5, fill: '#2a2a30', stroke: color, 'stroke-width': 2 }));
  svg.append(el('circle', { cx: 60, cy: 60, r: 42, fill: 'none', stroke: color, 'stroke-width': 3 }));
  svg.append(el('line', { x1: 32, y1: 32, x2: 88, y2: 88, stroke: color, 'stroke-width': 4 }));
  container.append(svg);
}

export default {
  id: 'distracted-driving-awareness',
  kind: 'visual',
  title: 'Distracted driving awareness',
  summary: 'Virginia\u2019s handheld-phone ban, what counts as "holding" a device, the fines, and why even a short glance away is risky.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Distracted driving', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'Code of Virginia \u00a7 46.2-818.2 \u2014 Handheld personal communications devices', url: 'https://law.lis.virginia.gov/vacode/title46.2/chapter8/section46.2-818.2/' },
    { title: 'Virginia DMV: Distracted Driving', url: 'https://www.dmv.virginia.gov/safety/programs/drinking/distracted-driving' },
    { title: 'NHTSA: Distracted Driving', url: 'https://www.nhtsa.gov/risky-driving/distracted-driving' }
  ]
};
