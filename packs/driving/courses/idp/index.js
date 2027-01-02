// Course: International Driving Permit (IDP) — what it actually is (a
// translation document, not a separate license to drive), who is
// authorized to issue one in the US, and the practical limits on when
// and how it's used. It imports nothing, so it can be copied as-is into
// another pack.
//
// Scope: the US Department of State's authorization of issuing
// organizations, AAA's own published IDP program rules, and the 1949
// Geneva Convention on Road Traffic that gives the IDP its international
// recognition. This is the US-issued IDP (for US license holders), not
// every country's own domestic international-permit scheme.
//
// Facts: fetched live from aaa.com/vacation/idpf.html (AAA's official
// IDP program page, which states its own US Department of State
// authorization and program rules). See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'idp-translation-not-license', group: 1, label: 'An IDP is a translation, not a separate license',
    text: 'An International Driving Permit is not a license to drive on its own — it translates the information on your home driver\u2019s license into 10 languages so it can be read by officials abroad. It is only valid when carried together with a valid driver\u2019s license; it never replaces one.',
    question: 'What does an International Driving Permit actually do?',
    options: ['Translates your driver\u2019s license information into 10 languages; it is not a license itself', 'Replaces your home driver\u2019s license entirely', 'Grants you a new, higher license class', 'Lets you drive without ever holding a driver\u2019s license'], correct: 0,
    detail: 'An IDP is a translation document. It has no standing on its own — it must always be presented together with the valid driver\u2019s license it translates.' },

  { id: 'idp-must-accompany-license', group: 1, label: 'It only works alongside a valid license, never alone',
    text: 'AAA issues International Driving Permits only to people who already hold a valid U.S. driver\u2019s license, and an IDP is only valid when carried together with that license. Someone cannot be issued a US-accompanying IDP without a valid US driver\u2019s license to go with it.',
    question: 'Can a person get a US-issued IDP without a valid U.S. driver\u2019s license?',
    options: ['No \u2014 an IDP is only issued and valid alongside a current U.S. driver\u2019s license', 'Yes, anyone over 18 can get one regardless of license status', 'Yes, but only if they pay an extra fee', 'No exception exists for active-duty military either'], correct: 0,
    detail: 'AAA\u2019s own program rules state it issues IDPs only to holders of a valid U.S. driver\u2019s license \u2014 for example, it cannot issue one to a visitor holding a license from the United Kingdom.' },

  { id: 'idp-geneva-convention', group: 1, label: 'Its recognition comes from a 1949 treaty',
    text: 'The International Driving Permit\u2019s recognition across roughly 150 countries traces back to the 1949 Geneva Convention on Road Traffic (a United Nations treaty) \u2014 it is not a modern AAA invention, but a decades-old international agreement about recognizing a translated version of a home license.',
    question: 'What treaty underlies international recognition of the IDP?',
    options: ['The 1949 Geneva Convention on Road Traffic', 'A 2015 European Union driving directive', 'The Chicago Convention on international aviation', 'There is no treaty; each country just chooses independently'], correct: 0,
    detail: 'The IDP\u2019s recognition in the roughly 150 countries that honor it comes from the 1949 Geneva Convention on Road Traffic, a United Nations treaty \u2014 not a private company\u2019s own standard.' },

  { id: 'idp-two-authorized-issuers', group: 2, label: 'Only two organizations may issue a US IDP',
    text: 'AAA states it is one of only two organizations officially authorized by the U.S. Department of State to issue International Driving Permits (the other being the American Automobile Touring Alliance, AATA). No other US business or website can lawfully issue one.',
    question: 'How many organizations does AAA say are authorized by the U.S. Department of State to issue IDPs?',
    options: ['Two \u2014 AAA and the American Automobile Touring Alliance (AATA)', 'Any DMV office nationwide', 'Only the U.S. Department of State itself issues them directly', 'Any AAA-approved travel agency'], correct: 0,
    detail: 'AAA\u2019s IDP program page states it is \u201cone of two official organizations authorized by the U.S. Department of State to issue IDPs\u201d \u2014 the other being AATA; a third-party IDP seller outside these two is not authorized.' },

  { id: 'idp-only-for-us-license-holders', group: 2, label: 'AAA issues only to US license holders, not visitors',
    text: 'If someone visiting the United States from another country needs an IDP, AAA cannot issue them one \u2014 AAA\u2019s IDPs are only issued to people who already hold a valid U.S. driver\u2019s license. A visitor holding a foreign license would need an IDP (if any) from their own home country\u2019s authorized issuer instead.',
    question: 'Can a foreign visitor to the US who holds a foreign driver\u2019s license get an IDP from AAA?',
    options: ['No \u2014 AAA issues IDPs only to holders of a valid U.S. driver\u2019s license', 'Yes, as long as they show a passport', 'Yes, if they pay double the normal fee', 'Yes, but only at airport AAA kiosks'], correct: 0,
    detail: 'AAA\u2019s own FAQ is explicit: it issues IDPs only to individuals who hold a valid U.S. driver\u2019s license \u2014 a UK-licensed visitor, for example, cannot get a US AAA-issued IDP.' },

  { id: 'idp-issued-in-usa-only', group: 2, label: 'A US-license IDP can only be issued in the USA',
    text: 'An IDP meant to accompany a U.S. driver\u2019s license can only be issued within the United States \u2014 another country\u2019s issuing authority cannot produce an IDP to pair with a US license, even for a US citizen already traveling abroad (AAA\u2019s "Already Overseas" process still issues and mails it from the US).',
    question: 'Can a foreign country\u2019s own issuing authority produce an IDP to accompany a US driver\u2019s license?',
    options: ['No \u2014 an IDP accompanying a US license can only be issued in the USA', 'Yes, any country\u2019s automobile club can issue one for a US license', 'Yes, but only in Canada and Mexico', 'Yes, through any US embassy abroad'], correct: 0,
    detail: 'AAA states plainly that another country cannot issue an IDP to be used in conjunction with a US driver\u2019s license \u2014 one accompanying a US license can only be issued in the USA, even when the applicant is already overseas.' },

  { id: 'idp-six-month-advance-limit', group: 3, label: 'You can\u2019t get one too far ahead of your trip',
    text: 'AAA\u2019s program rules cap how early an IDP can be issued: it may not be issued more than six months in advance of the desired effective date. Someone planning a trip more than six months out will need to wait and apply closer to departure.',
    question: 'How far in advance of the desired effective date can an IDP be issued, per AAA\u2019s stated rule?',
    options: ['No more than six months in advance', 'No more than one month in advance', 'Any time at all, years in advance', 'It cannot be issued in advance; only on the day of travel'], correct: 0,
    detail: 'AAA\u2019s IDP page states International Driving Permits \u201cmay not be issued more than six (6) months in advance of desired effective date\u201d \u2014 a firm advance-issuance cap, not a same-day-only rule.' },

  { id: 'idp-brazil-iadp-exception', group: 3, label: 'South America is covered, except for long Brazil stays',
    text: 'The standard IDP is valid for South America generally, but Brazil is a stated exception: a stay of 180 days or longer in Brazil requires an IADP (Inter-American Driving Permit) instead of the standard IDP.',
    question: 'For South America, what is the stated exception to using a standard IDP?',
    options: ['Brazil requires an IADP instead, specifically for stays of 180 days or longer', 'Argentina never honors any form of IDP', 'No exception exists anywhere in South America', 'Chile requires a separate permit for any visit at all'], correct: 0,
    detail: 'AAA\u2019s FAQ states the IDP is valid for South America \u201cEXCEPT in Brazil where an IADP is needed for stays 180 days and longer\u201d \u2014 a single, specific carve-out, not a blanket South American exclusion.' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const GROUP_NAME = { 1: 'What an IDP actually is', 2: 'Who can issue one in the US', 3: 'Practical limits on getting one' };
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
// renderScene draws a plain passport-booklet icon with a colored stripe.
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
  const svg = el('svg', { viewBox: '0 0 120 120', width: s, height: s, role: 'img', 'aria-label': 'A small booklet with a colored stripe' });
  const color = GROUP_COLOR[scene.group] || '#9aa7ad';
  svg.append(el('rect', { x: 0, y: 0, width: 120, height: 120, fill: '#111216' }));
  svg.append(el('rect', { x: 32, y: 24, width: 56, height: 76, rx: 3, fill: '#2c2f34', stroke: '#3a3f46', 'stroke-width': 2 }));
  svg.append(el('rect', { x: 32, y: 24, width: 56, height: 10, fill: color }));
  svg.append(el('rect', { x: 40, y: 48, width: 40, height: 4, fill: '#3a3f46' }));
  svg.append(el('rect', { x: 40, y: 58, width: 40, height: 4, fill: '#3a3f46' }));
  svg.append(el('rect', { x: 40, y: 68, width: 28, height: 4, fill: '#3a3f46' }));
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'idp',
  kind: 'visual',
  title: 'International Driving Permit (IDP)',
  summary: 'An IDP is a translation of your home license, not a separate license \u2014 issued in the US only by AAA or AATA, only to US license holders, no more than six months before travel.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'International Driving Permit (IDP)', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'AAA \u2014 International Driving Permit program page', url: 'https://www.aaa.com/vacation/idpf.html' },
    { title: '1949 Geneva Convention on Road Traffic (United Nations)', url: 'https://treaties.un.org/pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XI-B-1&chapter=11' }
  ]
};
