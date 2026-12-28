import { exhibits01 } from './galleries/exhibits01.js';
import { exhibits02 } from './galleries/exhibits02.js';
import { exhibits03 } from './galleries/exhibits03.js';
import { exhibits04 } from './galleries/exhibits04.js';
import { exhibits05 } from './galleries/exhibits05.js';
import { exhibits06 } from './galleries/exhibits06.js';

// The orders refer to the original seven slots of each workshop.
// Moving the exhibits keeps every walking tile and inspection point intact.
export const workshopExhibits={
  ...exhibits01,
  ...exhibits02,
  ...exhibits03,
  ...exhibits04,
  ...exhibits05,
  ...exhibits06
};
