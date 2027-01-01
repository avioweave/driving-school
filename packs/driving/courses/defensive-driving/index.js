// Course: Defensive driving basics \u2014 space cushions, following distance,
// scanning, and what to do when tailgated. It imports nothing, so it can be
// copied as-is into another pack.
//
// Facts: Virginia DMV Driver's Manual ("Section 3: Safe Driving", dmv39/dmv39d)
// and NHTSA.gov public safe-driving guidance, fetched live. See
// docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'following-2-4-rule', group: 1, label: 'The 2-3-4 second following-distance rule',
    text: 'Virginia\u2019s manual teaches a speed-based following gap: 2 seconds under 35 mph, 3 seconds from 35\u201345 mph, 4 seconds from 46\u201370 mph, on dry pavement. Above 70 mph no fixed count works \u2014 you\u2019re going too fast for any gap to help.',
    question: 'On dry pavement, what following-distance gap does the Virginia DMV manual teach at 35\u201345 mph?',
    options: ['3 seconds', '1 second', '10 seconds', 'Half a car length'], correct: 0,
    detail: 'Virginia\u2019s manual sets 2 seconds under 35 mph, 3 seconds 35\u201345 mph, and 4 seconds 46\u201370 mph on dry roads.' },

  { id: 'following-distance-method', group: 1, label: 'How to measure your following distance',
    text: 'Watch the car ahead pass a fixed point \u2014 a sign, overpass or pavement mark. Start counting "one-thousand-one, one-thousand-two..." If you reach that same point before finishing your count, you\u2019re following too closely.',
    question: 'How do you check your own following distance using a fixed point on the road?',
    options: ['Count seconds from when the car ahead passes it to when you pass it', 'Measure the gap in car lengths only', 'Check your speedometer against the posted limit', 'Watch the car behind you instead'], correct: 0,
    detail: 'Pick a fixed point, start your count when the vehicle ahead passes it, and see how many seconds pass before you reach the same spot.' },

  { id: 'increase-following-distance', group: 1, label: 'When to add extra following distance',
    text: 'Add seconds beyond the 2-3-4 baseline behind a large vehicle blocking your view, in bad weather or heavy traffic, when exiting an expressway, behind a motorcycle or bicycle, or when you are being tailgated.',
    question: 'Which of these calls for MORE following distance than the baseline 2-3-4 rule?',
    options: ['Driving behind a large truck that blocks your view ahead', 'Driving alone on an empty road in clear weather', 'Driving exactly at the speed limit with no traffic', 'Driving during the middle of a sunny, dry afternoon with light traffic'], correct: 0,
    detail: 'The manual lists large vehicles blocking vision, bad weather, heavy traffic, exiting an expressway, and riding behind a motorcycle/bicycle as reasons to add distance.' },

  { id: 'space-cushion', group: 1, label: 'The space cushion concept',
    text: 'A "space cushion" is room on every side of your car \u2014 ahead, behind and to each side \u2014 that gives you time to react. Stay centered in your lane and leave room for others to pass or stop safely.',
    question: 'What does "maintaining a space cushion" mean while driving?',
    options: ['Keeping open room around your vehicle on every side to react to problems', 'Driving as close as possible to other cars to save room on the road', 'Only leaving space behind your car, not ahead', 'A requirement that applies only on highways'], correct: 0,
    detail: 'A space cushion is distance on every side \u2014 front, back and both sides \u2014 giving you room and time to react.' },

  { id: 'tailgated-response', group: 2, label: 'What to do when someone tailgates you',
    text: 'If another driver follows you too closely, do not brake suddenly \u2014 that can cause a rear-end crash. Instead, if possible, move into another lane, or tap your brakes gently to flash your brake lights and encourage the tailgater to back off or pass.',
    question: 'What should you do if a driver is tailgating you?',
    options: ['Avoid sudden braking; change lanes if possible, or gently tap the brakes to signal them back', 'Slam on the brakes immediately to teach them a lesson', 'Speed up as fast as possible to get away', 'Flash your headlights at oncoming traffic'], correct: 0,
    detail: 'Sudden braking risks a rear-end crash; changing lanes or gently tapping the brakes to flash your brake lights is the safer response.' },

  { id: 'stopping-behind-vehicle', group: 2, label: 'How far back to stop behind another vehicle',
    text: 'When you stop behind another vehicle \u2014 at a light, sign or in traffic \u2014 stop far enough back that you can see the other vehicle\u2019s rear tires touching the pavement. That gap also gives you room to steer around the vehicle if needed.',
    question: 'How do you know you\u2019ve left enough space when stopped behind another vehicle?',
    options: ['You can see the back tires of the vehicle ahead touching the road', 'Your bumper is touching theirs', 'You can no longer see their license plate', 'There is no rule \u2014 any gap is fine'], correct: 0,
    detail: 'Stopping far enough back to see the other vehicle\u2019s rear tires touching pavement leaves room to see and to maneuver if you need to.' },

  { id: 'reaction-response-time', group: 2, label: 'Hand and foot response time',
    text: 'The manual notes that hand response time (to steer) is close to a half second, and foot response time (to brake) is normally about three-quarters of a second \u2014 and that doesn\u2019t include extra perception time lost to fatigue, distraction, or medication.',
    question: 'According to the Virginia DMV manual, about how long is normal foot response time to brake?',
    options: ['About three-quarters of a second', 'About 5 seconds', 'Less than a tenth of a second', 'Exactly 2 seconds, always'], correct: 0,
    detail: 'Foot response time is normally about three-quarters of a second; hand response time to steer is close to a half second \u2014 and fatigue or distraction adds more delay.' },

  { id: 'scanning-ahead', group: 3, label: 'Scanning well ahead of your vehicle',
    text: 'Defensive driving means looking well down the road \u2014 not just at the car directly in front \u2014 so you see a developing hazard (a stopped vehicle, a merging car, a pedestrian) early enough to react calmly instead of suddenly.',
    question: 'Why do defensive drivers scan well ahead, not just at the car in front of them?',
    options: ['It gives more time to notice and react to a developing hazard', 'It is required to keep the cruise control engaged', 'It lets you drive faster safely', 'It has no real safety benefit, it is just a habit'], correct: 0,
    detail: 'Looking well ahead surfaces hazards earlier, which buys reaction time and avoids last-second, harder braking or swerving.' },

  { id: 'large-vehicle-stop-distance', group: 3, label: 'Why trucks and buses need more following room',
    text: 'Larger, heavier vehicles such as trucks and buses take longer to stop than a car. Never cut in sharply in front of one: the driver may not be able to slow down or stop in time even if they react promptly.',
    question: 'Why should you avoid cutting in closely in front of a large truck or bus?',
    options: ['Heavier vehicles need more distance and time to stop', 'It is illegal only at night', 'Trucks and buses can always stop faster than cars', 'It only matters in reverse'], correct: 0,
    detail: 'Weight and size increase stopping distance; cutting in front of a truck or bus leaves it little room to avoid a crash if you brake.' },

  { id: 'defensive-driving-definition', group: 3, label: 'What "defensive driving" means',
    text: 'Defensive driving means anticipating other drivers\u2019 mistakes and hazards before they happen, and adjusting your own speed, position and attention so one other person\u2019s error doesn\u2019t turn into your crash.',
    question: 'What is the core idea behind "defensive driving"?',
    options: ['Anticipating hazards and other drivers\u2019 mistakes so you can react before a crash happens', 'Driving as fast as traffic laws technically allow', 'Assuming every other driver will always signal correctly', 'Only paying attention when road conditions are bad'], correct: 0,
    detail: 'Defensive driving is about anticipating problems \u2014 including other people\u2019s mistakes \u2014 and positioning yourself so you have time and room to react.' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const GROUP_NAME = { 1: 'Following distance', 2: 'Responding to risk', 3: 'Seeing hazards early' };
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
// renderScene draws a plain "space cushion" badge: a car outline with a
// colored ring sized by group. No words on the drawing.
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
  const svg = el('svg', { viewBox: '0 0 120 120', width: s, height: s, role: 'img', 'aria-label': 'A car with a following-distance ring' });
  const color = GROUP_COLOR[scene.group] || '#9aa7ad';
  svg.append(el('rect', { x: 0, y: 0, width: 120, height: 120, fill: '#111216' }));
  svg.append(el('circle', { cx: 60, cy: 70, r: 34, fill: 'none', stroke: color, 'stroke-width': 3, 'stroke-dasharray': '6 5' }));
  svg.append(el('rect', { x: 42, y: 50, width: 36, height: 20, rx: 5, fill: color }));
  svg.append(el('circle', { cx: 50, cy: 70, r: 5, fill: '#0a0a0c' }));
  svg.append(el('circle', { cx: 70, cy: 70, r: 5, fill: '#0a0a0c' }));
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'defensive-driving',
  kind: 'visual',
  title: 'Defensive driving basics',
  summary: 'Space cushions, the 2-3-4 second following-distance rule, and what to do when a hazard \u2014 or a tailgater \u2014 shows up.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Defensive driving', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'Virginia DMV Driver\u2019s Manual, Section 3: Safe Driving', url: 'https://www.dmv.virginia.gov/sites/default/files/forms/dmv39d.pdf' },
    { title: 'NHTSA: Safe driving tips', url: 'https://www.nhtsa.gov/road-safety' }
  ]
};
