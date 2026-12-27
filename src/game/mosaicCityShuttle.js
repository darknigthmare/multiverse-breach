import { getUniverseHubId } from './mosaicHubId.js';
import { interiorFor } from './mosaicInterior.js';
import { arcadePlan } from './mosaicArcades.js';
import { lanesFor, laneRecord } from './mosaicLanes.js';
import { tramLine, serviceScore } from './mosaicLaneTransit.js';
import { transitStory } from './mosaicLaneTransitStories.js';
import { streetStops } from './mosaicShuttleDrive.js';

export { streetStops,boardCityShuttle,leaveCityShuttle,stepCityShuttle } from './mosaicShuttleDrive.js';

export function districtShuttle(district,layout,progress){
  const {universe:world,id}=district;
  const entry=progress?.cityLanes?.[id];
  if(!world||!entry||id!==getUniverseHubId(world)||entry.world!==world)return null;
  const room=interiorFor(world);
  if(!room)return null;
  const plan=lanesFor(arcadePlan(room),entry);
  const record=laneRecord(plan,entry);
  if(!record.done)return null;
  const length=record.service && serviceScore(plan,record.service);
  const stops=streetStops(district,layout);
  const open=!!length && stops.length===6;
  return {id,plan,record,stops,open,story:transitStory(plan),
    optimal:open&&length===tramLine(plan).target};
}
