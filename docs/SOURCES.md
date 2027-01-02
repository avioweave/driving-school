# Course sources

**AvioWeave Driving School is a working codename, not yet confirmed by Lewis Moten.**

## Course 1: Noncommercial license ladder

Facts in `packs/driving/courses/license-ladder/index.js` are checked against the current (fetched live,
Dec 2026) text of the Code of Virginia and Virginia DMV's own public pages \u2014 not memory:

1. **Code of Virginia Title 46.2, Chapter 3** (Code of Virginia, as amended; effective dates noted where a
   change is scheduled):
   - [\u00a7 46.2-335 Learner's permits](https://law.lis.virginia.gov/vacodefull/title46.2/subtitleII/) \u2014
     minimum application age 15 years 6 months; who may supervise a permit holder (a licensed driver 21+, a
     parent/legal guardian, or a sibling \u2014 including step/half \u2014 18 or older, seated beside the driver and
     able to assist); no more than one passenger under 21 (family exempt); no driving midnight\u20134 a.m.; the
     parent/guardian-certified 45-hour / 15-hours-after-sunset driving log for under-18 applicants.
   - [\u00a7 46.2-335.2 Learner's permits; required before driver's license; minimum holding period](https://law.lis.virginia.gov/vacodefull/title46.2/subtitleII/)
     \u2014 a person under 18 must hold the permit at least 9 months (or until 18, whichever is first) before a
     license.
   - [\u00a7 46.2-334.01 Licenses issued to persons less than 18 years old subject to certain restrictions](https://law.lis.virginia.gov/vacodefull/title46.2/subtitleII/)
     \u2014 the initial license issued under 18 is by law a "provisional driver's license"; its 1-passenger
     (family exempt) limit, rising to 3 under specific conditions after one year; the midnight\u20134 a.m. curfew
     and its four exceptions (work; a supervised school/civic/religious activity; riding with a qualifying
     licensed 18+ parent/guardian/spouse in the front seat; an emergency, including volunteer firefighter/EMS
     response); and that these restrictions "expire on the holder's eighteenth birthday" automatically \u2014 no
     retest or reapplication.
   - [\u00a7 46.2-392 Suspension of license or issuance of a restricted license on conviction of certain offenses](https://law.lis.virginia.gov/vacode/46.2-392/)
     and [\u00a7 18.2-271.1](https://law.lis.virginia.gov/vacode/18.2-271.1/) \u2014 the actual legal basis for a
     Virginia "restricted license": a court-ordered (or, for certain DMV probation violations, DMV-granted)
     limited driving privilege issued **after** a suspension or revocation, for specific purposes (work, school,
     medical care, an alcohol safety program, etc.), not a standing license class.
2. **Virginia DMV public pages** (dmv.virginia.gov, fetched live):
   - [Apply for a Learner's Permit](https://www.dmv.virginia.gov/licenses-ids/learners/apply) \u2014 the adult
     (18+) first-time-applicant path (hold the permit 60 days, or complete a driver-education program while
     holding it \u2014 no 9-month wait or hours log, unlike the under-18 path), and the **January 1, 2027** change:
     applicants aged 18\u201320 will need a 90-day permit hold **and** driver education (both required); applicants
     21+ keep the 60-day-or-driver-education choice; under-18 rules are unchanged.
   - [Teen Driving Restrictions](https://www.dmv.virginia.gov/licenses-ids/learners/restrictions) \u2014
     plain-language statement of the curfew and passenger rules above, confirming the statute's text.
   - [Restricted Driving Privileges](https://www.dmv.virginia.gov/licenses-ids/license/reinstate/restrict-privs)
     \u2014 confirms restricted licenses are granted by a court or by DMV only after a suspension/revocation
     (DUI, reckless driving, underage alcohol/drug offenses, certain probation violations), never as a general
     "hardship" or farm-use license class.

### A correction made during fact-checking

The original planning note for this course (`avioweave/avioweave`'s `NEW-SCHOOLS-PLAN.md`) described stage 4 as
a "hardship/farm license (agricultural-use exception)." Live fact-checking against the Code of Virginia and
Virginia DMV found **no such license class exists in Virginia**: there is a DMV-issued *farm use placard*, but
it exempts certain unregistered farm vehicles (panel trucks, pickups, SUVs under 7,500 lb GVWR) from vehicle
*registration* \u2014 a vehicle rule, unrelated to driver licensing. The actual Virginia mechanism that functions
like a "hardship license" is the **restricted license**: a court order (or, narrowly, a DMV grant) restoring
limited driving privileges after a suspension or revocation. Stage 4 of this course teaches the real restricted-
license mechanism and explicitly corrects the farm-license assumption, rather than building fictional content.
Other states do have true agricultural/hardship permit classes for minors; if a future course adds a
state-comparison track, that difference should be called out explicitly rather than assumed to apply to Virginia.

## Courses 2\u20136: safety-and-conditions topics

Facts in each of these courses are checked against the current (fetched live, Jan 2027) text of the Code of
Virginia, Virginia DOT/DMV public pages, and NHTSA.gov \u2014 not memory.

### Defensive driving basics (`packs/driving/courses/defensive-driving/index.js`)
- [Virginia DMV Driver's Manual, Section 3: Safe Driving](https://www.dmv.virginia.gov/sites/default/files/forms/dmv39d.pdf)
  \u2014 the speed-based 2/3/4-second following-distance rule, how to measure following distance against a fixed
  point, when to add distance (large vehicles, bad weather, heavy traffic, exiting an expressway, motorcycles/
  bicycles, being tailgated), stopping far enough back to see the vehicle ahead's rear tires, and typical hand/foot
  response times.
- [NHTSA.gov: Road Safety](https://www.nhtsa.gov/road-safety) \u2014 general defensive-driving framing (anticipating
  hazards and other drivers' mistakes).

### Winter driving safety (`packs/driving/courses/winter-driving/index.js`)
- [Virginia Department of Transportation: Winter weather driver safety](https://www.vdot.virginia.gov/travel-traffic/driver-safety/weather/)
  \u2014 clearing the whole vehicle (not just the windshield), following snowplows/spreaders at a safe distance,
  not using cruise control or overdrive on snow/ice, and what to do if stranded (hazard lights, stay with the
  vehicle, run the engine/heater ~10 minutes/hour with a cracked window and a cleared exhaust pipe).
- [Virginia DMV news release: Remove Snow from Vehicles before Driving](https://dmv.virginia.gov/safety/news/news.asp?id=7782)
  \u2014 the recommended 6-second winter following distance (roughly double the normal 3-second baseline).
- [Virginia DOT: Winter weather (snow removal/black ice page)](https://vdot.virginia.gov/media/vdotvirginiagov/travel-and-traffic/driver-safety/weather/Snow-Removal-FAQ_acc.pdf)
  \u2014 black ice forming first on bridges/overpasses/ramps, and the 30\u201345-second slipperiness window after a
  de-icing crew sprays pavement.
- [NHTSA: Winter driving tips](https://www.nhtsa.gov/winter-driving-tips).

### Distracted driving awareness (`packs/driving/courses/distracted-driving-awareness/index.js`)
- [Code of Virginia \u00a7 46.2-818.2 \u2014 Use of handheld personal communications devices](https://law.lis.virginia.gov/vacode/title46.2/chapter8/section46.2-818.2/)
  \u2014 the all-driver handheld ban effective Jan. 1, 2021; the listed exceptions (emergency-vehicle operators on
  duty, lawfully parked/stopped, reporting an emergency, amateur/CB radio, certain VDOT safety/incident-management
  operators); the $125 first-offense fine (with a driver-improvement-clinic option on a first offense only), the
  $250 second/later-offense fine, and the mandatory $250 work-zone fine.
- [Virginia DMV: Distracted Driving](https://www.dmv.virginia.gov/safety/programs/drinking/distracted-driving) \u2014
  confirms the effective date and that navigation use is allowed only without holding the device and without
  entering data into it while moving.
- [NHTSA: Distracted Driving](https://www.nhtsa.gov/risky-driving/distracted-driving) \u2014 the visual/manual/
  cognitive distraction framework.

### Work zone safety (`packs/driving/courses/work-zone-safety/index.js`)
- [Code of Virginia \u00a7 46.2-878.1 \u2014 Maximum speed limits in highway work zones](https://law.lis.virginia.gov/vacode/title46.2/chapter8/section46.2-878.1/)
  \u2014 the legal definition of a "highway work zone," the up-to-$500 fine for exceeding a marked work-zone speed
  limit with workers present, and the preserved ability to prosecute reckless driving separately.
- [Code of Virginia \u00a7 46.2-808.3 \u2014 Violations committed within a highway work zone](https://law.lis.virginia.gov/vacode/title46.2/chapter8/section46.2-808.3/)
  \u2014 the $300 minimum fine for a first-offense moving violation in a marked, worker-present work zone, rising
  to $500 for a later offense and $750 when that later offense falls within the same 12 months as another one.
- \u00a7 46.2-818.2(E) (above) \u2014 the mandatory $250 work-zone handheld-device fine.
- [FHWA: Work zone safety](https://www.fhwa.dot.gov/workzones/) \u2014 general work-zone driving practice (merging
  early for a lane closure, extra space and attention).

### School bus stop law (`packs/driving/courses/school-bus-stop-law/index.js`)
- [Code of Virginia \u00a7 46.2-859 \u2014 Passing a stopped school bus; prima facie evidence](https://law.lis.virginia.gov/vacode/title46.2/chapter8/section46.2-859/)
  \u2014 the stop-from-any-direction requirement, remaining stopped until all passengers are clear and the bus
  moves again, the reckless-driving classification (up to 12 months in jail and/or up to a $2,500 fine, plus
  possible license suspension/vehicle impoundment), the divided-highway exception (a real physical barrier or
  unpaved median, not a painted line), and the school-property crossing-guard exception.
- [Code of Virginia \u00a7 46.2-1089 \u2014 Paint and lettering on school bus](https://law.lis.virginia.gov/vacode/title46.2/chapter10/section46.2-1089/)
  and [\u00a7 46.2-1090 \u2014 School bus warning devices](https://law.lis.virginia.gov/vacode/title46.2/chapter10/section46.2-1090/)
  \u2014 the yellow paint/8-inch-lettering/warning-device requirements that legally make a vehicle a "school bus"
  under the stop law.
- [Virginia DMV: School Bus Safety](https://www.dmv.virginia.gov/safety/programs/school-bus) \u2014 amber vs. red
  flashing lights, and that the stop requirement can still apply even if the warning lights have not yet activated.

## Traffic stops: what to expect and how to stay safe (`traffic-stops-safety`)

Scoped explicitly to civilian-facing public-safety material only (a state DMV manual's own "if you're pulled
over" section) \u2014 never framed from a law-enforcement-tactics angle. Drawn from:

- [Virginia DMV Driver's Manual (dmv39)](https://www.dmv.virginia.gov/sites/default/files/forms/dmv39.pdf),
  Section 3: Safe Driving \u2014 the "Stopping" subsection ("at the direction of a police officer," and the
  Class 4 felony for causing a fatal pursuit by not stopping) and the "Traffic Stops" subsection (remain calm;
  pull to the side and park; stay in the vehicle unless asked out; flashers, and interior lights at night; turn
  off engine/radio/devices; roll down the window; keep seat belts fastened; hands in plain view, preferably on
  the wheel; no movements that look like reaching or hiding something; carry license/registration/insurance and
  reach for them slowly with one hand on the wheel; ask to see ID if the officer is in an unmarked car or not in
  uniform; answer questions fully and save disagreement for court; signing the citation is not an admission of
  guilt, and refusing to sign may lead to arrest or being required to go to the police station).

## Commercial Driver's License (CDL) basics (`cdl-basics`)

Facts checked against the current (fetched live, Jan 2027) text of 49 CFR Part 383 (FMCSA) on eCFR \u2014 federal
minimum standards only, not any one state's own CDL manual:

- [49 CFR 383.91 \u2014 Commercial motor vehicle groups](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-F/section-383.91)
  \u2014 Group A (combination vehicle: GCWR \u2265 26,001 lb, towing a unit over 10,000 lb GVWR), Group B (heavy
  straight vehicle: single vehicle \u2265 26,001 lb GVWR), Group C (small vehicle: under the A/B thresholds but
  designed for 16+ passengers including the driver, or used to transport placarded hazardous materials).
- [49 CFR 383.111 \u2014 Required knowledge](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-G/section-383.111)
  \u2014 the 20 general knowledge areas every CMV operator must be tested on.
- [49 CFR 383.113 \u2014 Required skills](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-G/section-383.113)
  \u2014 pre-trip inspection skills (identifying safety-related parts and what to check on each) and basic vehicle
  control skills (starting/stopping smoothly, backing straight and on a curve, turning, shifting).
- [49 CFR 383.25 \u2014 Commercial learner's permit (CLP)](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-B/section-383.25)
  \u2014 the CLP as a precondition to a first CDL or a skills-test-requiring upgrade, and the 14-day minimum hold
  before the CDL skills test is allowed.
- [49 CFR 383.21 \u2014 Number of drivers' licenses](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-B/section-383.21)
  \u2014 the absolute one-license-at-a-time rule for anyone who operates a CMV.
- [49 CFR 383.93 \u2014 Endorsements](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-F/section-383.93)
  \u2014 the three endorsements a CLP may ever carry (P, S, N); all other federal endorsements are CDL-only.

## CDL endorsements (`cdl-endorsements`)

Facts checked against the current (fetched live, Jan 2027) text of 49 CFR Part 383 (FMCSA) on eCFR, via the
eCFR versioner API (ecfr.gov's own site blocks automated browser access with a CAPTCHA, so the structured XML
API was used instead) \u2014 federal minimum standards only:

- [49 CFR 383.93 \u2014 Endorsements](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-F/section-383.93)
  \u2014 the five endorsement categories (double/triple trailers, passenger, tank vehicle, hazardous materials,
  school bus) and which test(s) each requires: double/triple trailers, tank vehicle and hazardous materials each
  need a knowledge test only; passenger and school bus each need a knowledge test AND a skills test.
- [49 CFR 383.153 \u2014 Information on the CLP and CDL documents and applications](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-J/section-383.153)
  \u2014 the letter codes printed on the CDL itself: T (double/triple trailers), P (passenger), N (tank vehicle),
  H (hazardous materials), X (tank vehicle + hazardous materials combined), S (school bus).
- [49 CFR 383.141 \u2014 Hazardous materials endorsement: general](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-I/section-383.141)
  \u2014 a State may not issue/renew/upgrade/transfer an H endorsement unless TSA determines the applicant is not a
  security risk, or the applicant holds a valid TWIC; renewal (and the TSA screening with it) is required at
  least every 5 years.

## Motorcycle (Class M) (`motorcycle-class-m`)

Facts checked against the current text of the Code of Virginia, Title 46.2, fetched live from
law.lis.virginia.gov (Virginia's official state law portal) \u2014 Virginia only, not a generic
national rule:

- [\u00a7 46.2-328 \u2014 Endorsements, classifications, and restrictions](https://law.lis.virginia.gov/vacode/46.2-328/)
  \u2014 motorcycle driving is a classification/endorsement added to the regular driver's license;
  Virginia issues no separate standalone "Class M" license document.
- [\u00a7 46.2-337 \u2014 Examination and road test required for license to operate motorcycle](https://law.lis.virginia.gov/vacode/46.2-337/)
  \u2014 the special written-material-plus-road-test exam required before driving a motorcycle on a
  Virginia highway; separate, distinct road tests for two-wheeled vs. three-wheeled motorcycles;
  failing the road test twice bars the classification until completing a licensed rider safety
  training course; the Commissioner may waive the written and/or road test for a course graduate.
- [\u00a7 46.2-910 \u2014 Motorcycle and autocycle operators to wear helmets, etc.](https://law.lis.virginia.gov/vacode/46.2-910/)
  \u2014 every operator and passenger must wear a protective helmet meeting a Snell/ANSI-type standard,
  with no age exemption; the operator must also have eye protection (face shield/glasses/goggles)
  or a windshield/safety glass; selling a non-compliant helmet for Virginia highway use is a Class 4
  misdemeanor.
- [\u00a7 46.2-909 \u2014 Riding on motorcycles, generally](https://law.lis.virginia.gov/vacode/46.2-909/)
  \u2014 a passenger may ride only if the motorcycle is designed to carry more than one person, on a
  proper seat with a footrest; the operator must ride seated on the permanent seat except briefly
  standing on the footpegs when safety requires it.

## Noncommercial Class A/B and trailer towing (`noncommercial-towing`)

Facts checked against 49 CFR \u00a7 383.5, fetched live from law.cornell.edu's e-CFR mirror
(Cornell Legal Information Institute), and the Code of Virginia, Title 46.2, fetched live from
law.lis.virginia.gov (Virginia's official state law portal):

- [49 CFR \u00a7 383.5 \u2014 Definitions](https://www.law.cornell.edu/cfr/text/49/383.5)
  \u2014 the federal Group A commercial motor vehicle (CMV) threshold: gross combination weight
  rating (GCWR) of 26,001 lb or more, inclusive of a towed unit with a gross vehicle weight
  rating (GVWR) of more than 10,000 lb; both conditions required together.
- [\u00a7 46.2-341.4 \u2014 Definitions](https://law.lis.virginia.gov/vacode/46.2-341.4/)
  \u2014 Virginia's CDL statute mirrors the identical 26,001 lb / 10,000 lb weight thresholds,
  applying "whether or not it is used in a commercial or profit-making activity," but then
  excludes (1) personal/recreational use by an individual, (2) a narrowly-qualified farm
  vehicle (farmer-controlled, exclusive farm use, not a common/contract carrier, within 150
  miles), and (3) vehicles operated for military purposes \u2014 three separate exclusions.
- [\u00a7 46.2-1068 \u2014 Emergency or parking brakes](https://law.lis.virginia.gov/vacode/46.2-1068/)
  \u2014 every motor vehicle and combination, except motorcycles/autocycles, needs a parking/
  emergency brake adequate to hold it on any grade it operates on.
- [\u00a7 46.2-1070 \u2014 Brakes on trailers](https://law.lis.virginia.gov/vacode/46.2-1070/)
  \u2014 any trailer/semitrailer/towed vehicle of 3,000 lb or more gross weight needs brakes
  controlled by the towing driver, regardless of CDL status; narrow exemptions for farm
  produce hauling, registration-exempt trailers, and repair/repossession/emergency tows.

## Chauffeur & livery driving (`chauffeur-livery`)

Facts checked against the current text of the Code of Virginia, Title 46.2, fetched live from
law.lis.virginia.gov (Virginia's official state law portal) \u2014 Virginia only, not a generic
national rule.

- [\u00a7 46.2-338 \u2014 Repealed](https://law.lis.virginia.gov/vacode/46.2-338/) \u2014 Virginia's former
  separate "chauffeur's license" requirement was repealed by Acts 1989, c. 705; there is no
  current standalone chauffeur's license in Virginia.
- [\u00a7 46.2-2099.48 \u2014 General operational requirements for transportation network companies and
  TNC partners](https://law.lis.virginia.gov/vacode/46.2-2099.48/) \u2014 rides must be prearranged and
  matched through the company's digital platform (no street hails); fares run through the
  platform electronically, with a narrow transit-paratransit exception; a TNC with knowledge of a
  violation must remove the partner from its platform for at least one year.
- [\u00a7 46.2-2099.49 \u2014 Requirements for TNC partners; mandatory background screening; drug and
  alcohol policy](https://law.lis.virginia.gov/vacode/46.2-2099.49/) \u2014 the 21-years-old/valid-
  license baseline; criminal history, driving history, and sex-offender-registry checks required
  before authorization AND at least annually after; a permanent bar for a sex-offender-registry
  listing or an ever-committed violent felony (no lookback window); a 7-year lookback for other
  felonies, DUI-family offenses, certain license revocations, assault on a transportation worker,
  and protective-order violations; a shorter 3-year lookback for 3+ moving violations, eluding
  police, reckless driving, driving without a valid license, and chemical-test refusal; and a
  mandatory zero-tolerance drug/alcohol policy with published notice.

## International Driving Permit (IDP) (`idp`)

Facts checked against AAA's own published IDP program page, fetched live from aaa.com/vacation/idpf.html
\u2014 AAA states its own U.S. Department of State authorization and program rules there; this is the
US-issued IDP (for US license holders), not every country's own domestic international-permit scheme.

- [AAA \u2014 International Driving Permit program page](https://www.aaa.com/vacation/idpf.html) \u2014 an IDP
  translates a driver's license into 10 languages and is not a license itself; it is only valid when
  carried together with a valid driver's license, and AAA issues one only to holders of a valid U.S.
  driver's license; AAA is one of two organizations (with the American Automobile Touring Alliance,
  AATA) authorized by the U.S. Department of State to issue IDPs; an IDP accompanying a US license can
  only be issued in the USA; it cannot be issued more than six months in advance of the desired
  effective date; the standard IDP covers South America except Brazil, which requires an IADP instead
  for stays of 180 days or longer.
- [1949 Geneva Convention on Road Traffic (United Nations)](https://treaties.un.org/pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XI-B-1&chapter=11)
  \u2014 the treaty underlying the roughly 150-country international recognition of the IDP.

## Bicycles, mopeds and e-bikes (`bicycles-mopeds-ebikes`)

Facts checked against the Code of Virginia's own published text, fetched live from law.lis.virginia.gov
(the Virginia Law Portal, Division of Legislative Automated Systems). This is Virginia's statutory
scheme, not every state's own bicycle/moped/e-bike definitions, and is a study aid, not legal advice.

- [\u00a7 46.2-100 \u2014 Definitions](https://law.lis.virginia.gov/vacode/46.2-100/) \u2014 a "bicycle" is propelled
  solely by human power; a "moped" has a seat at least 24 inches high, a 50cc-or-less (or 1500W-or-less
  electric/hybrid) motor, no more than 3 wheels, and a 35 mph cap, above which it is treated as a
  motorcycle; an "electric power-assisted bicycle" has pedals, a seat, and a motor of 750 watts or less,
  split into Class 1 (pedal-assist only, 20 mph cutoff), Class 2 (throttle allowed, 20 mph cutoff), and
  Class 3 (pedal-assist only, 28 mph cutoff).
- [\u00a7 46.2-904.1 \u2014 Electric power-assisted bicycles](https://law.lis.virginia.gov/vacode/46.2-904.1/)
  \u2014 an e-bike and its rider are not subject to Virginia's driver's-license, registration, title,
  financial-responsibility, off-highway-motorcycle, or license-plate requirements (subsection B); e-bikes
  must still comply with the U.S. Consumer Product Safety Commission's bicycle equipment/manufacturing
  rules at 16 C.F.R. Part 1512 and carry a classification label (subsection C); the motor must disengage
  or cease functioning when the rider stops pedaling or applies the brakes (subsection E).
- [\u00a7 46.2-906.1 \u2014 Local helmet ordinances](https://law.lis.virginia.gov/vacode/46.2-906.1/) \u2014
  Virginia has no statewide bicycle/e-bike helmet law; a locality may pass its own ordinance requiring a
  CPSC-standard helmet only for riders 14 years of age or younger, with a $25 fine suspended for
  first-time violators or anyone who buys a qualifying helmet afterward.
- [\u00a7 46.2-906 \u2014 Carrying articles or passengers](https://law.lis.virginia.gov/vacode/46.2-906/)
  \u2014 no package/bundle that prevents keeping at least one hand on the handlebars; a bicycle or moped
  may not carry more riders than it's designed for, except an adult may carry a securely attached child
  under six.

**This site is a study aid, not an official driver-education course and not a substitute for the Virginia DMV's
(or any state's) own driver's manual, a licensed driver-training school, or legal advice.** Driver licensing law
changes; always confirm current requirements with your own state's DMV before relying on anything here.
