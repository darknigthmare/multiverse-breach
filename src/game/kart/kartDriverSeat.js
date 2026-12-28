import { gridRider } from './kartRiderGrid.js';
import { ridingSprite } from './kartRiderArt.js';
import { coachPlan } from './kartCoachPlans.js';
import { gridUniform, makeCrossingDriver } from './kartDriverPalette.js';
import { pilotAction } from './kartPilotArt.js';

// A temporary uniform belongs to this pilot, on their own chassis. It never
// changes the wardrobe or substitutes another driver for an absent sheet.
export function loadingSuit(spec) {
  if (!spec?.driverSprite || spec.driverSprite.identity !== spec.heroId ||
      spec.crossingDriver || spec.gridSuit==='race' || !coachPlan(spec)) return null;
  const hero = { id:spec.heroId, universe:spec.universe };
  const crew = gridUniform(spec,'home',hero);
  return crew.crossingDriver ? crew : null;
}

function suited(cache, doc, kart, spec, direction) {
  const still = doc?.documentElement?.dataset?.gameMotion === 'reduced'
    || globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const action = pilotAction(kart,still);
  const key = [spec.crossingDriver,spec.inlay?.id,spec.spritePalette?.id,direction,action].join('|');
  if (!cache.has(key)) {
    if (cache.size >= 64) cache.delete(cache.keys().next().value);
    cache.set(key,makeCrossingDriver(spec,doc,direction,action));
  }
  const image = cache.get(key);
  return image && { helmet:true,image,width:image.width,height:image.height };
}

// Both 2D views resolve the same occupant. A decoded alternative from the
// same hero wins over a temporary suit. All failed sources leave the name
// and empty seat intact, in accordance with driverSprite.missingPolicy.
export function seatedDriver(engine, doc, kart, spec, direction,slot=null) {
  const role=gridRider(kart,doc);
  if(role==='race'){
    const pilot=ridingSprite(engine.driverBusts,doc,kart,spec,direction,slot);
    if(pilot)return pilot;
  }
  if (spec.crossingDriver) {
    const pilot = suited(engine.driverBusts,doc,kart,spec,direction);
    if (pilot) return pilot;
  }
  let pending = false;
  for (const source of spec.driverSprite?.sources || []) {
    const texture = engine.getCharacterImage(engine.driverImages,source);
    if (!texture) {
      if (engine.driverImages.get(source)?.complete === false) pending = true;
      continue;
    }
    const bust = engine.getCharacterDriverBust(spec,source,texture,doc);
    if (bust) return role==='rival' ? ridingSprite(engine.driverBusts,doc,kart,spec,direction,slot)||bust : bust;
  }
  const crew = pending && loadingSuit(spec);
  return crew ? suited(engine.driverBusts,doc,kart,crew,direction) : null;
}
