// Course: Winter driving safety \u2014 black ice, clearing snow off your whole
// car, winter following distance, and what to do if stranded. It imports
// nothing, so it can be copied as-is into another pack.
//
// Facts: Virginia DOT winter-weather driver guidance (vdot.virginia.gov),
// Virginia DMV's Driver's Manual hazardous-conditions section, and DMV's
// public winter-preparedness news release (6-second following distance),
// fetched live. See docs/SOURCES.md.

export const ITEMS = [
  { id: 'clear-whole-car', group: 1, label: 'Clear your WHOLE car of snow and ice',
    text: 'Before driving, clear snow and ice from your entire vehicle \u2014 not just the windshield. That means the roof, hood, trunk, windows, mirrors, and all lights. Snow left on the roof can fly off and block your own view or hit other drivers.',
    question: 'What does Virginia\u2019s winter-driving guidance say to clear off your car before you drive?',
    options: ['The whole vehicle: roof, hood, trunk, windows, mirrors and lights', 'Only the front windshield', 'Only the side mirrors', 'Nothing \u2014 driving defrosters handle it automatically'], correct: 0,
    detail: 'Snow left on the roof or trunk can blow off while driving and block your vision or another driver\u2019s \u2014 clear the entire vehicle, not just the windshield.' },

  { id: 'winter-following-distance', group: 1, label: 'Following distance in snow and ice',
    text: 'Virginia DMV\u2019s winter-preparedness guidance recommends increasing your following distance to at least six seconds in snowy or icy conditions \u2014 roughly double the normal three-second baseline \u2014 because braking distance on snow or ice can be three to four times longer.',
    question: 'About how many seconds of following distance does Virginia recommend in snow or icy conditions?',
    options: ['At least six seconds', 'Exactly one second', 'No change from dry-pavement distance', 'At least 30 seconds'], correct: 0,
    detail: 'Virginia DMV winter guidance recommends increasing the normal 3-second gap to at least 6 seconds, since snow/ice braking distance can be 3\u20134 times longer.' },

  { id: 'black-ice', group: 1, label: 'What black ice is and where it forms',
    text: 'Black ice (also called glare ice) is a thin, nearly invisible coating of ice on the road, often appearing with wet-looking pavement. It commonly forms first on bridges, overpasses and ramps, because cold air circulates both above and below those surfaces.',
    question: 'Where does black ice typically form FIRST, and why?',
    options: ['On bridges, overpasses and ramps \u2014 cold air circulates both above and below them', 'Only in open parking lots', 'Only on gravel roads', 'Only inside tunnels'], correct: 0,
    detail: 'Bridges, overpasses and ramps cool faster because air circulates on both sides of the deck, so ice forms there before it forms on ordinary pavement.' },

  { id: 'snowplow-following', group: 2, label: 'Following a snowplow or spreader truck',
    text: 'Do not pass a snowplow or spreader truck unless absolutely necessary \u2014 treat it like an emergency vehicle. Keep a safe distance behind a plow, at least five seconds, since the road ahead of it may still be snow-covered or icy.',
    question: 'How should you treat a snowplow or spreader truck that is working ahead of you?',
    options: ['Keep a safe distance (at least five seconds) and avoid passing unless necessary', 'Pass it quickly to get ahead of the cleared lane', 'Tailgate it closely so you drive only on cleared pavement', 'Flash your high beams to signal it to move faster'], correct: 0,
    detail: 'VDOT guidance treats snowplows like emergency vehicles: keep at least a five-second gap and avoid passing unless it\u2019s truly necessary.' },

  { id: 'deicing-crew-spray', group: 2, label: 'Driving near a pre-treatment (de-icing) crew',
    text: 'If you see a crew spraying de-icing chemicals ahead of a storm, slow down and do not follow too closely \u2014 the chemical can stay slightly slippery on the pavement for the first 30 to 45 seconds after it\u2019s applied.',
    question: 'Why should you slow down and avoid following too closely behind a pre-treatment de-icing crew?',
    options: ['The sprayed chemical is slightly slippery for about 30\u201345 seconds after application', 'De-icing trucks are required to always drive at highway speed', 'It has no effect \u2014 pre-treatment is purely cosmetic', 'The chemical instantly freezes the road'], correct: 0,
    detail: 'The de-icing chemical stays slightly slippery right after it\u2019s sprayed (about 30\u201345 seconds), and these crews drive slower than highway speed while applying it.' },

  { id: 'skid-recovery', group: 2, label: 'Braking on packed snow or ice',
    text: 'Driving on packed snow is similar to driving on ice. If you need to brake, apply the brakes gently rather than hard \u2014 tires keep the most traction and control when they are still rolling, not locked up. A slow, steady speed beats hard braking.',
    question: 'What is the right way to brake on packed snow or ice?',
    options: ['Brake gently \u2014 rolling tires grip better than locked-up ones', 'Brake as hard as possible immediately', 'Pump the accelerator instead of the brakes', 'Shift into neutral and coast to a stop'], correct: 0,
    detail: 'Tires grip best while still rolling; gentle, steady braking keeps traction, while hard braking can lock the wheels and cause a skid.' },

  { id: 'stranded-in-snow', group: 3, label: 'If you get stranded in a winter storm',
    text: 'If your car becomes stuck or stranded in a winter storm, pull off the highway, turn on your hazard lights, and stay with the vehicle \u2014 rescuers are more likely to find you there than if you set out walking through deep, wind-distorted snow.',
    question: 'If you become stranded in a winter storm, what does Virginia\u2019s guidance say to do?',
    options: ['Pull off, turn on hazard lights, and stay with the vehicle', 'Immediately walk to the nearest town on foot', 'Turn off the engine completely and wait in the cold', 'Abandon the vehicle and flag down any passing car'], correct: 0,
    detail: 'Guidance is to pull off, use hazard lights (and a distress flag if you have one), and remain with the vehicle \u2014 it is easier for rescuers to find.' },

  { id: 'stranded-engine-ventilation', group: 3, label: 'Running the engine safely while stranded',
    text: 'While stranded, run the engine and heater for about 10 minutes each hour to stay warm, but open a window slightly for ventilation whenever the engine is running, and periodically clear snow from the exhaust pipe, to avoid carbon monoxide buildup.',
    question: 'Why should you crack a window and clear the exhaust pipe while running the engine to stay warm in a stranded vehicle?',
    options: ['To prevent dangerous carbon monoxide from building up inside the vehicle', 'To save on fuel consumption', 'It is only a comfort preference, not a safety step', 'To keep the windows from fogging up only'], correct: 0,
    detail: 'A snow-blocked exhaust and a sealed cabin can let carbon monoxide build up; cracking a window and clearing the exhaust pipe helps prevent that.' },

  { id: 'winter-no-cruise-overdrive', group: 3, label: 'Cruise control and overdrive in winter',
    text: 'Do not use cruise control or an overdrive gear on snow or ice. Cruise control can keep applying power even as tires start to lose grip, which can trigger a skid before you have a chance to react.',
    question: 'Why shouldn\u2019t you use cruise control on snow or icy roads?',
    options: ['It can keep applying power through a loss of traction and help trigger a skid', 'Cruise control is illegal below 35 mph', 'It automatically disables the defroster', 'It has no real effect either way'], correct: 0,
    detail: 'Cruise control doesn\u2019t sense a loss of traction the way a driver\u2019s foot can, so it can keep power on through a slip and help start a skid.' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const GROUP_NAME = { 1: 'Before you drive', 2: 'On the road', 3: 'If something goes wrong' };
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
  const svg = el('svg', { viewBox: '0 0 120 120', width: s, height: s, role: 'img', 'aria-label': 'A winter road marker with snowflakes' });
  const color = GROUP_COLOR[scene.group] || '#9aa7ad';
  svg.append(el('rect', { x: 0, y: 0, width: 120, height: 120, fill: '#0c1420' }));
  svg.append(el('rect', { x: 10, y: 95, width: 100, height: 8, fill: '#3a4a5c' }));
  for (let i = 0; i < 6; i++) {
    const cx = 15 + i * 18, cy = 20 + (i % 3) * 20;
    const g = el('g', { transform: `translate(${cx},${cy})` });
    for (let a = 0; a < 3; a++) g.append(el('line', { x1: -8, y1: 0, x2: 8, y2: 0, stroke: color, 'stroke-width': 2, transform: `rotate(${a * 60})` }));
    svg.append(g);
  }
  container.append(svg);
}

export default {
  id: 'winter-driving',
  kind: 'visual',
  title: 'Winter driving safety',
  summary: 'Clearing your whole car, black ice, winter following distance, snowplows, and what to do if you get stranded.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Winter driving', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'Virginia Department of Transportation: Winter weather driver safety', url: 'https://www.vdot.virginia.gov/travel-traffic/driver-safety/weather/' },
    { title: 'Virginia DMV news release: Remove Snow from Vehicles before Driving', url: 'https://dmv.virginia.gov/safety/news/news.asp?id=7782' },
    { title: 'Virginia DMV Driver\u2019s Manual, Section 3: Safe Driving (hazardous conditions)', url: 'https://www.dmv.virginia.gov/sites/default/files/forms/dmv39d.pdf' },
    { title: 'NHTSA: Winter driving tips', url: 'https://www.nhtsa.gov/winter-driving-tips' }
  ]
};
