# AvioWeave Driving School

> **Working codename \u2014 not yet confirmed by Lewis Moten.** "AvioWeave Driving School" follows this repo's own
> `project-naming` convention (namespace-qualified under `avioweave/`, lighter vetting, labeled unconfirmed
> everywhere) and may be renamed before it's considered final.

<img src="icon.svg" width="72" height="72" alt="icon" align="right">

![AvioWeave Driving School social preview: a steering wheel and road stripes on a dark background](docs/social-preview-640.jpg)

A US driver's-licensing trainer that runs in your browser, built on the same drill engine as
[AvioWeave Ground School](https://github.com/avioweave/ground-school) (flight training) and
[AvioWeave Boating School](https://github.com/avioweave/boating-school) (boating safety). Each course drills one
piece of driver know-how until it sticks. Six courses are complete and playable: **Noncommercial license ladder**
(Virginia's learner's permit \u2192 provisional license \u2192 standard license path, plus what a Virginia "restricted
license" actually is) and five general driver-safety courses \u2014 **Defensive driving basics**, **Winter driving
safety**, **Distracted driving awareness**, **Work zone safety**, and **School bus stop law**. The rest of the
catalog (CDL basics and endorsements, motorcycle licensing, chauffeur/livery, noncommercial towing, the
International Driving Permit, traffic-stop safety awareness, and bicycles/mopeds/e-bikes) is listed as planned,
the way Ground School and Boating School list "Coming soon" courses.

Live: https://avioweave.github.io/driving-school/

The site opens on a catalog of every course: released courses show a one-line description and how many items
you have mastered and open with a click; planned courses show as **Coming soon** cards. This is a study aid, not
an official driver-education course or a substitute for the Virginia DMV's (or any state's) driver's manual \u2014
see [docs/SOURCES.md](docs/SOURCES.md).

## Why this repo exists

[Ground School](https://github.com/avioweave/ground-school) pulled a generic "packs drive the page" course engine
out of its aviation-only code, and [Boating School](https://github.com/avioweave/boating-school) proved it
generalizes to a second, unrelated subject. This repo is the **third** subject on the same engine, and the first
of a planned family of "school" repos (`avioweave/avioweave`'s `NEW-SCHOOLS-PLAN.md` also sketches
`emergency-services-school` and `transit-school`, queued after this one lands).

**This repo's `src/` and `vendor/` folders are copies of the shared engine, not a dependency yet.** A fix or
feature added to one engine copy (Ground School, Boating School, or this repo) has to be ported to the others by
hand until the planned platform-package extraction happens. See "Files duplicated from Boating School / Ground
School" below.

## Course 1: Noncommercial license ladder

Virginia's path from first permit to an unrestricted license (Code of Virginia Title 46.2, Chapter 3, and the
Virginia DMV's own public pages \u2014 fetched live, not from memory; see [docs/SOURCES.md](docs/SOURCES.md)):

- **Learner's permit** \u2014 minimum age 15 years 6 months; who may supervise you; the 1-passenger (family exempt)
  limit and midnight\u20134 a.m. no-driving rule; the 9-month holding period and 45-hour/15-after-sunset driving log
  required of under-18 applicants; the simpler 60-day (or driver-ed) path for first-time applicants who are
  already 18+.
- **Provisional license** \u2014 by law, the first license issued to anyone under 18 is a "provisional" license:
  the 1-passenger limit (rising to 3 only for school activities, with a licensed 21+ adult in front, or an
  emergency, after one year), the midnight\u20134 a.m. curfew and its four exceptions, and how the restrictions
  simply expire by law on the 18th birthday \u2014 no retest, no new application.
- **Standard (full) license** \u2014 the adult first-time-applicant path, and the January 1, 2027 change that adds
  a mandatory 90-day permit hold plus driver education for applicants aged 18\u201320.
- **The real "restricted license"** \u2014 and a correction. The course that scoped this repo described a
  "hardship/farm license (agricultural-use exception)" as the ladder's fourth rung. Live fact-checking found
  **Virginia has no such license class**: the actual mechanism with that name is a court- (or narrowly,
  DMV-)granted restricted license, issued only after a suspension or revocation, for specific purposes like work
  or medical care. A separate DMV farm use placard exempts certain farm vehicles from *registration*, which is
  unrelated to driver licensing. See [docs/SOURCES.md](docs/SOURCES.md), "A correction made during fact-checking."

## Courses 2\u20136: driver safety and road conditions

Five more courses, sourced live from the Code of Virginia, Virginia DOT/DMV, and NHTSA.gov \u2014 see
[docs/SOURCES.md](docs/SOURCES.md) for the exact sections cited:

- **Defensive driving basics** \u2014 the 2-3-4 second following-distance rule, building a space cushion, and what
  to do when a hazard (or a tailgater) shows up.
- **Winter driving safety** \u2014 clearing your whole car (not just the windshield), black ice, winter following
  distance, driving near snowplows, and what to do if you get stranded.
- **Distracted driving awareness** \u2014 Virginia's handheld-phone ban (Code of Virginia \u00a7 46.2-818.2), its
  exceptions, the fines (including the work-zone penalty), and why even a short glance away is risky.
- **Work zone safety** \u2014 Virginia's work-zone speeding and moving-violation fines, why they rise for repeat
  offenses, and how to drive through a work zone safely.
- **School bus stop law** \u2014 when you must stop for a stopped school bus (Code of Virginia \u00a7 46.2-859), the
  divided-highway exception, and why passing illegally is reckless driving.

## Catalog (planned topics)

- **Commercial Driver's License (CDL) basics** \u2014 Class A/B/C thresholds and the knowledge/skills test
  structure (49 CFR Part 383).
- **CDL endorsements** \u2014 H, N, P, S, T, X: what each certifies.
- **Motorcycle (Class M)** \u2014 the separate skills test, permit restrictions, lane positioning, countersteering.
- **Chauffeur / livery / for-hire** \u2014 state-specific added requirements; flagged as varying a lot by state.
- **Noncommercial Class A/B and trailer towing** \u2014 the line between "still noncommercial" and "now you need a
  CDL," GCWR math, trailer brakes and lighting.
- **International Driving Permit (IDP)** \u2014 what it is, who issues it in the US, when it's actually required.
- **Traffic stops: what to expect and how to stay safe** \u2014 civilian-facing public-safety material only, from
  the driver's own side (signal, pull right, stay in the vehicle, hands visible, documents ready). **Scoped
  deliberately**: sourced from state DMV manuals' own "if you're pulled over" sections and NHTSA.gov public
  guidance, never from a law-enforcement-tactics angle (no "how officers decide to stop a car," no procedure
  written from the officer's side). This boundary came directly from Lewis's own scoping instruction and is not
  negotiable content for this course.
- **Bicycles, mopeds and e-bikes** \u2014 no license required, but real rules: bike lane vs. road vs. sidewalk,
  lights at night, e-bike Class 1-3 definitions, helmet laws, hand signals. States vary sharply here.

## Roadmap (Lewis's bigger vision, not built yet)

Per `avioweave/avioweave`'s `NEW-SCHOOLS-PLAN.md`, this is the first of a small family of licensing/training
"school" repos: `avioweave/emergency-services-school` (ambulance and fire apparatus driving, incl. tiller
trucks) and `avioweave/transit-school` (rail, subway, light rail, monorail, transit bus) are scoped but not yet
built. The eventual, further-out goal for every school is a 3D hands-on practice layer in `avioweave/sim`, using
the same USB controller stack the flight-sim peripherals already have \u2014 not built yet; written/home-study
content comes first, same order Ground School followed.

## Artwork

**No course artwork exists yet for this pack.** Course cards render a neutral CSS placeholder until real artwork
is commissioned, the same way Ground School and Boating School ship new courses before their art arrives. The
`docs/social-preview.jpg` / `docs/social-preview-640.jpg` shown above are real generated placeholders (a plain
steering-wheel/road graphic), not course art.

## Files duplicated from Boating School / Ground School (to collapse into a shared dependency later)

Copied as-is from `avioweave/boating-school` (itself copied from `avioweave/ground-school`'s platform engine):

- `src/app.js`, `src/catalog-view.js`, `src/catalog-data.js`, `src/progress-view.js`, `src/progress.js`,
  `src/session.js`, `src/pack.js`, `src/storage.js`, `src/keys.js`, `src/scheduler.js`, `src/drill.js`,
  `src/scorer.js`, `src/audio.js`, `src/figures.js` \u2014 the whole pack-neutral engine.
- `src/tools/index.js` and `src/tools/dial/` \u2014 the tool registry and the one reference tool; not used by this
  pack's course yet, kept for parity with the other two repos.
- `vendor/anywhere-store/` \u2014 the IndexedDB/localStorage progress store.
- `style.css`, `index.html` (no `three.js` import map; this pack has no 3D course yet).
- `templates/starter-pack/` \u2014 the copy-me example pack, used as-is.
- `test/lib/harness.mjs`, `test/leak-rule.mjs` \u2014 the browser-test harness and the "no question answers itself"
  rule, shared verbatim.
- `scripts/pack-meta.mjs` \u2014 writes `index.html`'s `<head>` meta block from the default pack.
- `docs/COURSE-API.md`, `docs/BUILD-YOUR-OWN.md` \u2014 the course-authoring and pack-authoring guides (lightly
  adapted for this repo's pack id).

**Written new for this repo:** `packs/driving/` (pack, catalog, the license-ladder course and its tests),
`test/pack.test.mjs` (adapted word-leak regex for driving-school terms), `test/pack-browser.mjs` and
`scripts/test.mjs` (adapted for this repo's default course id), `icon.svg`, `docs/SOURCES.md`,
`docs/social-preview*.jpg`, this README.

When the platform extraction happens, the files listed above move into a published `@avioweave/platform` (or
similar) package; this repo's `src/`, `vendor/anywhere-store/`, `test/lib/harness.mjs`, `test/leak-rule.mjs`,
`scripts/pack-meta.mjs` and `templates/starter-pack/` would then be deleted in favor of a dependency, same as
Boating School's plan.

## Build your own training pack

See [docs/BUILD-YOUR-OWN.md](docs/BUILD-YOUR-OWN.md). `packs/driving/` is this pack; `templates/starter-pack/`
is the tiny example pack to copy for a new one. The full course-authoring contract is
[docs/COURSE-API.md](docs/COURSE-API.md).

## Running it locally

```sh
python3 -m http.server 8000      # or any static file server
# open http://localhost:8000/
```

## Tests

```sh
npm test                                        # unit tests: pack manifests, every course's facts and contract
npm run test:course -- license-ladder           # + a specific course's own browser suite (needs Playwright + Chromium)
npm run test:framework                          # the platform suite (packs, rounds, breaks, Progress) on the starter pack
npm run test:all                                # everything
```

MIT licensed (see [LICENSE](LICENSE)). A study aid, not an official training source.
