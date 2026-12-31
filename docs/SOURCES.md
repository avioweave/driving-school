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

## Other catalog topics (planned, not yet built)

- **CDL basics and endorsements**: 49 CFR Part 383 (FMCSA) \u2014 not yet fact-checked line by line; flagged as
  "planned" in the catalog for that reason. Per the project's standing rule, CDL class letters, endorsement
  letters and weight thresholds will be fetched live from the current eCFR text when that course is built, never
  reconstructed from memory.
- **Motorcycle (Class M)**: Virginia DMV Driver's Manual, motorcycle chapter \u2014 not yet sourced.
- **Chauffeur/livery**: varies by state; not yet sourced for any specific state.
- **Noncommercial Class A/B and trailer towing**: 49 CFR 383.3 (noncommercial exemptions) and Code of Virginia
  Title 46.2 \u2014 not yet sourced.
- **International Driving Permit (IDP)**: US Department of State and AAA/AATA public pages \u2014 not yet sourced.
- **Traffic stops: what to expect and how to stay safe**: scoped explicitly to civilian-facing public-safety
  material only (a state DMV manual's own "if you're pulled over" section, plus NHTSA.gov public guidance) \u2014
  see the "Scope note" in the README. Not yet built or sourced.
- **Bicycles, mopeds and e-bikes**: Code of Virginia Title 46.2 and 16 CFR 1512.2 (CPSC low-speed electric
  bicycle definition) \u2014 not yet sourced line by line.

**This site is a study aid, not an official driver-education course and not a substitute for the Virginia DMV's
(or any state's) own driver's manual, a licensed driver-training school, or legal advice.** Driver licensing law
changes; always confirm current requirements with your own state's DMV before relying on anything here.
