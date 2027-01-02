// Course: Chauffeur & livery driving in Virginia — Virginia repealed its
// separate "chauffeur's license" in 1989 (former § 46.2-338), so livery
// driving today (taxis, limousines, and rideshare/transportation network
// companies) runs on the Regulation of Passenger Carriers chapter instead.
// This course focuses on the modern rideshare/TNC partner requirements,
// the closest thing Virginia has to a livery driver rulebook. It imports
// nothing, so it can be copied as-is into another pack.
//
// Scope: Code of Virginia Title 46.2, Chapter 20 (Regulation of Passenger
// Carriers), Article 15 (Transportation Network Companies), §§ 46.2-2099.48
// and 46.2-2099.49. This is Virginia's TNC/livery floor, not every city's
// taxi/limousine ordinance or every other state's rule.
//
// Facts: fetched live from law.lis.virginia.gov (Virginia's official state
// law portal) — §§ 46.2-100, 46.2-338, 46.2-2099.48, 46.2-2099.49. See
// docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'tnc-prearranged-match', group: 1, label: 'A TNC ride must be prearranged and matched',
    text: 'Code of Virginia \u00a7 46.2-2099.48(A) requires a transportation network company (TNC) and its TNC partner to provide rides only on a prearranged basis, and only after the company\u2019s digital platform has matched the partner to that specific passenger \u2014 no street hails, no picking up a rider the platform never matched.',
    question: 'Per \u00a7 46.2-2099.48(A), how must a TNC ride be arranged?',
    options: ['Prearranged and matched to the passenger through the company\u2019s digital platform', 'By street hail, same as a taxicab', 'However the driver and passenger privately agree', 'Only through a dispatcher phone call'], correct: 0,
    detail: '\u00a7 46.2-2099.48(A): a TNC partner may not transport a passenger unless the transportation network company has matched that partner to the passenger through its digital platform \u2014 the defining difference from a taxicab\u2019s street hail.' },

  { id: 'tnc-cash-fare-ban', group: 1, label: 'Fares run through the app, with one narrow exception',
    text: 'Code of Virginia \u00a7 46.2-2099.48(B) requires fares to be collected electronically through the digital platform; a TNC partner may not accept cash directly from a passenger, except for a narrow, specifically authorized paratransit arrangement with a transit system where the fare amount, collection authorization, and receipt/accounting are all controlled through the platform.',
    question: 'Per \u00a7 46.2-2099.48(B), can a TNC partner generally accept cash directly from a rider?',
    options: ['No \u2014 fares must run through the digital platform, with only a narrow transit-paratransit exception', 'Yes, cash is always acceptable if the rider prefers it', 'Yes, but only on weekends', 'No exception exists under any circumstance'], correct: 0,
    detail: '\u00a7 46.2-2099.48(B): electronic payment through the platform is the rule; the only carve-out is a transit system\u2019s paratransit contract where the platform still controls the authorized amount, collection, and receipt/accounting.' },

  { id: 'tnc-partner-removal', group: 1, label: 'Known violations mean removal for at least a year',
    text: 'Code of Virginia \u00a7 46.2-2099.48(C) requires a transportation network company that knows a TNC partner has violated the prearranged-ride or electronic-fare rules to remove that partner from its digital platform for at least one year \u2014 not a warning, a mandatory minimum removal period.',
    question: 'Per \u00a7 46.2-2099.48(C), what must a TNC do once it knows a partner violated subsection A or B?',
    options: ['Remove the partner from its platform for at least one year', 'Issue a written warning only', 'Reduce the partner\u2019s pay for 30 days', 'Nothing is required unless law enforcement also acts'], correct: 0,
    detail: '\u00a7 46.2-2099.48(C): a TNC with knowledge of a violation \u201cshall remove the TNC partner from the transportation network company\u2019s digital platform for at least one year\u201d \u2014 a mandatory floor, not a discretionary option.' },

  { id: 'tnc-age-license-baseline', group: 2, label: 'Baseline: 21 years old and a valid license',
    text: 'Code of Virginia \u00a7 46.2-2099.49(A) requires a transportation network company to confirm, before ever authorizing someone as a TNC partner, that the person is at least 21 years old and holds a valid driver\u2019s license \u2014 the floor every other background requirement builds on.',
    question: 'Per \u00a7 46.2-2099.49(A), what are the two baseline facts a TNC must confirm before authorizing a partner?',
    options: ['The person is at least 21 years old and holds a valid driver\u2019s license', 'The person owns their vehicle outright', 'The person has a commercial driver\u2019s license', 'The person has five years of driving experience'], correct: 0,
    detail: '\u00a7 46.2-2099.49(A): age 21+ and a valid driver\u2019s license are confirmed before authorization \u2014 no commercial license or vehicle-ownership requirement appears in this section.' },

  { id: 'tnc-annual-recheck', group: 2, label: 'Background checks repeat every year, not just once',
    text: 'Code of Virginia \u00a7 46.2-2099.49(B)(1)-(2) requires a transportation network company to run the criminal history check and the driving history report before authorizing a partner AND at least once every year after \u2014 a one-time check at hiring does not satisfy the statute.',
    question: 'Per \u00a7 46.2-2099.49(B), how often must a TNC re-run a partner\u2019s criminal history and driving history checks?',
    options: ['Before authorization, and at least once every year after', 'Only once, at the time of initial authorization', 'Only if a passenger files a complaint', 'Every five years'], correct: 0,
    detail: '\u00a7 46.2-2099.49(B)(1)-(2): both the criminal history records check and the driving history research report recur \u201cat least once every year after authorizing\u201d \u2014 an ongoing duty, not a one-time gate.' },

  { id: 'tnc-background-check-scope', group: 2, label: 'What the background check has to cover',
    text: 'Code of Virginia \u00a7 46.2-2099.49(B) requires the criminal history check to include a multi-state/multi-jurisdiction criminal records database search, plus a separate verification that the person is not listed on the Sex Offender and Crimes Against Minors Registry or the Dru Sjodin National Sex Offender Public Website.',
    question: 'Per \u00a7 46.2-2099.49(B), besides a multi-state criminal records search, what else must the TNC verify?',
    options: ['That the person is not listed on the state or the national sex offender registry', 'That the person has a college degree', 'That the person speaks English fluently', 'That the person has never changed addresses'], correct: 0,
    detail: '\u00a7 46.2-2099.49(B)(3): the TNC must verify the person is not listed on the Sex Offender and Crimes Against Minors Registry or the Dru Sjodin National Sex Offender Public Website, on top of the multi-state criminal records search.' },

  { id: 'tnc-violent-felony-permanent-bar', group: 2, label: 'Some disqualifiers never expire',
    text: 'Code of Virginia \u00a7 46.2-2099.49(C)(1)-(2) permanently bars authorization if the person must register as a sex offender (or is listed on the Dru Sjodin site) or has EVER been convicted of or pled guilty/no contest to a violent felony under \u00a7 17.1-805(C) \u2014 no lookback window limits these two, unlike the offenses that follow.',
    question: 'Per \u00a7 46.2-2099.49(C)(1)-(2), is there a time limit on how long ago a disqualifying violent felony or sex-offender listing must be?',
    options: ['No \u2014 these two disqualifiers apply no matter how long ago, with no lookback window', 'Yes, only convictions within the last 3 years count', 'Yes, only convictions within the last 7 years count', 'Yes, only convictions within the last 10 years count'], correct: 0,
    detail: '\u00a7 46.2-2099.49(C)(1)-(2) has no time limit \u2014 unlike subdivisions 3 and 4, which use 7-year and 3-year lookback windows, a sex-offender-registry listing or an ever-committed violent felony bars authorization permanently.' },

  { id: 'tnc-seven-year-lookback', group: 3, label: 'A 7-year lookback for felonies, DUI, and license revocation',
    text: 'Code of Virginia \u00a7 46.2-2099.49(C)(3) and (C)(5) disqualify a person for 7 years after a conviction/plea for any other felony, a DUI-family offense (\u00a7\u00a7 18.2-266, 18.2-266.1, 18.2-272, or 46.2-341.24), a license revocation under \u00a7 46.2-389 or 46.2-391, assault on a transportation worker, or a protective-order violation in an abuse case.',
    question: 'Per \u00a7 46.2-2099.49(C)(3) and (C)(5), roughly how far back does this set of disqualifiers reach?',
    options: ['7 years for things like a DUI-family conviction, an other felony, a license revocation, or a protective-order violation', '1 year, covering only moving violations', '3 years, the same window as reckless driving', 'There is no time limit on this set'], correct: 0,
    detail: '\u00a7 46.2-2099.49(C)(3): \u201cwithin the preceding seven years\u201d covers other felonies, DUI-family offenses, certain license revocations, and assault on a transportation worker; (C)(5) adds a 7-year window for protective-order violations in abuse cases.' },

  { id: 'tnc-three-year-lookback', group: 3, label: 'A shorter 3-year lookback for moving-record offenses',
    text: 'Code of Virginia \u00a7 46.2-2099.49(C)(4) uses a shorter 3-year lookback to disqualify someone with 3+ moving violations, eluding a law-enforcement officer, reckless driving, driving without a valid/current license under \u00a7 46.2-301, or refusing a chemical test for alcohol/drugs.',
    question: 'Per \u00a7 46.2-2099.49(C)(4), which of these is an example of a 3-year-lookback disqualifier?',
    options: ['Three or more moving violations, or refusing a chemical alcohol/drug test', 'A single parking ticket', 'A speeding ticket more than 10 years old', 'A car accident with no citation issued'], correct: 0,
    detail: '\u00a7 46.2-2099.49(C)(4) lists three-or-more moving violations, eluding police, reckless driving, driving under \u00a7 46.2-301, and chemical-test refusal as the 3-year-lookback set \u2014 shorter than the 7-year window covering felonies and DUI.' },

  { id: 'tnc-zero-tolerance-policy', group: 3, label: 'A mandatory zero-tolerance drug/alcohol policy',
    text: 'Code of Virginia \u00a7 46.2-2099.49(D) requires a transportation network company to employ a zero-tolerance policy on drug and alcohol use by its partners, and to publish notice of that policy on its website and its digital platform \u2014 a standing company-wide duty, separate from the background-check disqualifiers.',
    question: 'Per \u00a7 46.2-2099.49(D), what policy must a TNC maintain and publish notice of?',
    options: ['A zero-tolerance policy on drug and alcohol use by TNC partners', 'A policy allowing moderate alcohol use off-duty', 'A policy requiring partners to carry their own insurance only', 'A policy limiting rides to daytime hours'], correct: 0,
    detail: '\u00a7 46.2-2099.49(D): the company \u201cshall employ a zero-tolerance policy with respect to the use of drugs and alcohol by TNC partners and shall include a notice concerning the policy on its website and associated digital platform.\u201d' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const GROUP_NAME = { 1: 'What makes a ride a TNC ride', 2: 'Who gets authorized', 3: 'What disqualifies a partner' };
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
// renderScene draws a plain sedan icon with a colored roof-light/plaque chip.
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
  const svg = el('svg', { viewBox: '0 0 120 120', width: s, height: s, role: 'img', 'aria-label': 'A sedan with a colored roof-light plaque' });
  const color = GROUP_COLOR[scene.group] || '#9aa7ad';
  svg.append(el('rect', { x: 0, y: 0, width: 120, height: 120, fill: '#111216' }));
  svg.append(el('rect', { x: 18, y: 56, width: 84, height: 22, rx: 4, fill: '#2c2f34', stroke: '#3a3f46', 'stroke-width': 2 }));
  svg.append(el('path', { d: 'M34 56 L44 38 L76 38 L86 56 Z', fill: '#2c2f34', stroke: '#3a3f46', 'stroke-width': 2 }));
  svg.append(el('rect', { x: 54, y: 30, width: 12, height: 8, rx: 2, fill: color }));
  svg.append(el('circle', { cx: 36, cy: 80, r: 7, fill: '#3a3f46' }));
  svg.append(el('circle', { cx: 84, cy: 80, r: 7, fill: '#3a3f46' }));
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'chauffeur-livery',
  kind: 'visual',
  title: 'Chauffeur & livery driving (Virginia TNC rules)',
  summary: 'Virginia repealed its own chauffeur\u2019s license in 1989; today\u2019s closest livery rulebook is the rideshare/TNC statute \u2014 prearranged-only rides, annual background rechecks, permanent and time-limited disqualifiers, and a mandatory zero-tolerance drug/alcohol policy.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Chauffeur & livery driving', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'Code of Virginia \u00a7 46.2-338 \u2014 Repealed (former chauffeur\u2019s license requirement)', url: 'https://law.lis.virginia.gov/vacode/46.2-338/' },
    { title: 'Code of Virginia \u00a7 46.2-2099.48 \u2014 General operational requirements for TNCs and TNC partners', url: 'https://law.lis.virginia.gov/vacode/46.2-2099.48/' },
    { title: 'Code of Virginia \u00a7 46.2-2099.49 \u2014 Requirements for TNC partners; background screening; drug and alcohol policy', url: 'https://law.lis.virginia.gov/vacode/46.2-2099.49/' }
  ]
};
