import {originalHorizons} from '../originalHorizons.js';
import {belltowerWorks} from './kartBelltowerWorks.js';
import {midnights} from './kartMidnights.js';
import {sanctuaryWorks} from './kartSanctuaryWorks.js';
import {classicalWorks} from './kartClassicalWorks.js';
import {industryWorks} from './kartIndustryWorks.js';
import {anchorWorks} from './kartAnchorWorks.js';

// Only a named lot in its own world uses an authored model. Procedural
// roadside duplicates and other courses keep their local building catalogue.
const models={...anchorWorks,...industryWorks,...classicalWorks,...sanctuaryWorks,...belltowerWorks,station:midnights};
export function circuitMonument(world,landmark){
  if(landmark.decorative||!landmark.label||!Object.hasOwn(originalHorizons,world))return null;
  const plate=originalHorizons[world],entries=models[plate.key];
  if(!entries||!Object.hasOwn(entries,landmark.label))return null;
  const [en,draw]=entries[landmark.label];
  return {plate,en,draw};
}
