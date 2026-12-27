import { folio01 } from './folio01.js';
import { folio02 } from './folio02.js';
import { folio03 } from './folio03.js';
import { folio04 } from './folio04.js';
import { folio05 } from './folio05.js';
import { folio06 } from './folio06.js';
import { folio07 } from './folio07.js';
import { folio08 } from './folio08.js';
import { folio09 } from './folio09.js';
import { folio10 } from './folio10.js';
import { folio11 } from './folio11.js';
import { folio12 } from './folio12.js';
import { folio13 } from './folio13.js';
import { folio14 } from './folio14.js';
import { folio15 } from './folio15.js';
import { folio16 } from './folio16.js';
import { folio17 } from './folio17.js';
import { folio18 } from './folio18.js';
import { folio19 } from './folio19.js';
import { folio20 } from './folio20.js';
import { folio21 } from './folio21.js';

// The two works follow the founding incident in the local street.
// Affixing a new story never moves a door or invalidates a crossing.
export const dispatches={
  ...folio01,
  ...folio02,
  ...folio03,
  ...folio04,
  ...folio05,
  ...folio06,
  ...folio07,
  ...folio08,
  ...folio09,
  ...folio10,
  ...folio11,
  ...folio12,
  ...folio13,
  ...folio14,
  ...folio15,
  ...folio16,
  ...folio17,
  ...folio18,
  ...folio19,
  ...folio20,
  ...folio21
};
export function dispatchFor(world){
  return Object.hasOwn(dispatches,world)?dispatches[world]:null;
}
