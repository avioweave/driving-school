// Course registry for the driving pack. The engine imports this file
// (pack.json "courses") and reads COURSES, in teaching order. Add a course:
// write courses/<id>/index.js and add it to the list below.
import licenseLadder from './license-ladder/index.js';

export const COURSES = [licenseLadder];

// Courses shown only with ?dev in the address (work in progress).
export const DEV_COURSES = [];
