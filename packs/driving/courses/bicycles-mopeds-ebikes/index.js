// Course: Bicycles, mopeds and e-bikes — no driver's license is required to
// ride a bicycle or an electric power-assisted bicycle on Virginia roads,
// but each has its own legal definition, limits, and shared-road rules. It
// imports nothing, so it can be copied as-is into another pack.
//
// Scope: the Code of Virginia's own definitions (Title 46.2, Chapter 1 and
// Chapter 8, Article 12 — Bicycles) for a bicycle, a moped, and the three
// classes of electric power-assisted bicycle, plus the statutes governing
// what license/registration an e-bike is (and is not) subject to, its
// required CPSC equipment compliance, its motor-cutoff requirement, local
// helmet ordinances, and the shared carrying-passengers/articles rule. This
// is Virginia law, not every state's own moped/e-bike scheme, and it is a
// study aid, not legal advice.
//
// Facts: fetched live from law.lis.virginia.gov (the Code of Virginia, as
// published by the Division of Legislative Automated Systems). See
// docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'bike-bicycle-definition', group: 1, label: 'A bicycle is legally human-powered only',
    text: 'The Code of Virginia defines a "bicycle" as a device propelled solely by human power, with two or more wheels in tandem, ridden on or astride a regular seat \u2014 no motor at all. On a highway, it counts as a vehicle for traffic-law purposes.',
    question: 'How does the Code of Virginia define a "bicycle"?',
    options: ['A device propelled solely by human power, with two or more wheels in tandem', 'Any two-wheeled vehicle regardless of power source', 'A motorized vehicle limited to 20 mph', 'Any vehicle with pedals, motorized or not'], correct: 0,
    detail: 'Virginia\u2019s statutory definition of "bicycle" requires propulsion solely by human power \u2014 adding a motor moves a vehicle into the moped or electric-power-assisted-bicycle definitions instead.' },

  { id: 'bike-moped-definition', group: 1, label: 'A moped has strict seat-height, power and speed limits',
    text: 'Virginia defines a "moped" as a vehicle on no more than three wheels with a seat at least 24 inches high, a motor of 50cc or less (or 1500 watts or less if electric/hybrid), and a top speed no greater than 35 mph. Exceed 35 mph and, by statute, it becomes a motorcycle instead.',
    question: 'Under Virginia law, what happens to a "moped" operated faster than 35 mph?',
    options: ['It is treated as a motorcycle for that operation', 'Nothing changes; the definition has no speed cap', 'It becomes an electric power-assisted bicycle', 'It becomes illegal to own going forward'], correct: 0,
    detail: 'Virginia\u2019s moped definition caps operation at 35 mph and explicitly states a moped "shall be a motorcycle when operated at speeds in excess of 35 miles per hour."' },

  { id: 'bike-ebike-three-classes', group: 1, label: 'E-bikes are defined in three numbered classes',
    text: 'An "electric power-assisted bicycle" has working pedals, a seat, and a motor of 750 watts or less. Virginia splits these into three classes: Class 1 assists only while pedaling, cutting off at 20 mph; Class 2 can propel without pedaling, also cutting off at 20 mph; Class 3 assists only while pedaling, cutting off at 28 mph.',
    question: 'What distinguishes a Class 3 electric power-assisted bicycle from Class 1 and Class 2?',
    options: ['It assists only while pedaling, like Class 1, but cuts off at a higher 28 mph', 'It is the only class allowed to propel without pedaling', 'It has no wattage limit at all', 'It is legally treated as a moped, not a bicycle'], correct: 0,
    detail: 'Class 1 and Class 3 both require active pedaling for assistance; the difference is the cutoff speed \u2014 20 mph for Class 1, 28 mph for Class 3. Class 2 is the one that can propel without pedaling, also capped at 20 mph.' },

  { id: 'bike-ebike-no-license-needed', group: 2, label: 'E-bikes don\u2019t need a license, registration or title',
    text: 'Virginia law states an electric power-assisted bicycle, and its rider, are not subject to the Code\u2019s requirements for driver\u2019s licenses, registration, certificates of title, financial responsibility (insurance), off-highway-motorcycle rules, or license plates.',
    question: 'Which of these does Virginia law say an electric power-assisted bicycle is exempt from?',
    options: ['Driver\u2019s license, registration, title, insurance and license-plate requirements', 'Only the license-plate requirement', 'Only the insurance requirement', 'Nothing \u2014 e-bikes must be licensed and registered like mopeds'], correct: 0,
    detail: '\u00a7 46.2-904.1(B) is explicit that an e-bike and its operator are not subject to driver\u2019s-license, registration, title, financial-responsibility, off-highway-motorcycle, or license-plate requirements.' },

  { id: 'bike-ebike-cpsc-compliance', group: 2, label: 'E-bikes must meet federal CPSC bicycle standards',
    text: 'Even though e-bikes skip Virginia\u2019s vehicle-licensing rules, they must still comply with the U.S. Consumer Product Safety Commission\u2019s bicycle equipment and manufacturing requirements (16 C.F.R. Part 1512), and manufacturers must permanently affix a label stating the class, top assisted speed, and motor wattage.',
    question: 'What federal standard must an electric power-assisted bicycle still comply with?',
    options: ['The CPSC\u2019s bicycle equipment/manufacturing requirements, 16 C.F.R. Part 1512', 'Federal Motor Vehicle Safety Standards for motorcycles', 'NHTSA passenger-car crash-test standards', 'No federal standard applies to e-bikes at all'], correct: 0,
    detail: '\u00a7 46.2-904.1(C)(2) requires e-bikes to comply with the CPSC\u2019s bicycle equipment/manufacturing rules at 16 C.F.R. Part 1512, on top of the classification label every e-bike must carry.' },

  { id: 'bike-ebike-motor-cutoff', group: 2, label: 'The motor must disengage when you stop pedaling or brake',
    text: 'Virginia law requires an electric power-assisted bicycle\u2019s motor to disengage, or cease to function, the moment the rider stops pedaling or applies the brakes \u2014 the assist can\u2019t keep driving the bike forward on its own in those moments.',
    question: 'What must happen to an e-bike\u2019s motor when the rider stops pedaling or brakes?',
    options: ['The motor must disengage or cease to function', 'Nothing; the motor can keep assisting regardless', 'It must switch to a lower class automatically', 'It must sound an audible alarm'], correct: 0,
    detail: '\u00a7 46.2-904.1(E) requires the electric motor to disengage or stop functioning as soon as the rider stops pedaling or applies the brakes.' },

  { id: 'bike-helmet-ordinance-age', group: 3, label: 'Helmet rules are local, and only for riders 14 and under',
    text: 'Virginia doesn\u2019t impose a statewide helmet law for bicycles or e-bikes. Instead, it authorizes counties, cities, and towns to pass their own ordinance requiring a protective helmet only for riders who are 14 years of age or younger, with a $25 fine that\u2019s suspended for a first-time violation or if the rider buys a qualifying helmet afterward.',
    question: 'Who can a local Virginia helmet ordinance for bicycles/e-bikes apply to?',
    options: ['Only riders 14 years of age or younger', 'Every rider of any age, statewide', 'Only riders under 8 years old', 'No one; Virginia bans local helmet ordinances'], correct: 0,
    detail: '\u00a7 46.2-906.1 lets a locality require a CPSC-standard helmet only for riders 14 or younger; it\u2019s a local-option ordinance, not a statewide mandate, and the $25 fine is suspended for first offenders.' },

  { id: 'bike-carrying-rule', group: 3, label: 'Keep one hand on the handlebars \u2014 and know the passenger limit',
    text: 'No one riding a bicycle, e-bike, electric personal assistive mobility device, or moped on a highway may carry a package or bundle that prevents keeping at least one hand on the handlebars. A bicycle or moped also can\u2019t carry more riders than it\u2019s designed for, except an adult may carry a child under six if the child is securely attached in a proper seat or trailer.',
    question: 'What carrying rule applies to riders of bicycles, e-bikes and mopeds on a Virginia highway?',
    options: ['No package that prevents keeping at least one hand on the handlebars, and no more riders than designed for (with a secured-under-6 exception)', 'No carrying of any kind is ever allowed', 'Passengers are unlimited as long as they wear helmets', 'Only children over 12 may ever ride as passengers'], correct: 0,
    detail: '\u00a7 46.2-906 bars carrying anything that keeps a hand off the handlebars, and caps riders at the vehicle\u2019s designed capacity \u2014 except an adult bicyclist may carry a securely attached child under six.' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const GROUP_NAME = { 1: 'What counts as what', 2: 'E-bike-specific rules', 3: 'Shared road rules' };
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
// renderScene draws a plain bicycle-wheel icon (rim + spokes) with a
// colored hub. No words on the drawing.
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
  const svg = el('svg', { viewBox: '0 0 120 120', width: s, height: s, role: 'img', 'aria-label': 'A wheel with spokes and a colored hub' });
  const color = GROUP_COLOR[scene.group] || '#9aa7ad';
  svg.append(el('rect', { x: 0, y: 0, width: 120, height: 120, fill: '#111216' }));
  svg.append(el('circle', { cx: 60, cy: 60, r: 42, fill: 'none', stroke: '#3a3f46', 'stroke-width': 5 }));
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * i) / 8;
    const x2 = 60 + Math.cos(a) * 40;
    const y2 = 60 + Math.sin(a) * 40;
    svg.append(el('line', { x1: 60, y1: 60, x2, y2, stroke: '#3a3f46', 'stroke-width': 2 }));
  }
  svg.append(el('circle', { cx: 60, cy: 60, r: 9, fill: color }));
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'bicycles-mopeds-ebikes',
  kind: 'visual',
  title: 'Bicycles, mopeds and e-bikes',
  summary: 'No license required for a bicycle or e-bike in Virginia \u2014 but each has its own legal definition, an e-bike has its own CPSC compliance and motor-cutoff rules, and the road-sharing rules (helmets, carrying) still apply.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Bicycles, mopeds and e-bikes', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'Code of Virginia \u00a7 46.2-100 \u2014 Definitions (bicycle, moped, electric power-assisted bicycle)', url: 'https://law.lis.virginia.gov/vacode/46.2-100/' },
    { title: 'Code of Virginia \u00a7 46.2-904.1 \u2014 Electric power-assisted bicycles', url: 'https://law.lis.virginia.gov/vacode/46.2-904.1/' },
    { title: 'Code of Virginia \u00a7 46.2-906.1 \u2014 Local helmet ordinances', url: 'https://law.lis.virginia.gov/vacode/46.2-906.1/' },
    { title: 'Code of Virginia \u00a7 46.2-906 \u2014 Carrying articles or passengers', url: 'https://law.lis.virginia.gov/vacode/46.2-906/' }
  ]
};
