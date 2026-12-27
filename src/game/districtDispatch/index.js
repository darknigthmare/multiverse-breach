import { folio01 } from './folio01.js';
import { folio02 } from './folio02.js';
import { folio03 } from './folio03.js';
import { folio04 } from './folio04.js';

// The two works follow the founding incident in the local street.
// Affixing a new story never moves a door or invalidates a crossing.
export const dispatches={
  ...folio01,
  ...folio02,
  ...folio03,
  ...folio04
};
export function dispatchFor(world){
  return Object.hasOwn(dispatches,world)?dispatches[world]:null;
}
