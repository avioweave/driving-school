// Course registry for the driving pack. The engine imports this file
// (pack.json "courses") and reads COURSES, in teaching order. Add a course:
// write courses/<id>/index.js and add it to the list below.
import licenseLadder from './license-ladder/index.js';
import defensiveDriving from './defensive-driving/index.js';
import winterDriving from './winter-driving/index.js';
import distractedDrivingAwareness from './distracted-driving-awareness/index.js';
import workZoneSafety from './work-zone-safety/index.js';
import schoolBusStopLaw from './school-bus-stop-law/index.js';
import trafficStopsSafety from './traffic-stops-safety/index.js';
import cdlBasics from './cdl-basics/index.js';
import cdlEndorsements from './cdl-endorsements/index.js';
import motorcycleClassM from './motorcycle-class-m/index.js';
import noncommercialTowing from './noncommercial-towing/index.js';
import chauffeurLivery from './chauffeur-livery/index.js';
import idp from './idp/index.js';
import bicyclesMopedsEbikes from './bicycles-mopeds-ebikes/index.js';

export const COURSES = [
  licenseLadder,
  defensiveDriving,
  winterDriving,
  distractedDrivingAwareness,
  workZoneSafety,
  schoolBusStopLaw,
  trafficStopsSafety,
  cdlBasics,
  cdlEndorsements,
  motorcycleClassM,
  noncommercialTowing,
  chauffeurLivery,
  idp,
  bicyclesMopedsEbikes
];

// Courses shown only with ?dev in the address (work in progress).
export const DEV_COURSES = [];
