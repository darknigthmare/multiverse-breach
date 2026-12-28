import { HEROES_DB } from '../../src/game/heroes.js';
import { createPlayerHero } from '../../src/game/playerHero.js';
import { crossingFittings,crossingSuits } from '../../src/game/crossingSuits.js';
import { primaryStyle } from '../../src/game/extinctionSchematicView.js';
import { getExtinctionFighterProfile } from '../../src/game/extinctionFighterProfiles.js';
import { gauntletPattern } from '../../src/game/gauntlet/patterns.js';
import { worldPin } from '../../src/game/gauntlet/insignia.js';

export function originalGloves() {
  const members=new Map([createPlayerHero(),...HEROES_DB].map(o=>[o.id,o]));
  return Object.keys(crossingFittings).map(id=>{
    const actor=members.get(id);
    const suits=crossingSuits(actor);
    if(!actor||suits.length!==2||!suits.every(gauntletPattern)||!worldPin(actor.universe)){
      throw Error('Missing glove operator '+id);
    }
    const action=getExtinctionFighterProfile(actor).signature.actions.simple;
    const style=primaryStyle(action.kind);
    if(style==='neutral')throw Error('Missing delivery '+id);
    return {id,name:actor.name,world:actor.universe,style,suits};
  });
}
