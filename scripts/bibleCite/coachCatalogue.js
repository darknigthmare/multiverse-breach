import { KART_ROSTER, getKartHero } from '../../src/game/kart/kartRoster.js';
import { coachPlan } from '../../src/game/kart/kartCoachPlans.js';
import { crossingSuits } from '../../src/game/crossingSuits.js';

const fields = ['id','heroId','name','universe','kartName','color','accent','detailColor','bodyStyle',
  'signature','dimensions','driverAnchor','vehicleIdentity'];

export function garageModels() {
  const cars = KART_ROSTER.filter(coachPlan).map(spec => {
    const suits = crossingSuits(getKartHero(spec.heroId));
    if (suits.length !== 2 || suits.some(s=>s.heroId !== spec.heroId || s.universe !== spec.universe)) {
      throw Error('Missing kart pilot '+spec.heroId);
    }
    const car = Object.fromEntries(fields.map(key=>[key,spec[key]]));
    return { car, suits };
  });
  if (cars.length !== 81) throw Error('Missing coach plans');
  return cars;
}
