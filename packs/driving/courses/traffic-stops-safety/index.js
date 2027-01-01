// Course: Traffic stops \u2014 what to expect and how to stay safe, from the
// driver's own side of the stop. It imports nothing, so it can be copied
// as-is into another pack.
//
// Scope: civilian-facing public-safety material only, drawn from a state
// DMV driver's manual's own "Traffic Stops" section plus the surrounding
// "Stopping" rules. Never framed from a law-enforcement-tactics angle.
//
// Facts: Virginia DMV Driver's Manual (dmv39, "Section 3: Safe Driving",
// the "Stopping" and "Traffic Stops" subsections), fetched live. See
// docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'stop-for-officer-signal', group: 1, label: 'Stopping when signaled by an officer',
    text: 'Virginia\u2019s manual lists \u201cat the direction of a police officer\u201d among the places you must always stop \u2014 alongside stop signs, red lights and crash scenes. If you don\u2019t obey an officer\u2019s signal to stop, and the officer pursues you and is killed as a direct result of that pursuit, you are guilty of a Class 4 felony.',
    question: 'Under Virginia\u2019s manual, what must you always do when a police officer signals you to stop?',
    options: ['Stop, the same as at a stop sign or red light', 'Slow down only if you feel like it', 'Keep driving until you reach a well-lit area, then stop', 'Only stop if you are on a highway'], correct: 0,
    detail: 'An officer\u2019s signal to stop is on the manual\u2019s list of things you must always stop for, the same as stop signs and red lights; failing to stop and causing a fatal pursuit is a Class 4 felony.' },

  { id: 'pull-over-safely', group: 1, label: 'Where to pull over',
    text: 'When you see the lights or get the signal, pull your vehicle to the side of the road in a safe location and park. Don\u2019t stop in a travel lane or somewhere that blocks traffic if a safer spot is within reach.',
    question: 'According to the manual, what should you do with your vehicle once you realize you\u2019re being pulled over?',
    options: ['Pull to the side of the road in a safe location and park', 'Stop immediately in your current lane, wherever that is', 'Keep driving at the same speed until told otherwise', 'Pull directly in front of the officer\u2019s vehicle'], correct: 0,
    detail: 'The manual\u2019s first instruction is to pull to the side of the road, to a safe location, and park there.' },

  { id: 'remain-calm-stay-vehicle', group: 1, label: 'Staying in your vehicle',
    text: 'Remain calm, and stay in your vehicle. Do not get out unless the officer asks you to \u2014 stepping out uninvited is exactly the kind of unexpected move the rest of the manual\u2019s guidance is built to avoid.',
    question: 'Per the manual, when should you get out of your vehicle during a traffic stop?',
    options: ['Only if the officer asks you to', 'As soon as you\u2019ve parked, to meet the officer partway', 'Immediately, before the officer reaches your window', 'Only if you disagree with being stopped'], correct: 0,
    detail: 'Stay in your vehicle and remain calm; get out only if and when the officer asks you to.' },

  { id: 'flashers-interior-lights', group: 2, label: 'Flashers, and interior lights at night',
    text: 'Turn on your flashers once you\u2019ve stopped. If you are pulled over at night, also turn on your vehicle\u2019s interior lights \u2014 it lets the approaching officer see inside the car clearly.',
    question: 'What does the manual say to turn on if you are pulled over at night?',
    options: ['Your vehicle\u2019s interior lights, in addition to your flashers', 'Your high beams, aimed at the officer', 'Nothing extra beyond what you\u2019d do in daylight', 'Your hazard lights only, and nothing else, even at night'], correct: 0,
    detail: 'At night, turn on the interior lights in addition to your flashers, so the officer can see inside the vehicle.' },

  { id: 'turn-off-devices', group: 2, label: 'Turning off engine, radio and devices',
    text: 'Turn off your engine, your radio, and any other device that could block communication with the officer \u2014 the goal is a quiet car where you can both hear each other clearly.',
    question: 'What does the manual say to turn off once you\u2019ve stopped for an officer?',
    options: ['Your engine, radio, and anything else that could block communication', 'Only your radio, nothing else', 'Nothing; leave everything running as normal', 'Your headlights, so as not to blind the officer'], correct: 0,
    detail: 'Turning off the engine, radio, and any other device that could interfere with communication is part of the manual\u2019s guidance.' },

  { id: 'hands-visible', group: 2, label: 'Keeping hands in plain view',
    text: 'Keep your hands in plain view, preferably on the steering wheel, and ask passengers to do the same. Do not make any movement that could make the officer think you\u2019re hiding or reaching for something.',
    question: 'Where does the manual say to keep your hands during a traffic stop?',
    options: ['In plain view, preferably on the steering wheel', 'In your lap, out of the officer\u2019s sightline', 'Wherever is most comfortable', 'Out the window at all times'], correct: 0,
    detail: 'Hands in plain view \u2014 preferably on the wheel, for you and your passengers \u2014 and no sudden or concealed movements.' },

  { id: 'documents-slowly', group: 3, label: 'Producing your documents',
    text: 'Carry proper identification: a valid driver\u2019s license, proof of registration and proof of insurance. If the officer asks for them, tell them where the documents are and reach for them slowly, keeping one hand on the steering wheel.',
    question: 'If an officer asks for your license, registration and insurance, what does the manual say to do?',
    options: ['Tell them where the documents are and reach for them slowly, one hand on the wheel', 'Hand them over as fast as possible without saying anything', 'Get out of the car to retrieve them from the trunk', 'Refuse until a supervisor arrives'], correct: 0,
    detail: 'Tell the officer where your documents are, then reach for them slowly while keeping one hand on the steering wheel.' },

  { id: 'unmarked-car-id', group: 3, label: 'An unmarked car or an officer not in uniform',
    text: 'Keep your safety belt fastened throughout the stop, and ask passengers to do the same. If the officer is driving an unmarked car or is not in uniform, you may ask to see their identification.',
    question: 'What does the manual say you may do if the officer is in an unmarked car or not in uniform?',
    options: ['Ask to see the officer\u2019s identification', 'Refuse to stop until a marked car arrives', 'Drive to the nearest police station before stopping', 'Call 911 instead of interacting with them at all'], correct: 0,
    detail: 'Per the manual, you may ask to see identification when the officer is in an unmarked car or out of uniform.' },

  { id: 'answer-sign-citation', group: 3, label: 'Answering questions and signing the citation',
    text: 'Answer the officer\u2019s questions fully and clearly. If you disagree, don\u2019t argue your case at the stop \u2014 save it for court. You will be asked to sign the citation; signing it is not an admission of guilt, and refusing to sign may lead to arrest or being required to go to the police station.',
    question: 'What does the manual say signing a traffic citation means?',
    options: ['It is not an admission of guilt', 'It is a legal admission that you were guilty', 'It waives your right to go to court', 'It only applies to moving violations, never parking tickets'], correct: 0,
    detail: 'Signing the citation is not an admission of guilt \u2014 it just confirms you received it; you still have your chance to make your case in court. Refusing to sign may result in arrest or being required to go to the police station.' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const GROUP_NAME = { 1: 'Before you stop', 2: 'While you\u2019re stopped', 3: 'Documents and the citation' };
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
// renderScene draws a plain roadside-stop badge: a car outline with a
// colored flasher dot sized/placed by group. No words on the drawing.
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
  const svg = el('svg', { viewBox: '0 0 120 120', width: s, height: s, role: 'img', 'aria-label': 'A car pulled over at the roadside with a flasher lit' });
  const color = GROUP_COLOR[scene.group] || '#9aa7ad';
  svg.append(el('rect', { x: 0, y: 0, width: 120, height: 120, fill: '#111216' }));
  svg.append(el('rect', { x: 0, y: 95, width: 120, height: 25, fill: '#1c1d21' }));
  svg.append(el('rect', { x: 36, y: 54, width: 48, height: 24, rx: 5, fill: '#3a3f46' }));
  svg.append(el('circle', { cx: 44, cy: 78, r: 6, fill: '#0a0a0c' }));
  svg.append(el('circle', { cx: 76, cy: 78, r: 6, fill: '#0a0a0c' }));
  svg.append(el('circle', { cx: 60, cy: 50, r: 5, fill: color }));
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'traffic-stops-safety',
  kind: 'visual',
  title: 'Traffic stops: what to expect and how to stay safe',
  summary: 'A civilian-facing explainer, from the driver\u2019s own side: signal, pull right, stay in the vehicle, hands visible, license and registration ready.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Traffic stops', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'Virginia DMV Driver\u2019s Manual, Section 3: Safe Driving (\u201cStopping\u201d and \u201cTraffic Stops\u201d)', url: 'https://www.dmv.virginia.gov/sites/default/files/forms/dmv39.pdf' }
  ]
};
