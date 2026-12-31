// Course 1: the noncommercial license ladder in Virginia \u2014 learner's permit,
// provisional (intermediate) license, standard license, and the real
// "restricted license" mechanism (court-ordered, after a suspension/
// revocation; Virginia has no separate agricultural/farm license class for
// driving privileges \u2014 see docs/SOURCES.md for the live fact-check that
// corrected that assumption). It imports nothing, so it can be copied as-is
// into another pack.
//
// Facts: Code of Virginia Title 46.2, Chapter 3 (\u00a7\u00a7 46.2-335, 46.2-335.2,
// 46.2-334.01, 46.2-392) and the Virginia DMV's own public pages (Apply for a
// Learner's Permit, Teen Driving Restrictions, Restricted Driving
// Privileges), fetched live. See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'permit-age', stage: 1, label: "Learner's permit: minimum age",
    text: "In Virginia you may apply for a learner's permit at 15 years and 6 months old. You must pass a vision screening and a two-part knowledge exam first.",
    question: 'What is the minimum age to apply for a Virginia learner\u2019s permit?',
    options: ['15 years, 6 months', '16 years', '15 years', '14 years, 6 months'], correct: 0,
    detail: 'Virginia sets the minimum application age at 15 years, 6 months (Code of Virginia \u00a7 46.2-335).' },

  { id: 'permit-supervision', stage: 1, label: "Learner's permit: who must ride along",
    text: "With a learner's permit you may drive only with a licensed driver seated beside you who is 21 or older, or your parent/legal guardian, or a sibling (including step/half) 18 or older. That person must be alert and able to assist you.",
    question: 'Who may legally supervise a learner\u2019s permit holder from the passenger seat?',
    options: ['A licensed driver 21+, or a parent/guardian, or a sibling 18+', 'Any friend with a license, any age', 'Nobody \u2014 permit holders drive alone', 'Only a driving instructor'], correct: 0,
    detail: 'The supervising person must be a licensed driver 21 or older, or the permit holder\u2019s parent/legal guardian, or a sibling (incl. step/half) 18 or older, seated beside them and able to assist (\u00a7 46.2-335(A)).' },

  { id: 'permit-passenger-curfew', stage: 1, label: "Learner's permit: passengers and curfew",
    text: "A learner's permit holder may not carry more than one passenger under 21 (family members are exempt), and may not drive at all between midnight and 4 a.m.",
    question: 'What are the passenger and curfew rules for a learner\u2019s permit holder?',
    options: ['At most 1 passenger under 21 (family exempt); no driving midnight\u20134 a.m. at all', 'Up to 3 passengers under 21; curfew only applies after 1 year', 'No passenger limit; curfew is 2 a.m.\u20135 a.m.', 'At most 1 passenger of any age; no curfew'], correct: 0,
    detail: 'A learner\u2019s permit never authorizes driving midnight\u20134 a.m., and limits passengers under 21 to one, family excepted (\u00a7 46.2-335(C)\u2013(D)).' },

  { id: 'permit-holding-period', stage: 1, label: "Learner's permit: how long you must hold it (under 18)",
    text: "If you're under 18, you must hold your learner's permit for at least 9 months (or until you turn 18, whichever comes first) before you can get a driver's license, and you must complete a state-approved driver education program.",
    question: 'If you are under 18, how long must you hold a learner\u2019s permit before a license?',
    options: ['At least 9 months (or until 18, whichever is first), plus driver education', 'Exactly 60 days', 'Exactly 90 days', 'No minimum \u2014 just pass the road test'], correct: 0,
    detail: 'Under-18 applicants must hold the permit 9 months minimum (or reach 18 first) and complete driver education (\u00a7 46.2-335.2(B)).' },

  { id: 'permit-hours', stage: 1, label: "Learner's permit: the logged driving hours",
    text: "Before a license, a driver who got their permit before 18 needs a parent/guardian-signed certification of at least 45 hours of driving, at least 15 of them after sunset.",
    question: 'How many certified hours of practice driving does an under-18 permit holder need, and how many after dark?',
    options: ['45 hours total, at least 15 after sunset', '20 hours total, 5 after sunset', '45 hours total, all in daylight', '100 hours total, at least 15 after sunset'], correct: 0,
    detail: 'A parent, foster parent or guardian certifies at least 45 hours of driving, at least 15 after sunset (\u00a7 46.2-335(B)).' },

  { id: 'provisional-definition', stage: 2, label: 'What "provisional" means',
    text: "The first license issued to anyone under 18 is, by law, a provisional driver's license \u2014 the same card as a standard license, but carrying passenger and curfew restrictions until the holder turns 18.",
    question: 'What is a Virginia "provisional" driver\u2019s license?',
    options: ["The first license issued to a driver under 18, with extra restrictions until 18", 'A temporary paper license mailed before the real card arrives', 'A license only valid in your home county', 'A license that requires a co-signer for life'], correct: 0,
    detail: 'By statute, the initial license issued to anyone under 18 is deemed a provisional driver\u2019s license (\u00a7 46.2-334.01(B)).' },

  { id: 'provisional-passengers', stage: 2, label: 'Provisional license: passenger limit',
    text: "As a provisional driver under 18, you may carry only one passenger under 21 (family exempt). After you've held the license one year, you may carry up to three passengers under 21 only when: going to/from a school-sponsored activity, a licensed driver 21+ is in the front passenger seat, or it's an emergency.",
    question: 'After holding a provisional license one year, when can you carry up to 3 passengers under 21?',
    options: ["Only for school activities, with a 21+ licensed driver riding along, or an emergency", 'Any time, no conditions', 'Only on weekends', 'Never \u2014 the 1-passenger limit never changes'], correct: 0,
    detail: 'The 1-passenger limit (family exempt) is permanent in the first year; after that it rises to 3 only under those three conditions (\u00a7 46.2-334.01(B)).' },

  { id: 'provisional-curfew', stage: 2, label: 'Provisional license: curfew',
    text: "A provisional license holder may not drive between midnight and 4 a.m., except to/from work, a school/civic/religious-sponsored supervised activity, with a licensed parent/guardian or spouse 18+ in the front seat, or in an emergency (including as a volunteer firefighter/EMS responder).",
    question: 'What are the exceptions to a provisional driver\u2019s midnight\u20134 a.m. curfew?',
    options: ['Work, a supervised school/civic/religious activity, a licensed 18+ parent/guardian/spouse riding along, or an emergency', 'There are no exceptions', 'Only driving home from a job', 'Only with written permission from DMV'], correct: 0,
    detail: 'Virginia lists four exceptions to the provisional curfew (\u00a7 46.2-334.01(C)): work, a sponsored supervised activity, riding with a qualifying licensed adult in the front seat, or an emergency.' },

  { id: 'provisional-graduate', stage: 2, label: 'Graduating off provisional restrictions',
    text: "You don't apply for anything or retest: the provisional passenger and curfew restrictions simply expire by law on your 18th birthday, and the same card becomes an unrestricted license.",
    question: 'How does a Virginia provisional driver "graduate" to an unrestricted license?',
    options: ['The restrictions expire automatically at 18 \u2014 no new test or application needed', 'They must retake the road test at 18', 'They must apply for a new license class', 'They must complete a second driver education course'], correct: 0,
    detail: 'The provisional restrictions "expire on the holder\u2019s eighteenth birthday" by statute \u2014 nothing to apply for (\u00a7 46.2-334.01(D)).' },

  { id: 'standard-adult-path', stage: 3, label: 'Getting a first license as an adult (18+)',
    text: "If you're 18 or older and have never held any license, you must either hold a learner's permit at least 60 days, or complete a state-approved driver education program while holding the permit \u2014 no 9-month wait and no hours log like the under-18 path.",
    question: 'As a first-time applicant who is already 18+, what must you do before the road test?',
    options: ['Hold a learner\u2019s permit 60 days, OR complete driver education while holding the permit', 'Hold a permit for 9 months and log 45 driving hours, same as a minor', 'Nothing \u2014 adults skip the permit stage entirely', 'Hold a permit for exactly 1 year'], correct: 0,
    detail: 'Adult first-time applicants (pre-2027 rule) need only a 60-day permit hold or a driver-education course \u2014 not the minor\u2019s 9-month/45-hour path.' },

  { id: 'standard-2027-change', stage: 3, label: 'What changes January 1, 2027',
    text: "Starting Jan. 1, 2027, first-time applicants who are 18 through 20 must hold the learner's permit at least 90 days AND complete a state-approved driver education program (both required, not either/or). Applicants 21 and older keep the 60-day-or-driver-ed choice; under-18 rules are unchanged.",
    question: 'Starting January 1, 2027, what do new Virginia driving rules require of first-time applicants aged 18\u201320?',
    options: ['A 90-day permit hold AND driver education (both required)', 'Nothing changes for this age group', 'A 60-day permit hold only, same as before', 'They must wait until age 21'], correct: 0,
    detail: 'The Jan. 1, 2027 change tightens the 18\u201320 path to a mandatory 90-day hold plus driver education; 21+ keeps the 60-day-or-driver-ed option.' },

  { id: 'restricted-license', stage: 4, label: 'The Virginia "restricted license" (court-ordered)',
    text: "Virginia has no separate \"hardship\" or \"farm use\" license class for driving privileges. The real mechanism with that name is a restricted license: a court (or, for certain probation violations, DMV) grants limited driving privileges after a suspension or revocation \u2014 commonly for a first DUI, reckless driving, or underage alcohol/drug convictions \u2014 for specific purposes like work, school, or medical care. A separate DMV-issued farm use placard exempts certain farm vehicles from registration, but that's a vehicle rule, not a driver's-license class.",
    question: 'What is a Virginia "restricted license" actually for?',
    options: ['Limited driving privileges a court (or DMV) grants after a license suspension/revocation, for specific purposes', 'A special license class for farm work, separate from a standard license', 'A beginner license for teens who cannot afford driver education', 'A permanent license with no renewal needed'], correct: 0,
    detail: 'A restricted license is a court- or DMV-granted privilege during a suspension/revocation (Code of Virginia \u00a7 46.2-392, \u00a7 18.2-271.1), not a standing license class for farm or hardship use \u2014 Virginia\u2019s farm use placard is a vehicle-registration exemption, unrelated to driver licensing.' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const STAGE_NAME = { 1: 'Learner\u2019s permit', 2: 'Provisional license', 3: 'Standard license', 4: 'Restricted license' };
const STAGE_COLOR = { 1: '#2fb8c9', 2: '#f2a900', 3: '#4caf50', 4: '#d7263d' };

function shuffle(list, rng) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---- prompts ----------------------------------------------------------------
// Every item has one canonical multiple-choice fact check; options are
// shuffled per draw with ctx.rng so the right answer's position varies.
function factPrompt(item, rng) {
  const order = shuffle(item.options.map((_, i) => i), rng);
  const options = order.map((i) => ({ label: item.options[i] }));
  const right = order.indexOf(item.correct);
  return {
    items: [item.id], label: item.label, topic: STAGE_NAME[item.stage],
    question: item.question, hint: 'Press 1-4.',
    scene: { stage: item.stage }, answer: { type: 'choose', options },
    text: item.options[item.correct], solution: right,
    check: (i) => ({ correct: i === right, expected: right, detail: item.detail })
  };
}

function makePrompt(item, rng) { return factPrompt(item, rng); }

// ---- drawing ----------------------------------------------------------------
// renderScene draws a plain stage badge: a rounded rect numbered 1-4 in the
// stage's color. No words on the drawing; the question and options carry
// the facts, and the item's label/stage name only show after the answer.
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
  const svg = el('svg', { viewBox: '0 0 120 120', width: s, height: s, role: 'img', 'aria-label': 'A license-ladder stage marker' });
  const color = STAGE_COLOR[scene.stage] || '#9aa7ad';
  // the ladder: four rungs, the current stage's rung lit
  for (let i = 1; i <= 4; i++) {
    const y = 100 - (i - 1) * 24;
    svg.append(el('rect', { x: 20, y: y - 6, width: 80, height: 10, rx: 3, fill: i === scene.stage ? color : '#2a2a30' }));
  }
  svg.append(el('rect', { x: 14, y: 10, width: 6, height: 100, fill: '#555' }));
  svg.append(el('rect', { x: 100, y: 10, width: 6, height: 100, fill: '#555' }));
  svg.append(el('circle', { cx: 60, cy: 100 - (scene.stage - 1) * 24 - 1, r: 11, fill: color, stroke: '#0a0a0c', 'stroke-width': 2 }));
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'license-ladder',
  kind: 'visual',
  title: 'Noncommercial license ladder',
  summary: "Learner's permit to provisional to standard license: what each stage restricts, what it requires, and how you move up.",
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'The license ladder', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
  autoLevel() { return this.levels[0]; },
  itemById: (id) => BY_ID.get(id) || null,
  gridLabel: (item) => ({ big: String(item.stage), small: STAGE_NAME[item.stage] }),
  intro(itemId) {
    const item = BY_ID.get(itemId);
    return { title: item.label, text: item.text, scene: { stage: item.stage }, answer: item.options[item.correct] };
  },
  renderScene,
  keysLine: 'Keys: 1-4 pick an answer \u00b7 ?: show the answer \u00b7 Esc: pause',
  sources: [
    { title: 'Code of Virginia \u00a7 46.2-335 \u2014 Learner\u2019s permits', url: 'https://law.lis.virginia.gov/vacodefull/title46.2/subtitleII/' },
    { title: 'Code of Virginia \u00a7 46.2-335.2 \u2014 Minimum permit holding period', url: 'https://law.lis.virginia.gov/vacodefull/title46.2/subtitleII/' },
    { title: 'Code of Virginia \u00a7 46.2-334.01 \u2014 Provisional license restrictions', url: 'https://law.lis.virginia.gov/vacodefull/title46.2/subtitleII/' },
    { title: 'Code of Virginia \u00a7 46.2-392 \u2014 Restricted license after suspension', url: 'https://law.lis.virginia.gov/vacode/46.2-392/' },
    { title: 'Virginia DMV: Apply for a Learner\u2019s Permit', url: 'https://www.dmv.virginia.gov/licenses-ids/learners/apply' },
    { title: 'Virginia DMV: Teen Driving Restrictions', url: 'https://www.dmv.virginia.gov/licenses-ids/learners/restrictions' },
    { title: 'Virginia DMV: Restricted Driving Privileges', url: 'https://www.dmv.virginia.gov/licenses-ids/license/reinstate/restrict-privs' }
  ]
};
