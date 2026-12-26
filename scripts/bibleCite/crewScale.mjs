// Native scale comparison only. Reuse the game's terrain and character
// painters without booting a match or requesting the archived bitmaps.
import { QUARANTINED_CANON_SPRITES } from '../../src/game/canonicalSpriteQuarantine.js';
import { HISTORICAL_P0_SPRITE_QUARANTINES } from '../../src/game/runtimeSpriteQuarantine.js';
import { drawNexusStandIn } from '../../src/game/nexusStandInRenderer.js';
import { nexusStandIn } from '../../src/game/nexusStandIns.js';
import { drawCampaignFloor } from '../../src/game/rpgArenaFloor.js';

const worlds=['Neon Requiem','Mythos Primordia','Helios 56','The Crownless Sea','Iron Tempest'];
const crew=[...HISTORICAL_P0_SPRITE_QUARANTINES,...Object.values(QUARANTINED_CANON_SPRITES)]
  .map(nexusStandIn).filter(Boolean).sort((a,b)=>a.build.localeCompare(b.build));
const canvas=document.createElement('canvas');
canvas.width=1040;
canvas.height=850;
document.body.append(canvas);
const ctx=canvas.getContext('2d');
ctx.fillStyle='#06111d';
ctx.fillRect(0,0,canvas.width,canvas.height);
ctx.font='bold 14px monospace';
ctx.textAlign='center';
for(const [i,suit] of crew.entries()){
  const row=Math.floor(i/4),universe=worlds[row];
  const stage={mode:'RPG',isCustomBattle:true,customBattle:{opponentControl:'cpu'},rpgDistrict:universe,universe};
  ctx.save();
  ctx.translate(i%4*260+4,row*170+4);
  if(!drawCampaignFloor(ctx,stage,252,139,.55)) throw Error(universe);
  drawNexusStandIn(ctx,52,115,suit,{state:'idle'},0,1,72);
  drawNexusStandIn(ctx,190,115,suit,{
    state:'special',weaponType:suit.gear==='arc'?'lightsaber':'dual_lightsaber',
    weaponColor:'#7cdcff',presentationProgress:.4,presentationImpactProgress:.4
  },0,-1,72);
  ctx.fillStyle='#fff';
  ctx.fillText(suit.name,126,156);
  ctx.restore();
}
ctx.fillStyle='#85f3dd';
ctx.fillText('A.R.C.A.   /   72 px',910,743);
ctx.fillStyle='#d7eaff';
ctx.fillText('Repos   ·   Spéciale',910,777);
