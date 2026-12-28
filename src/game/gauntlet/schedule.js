import { bracerMotions } from '../crossingBracerArt.js';
import { sceneEffects } from '../sceneOptics.js';
import { gauntletPattern } from './patterns.js';

const bound=x=>Math.min(1,Math.max(0,x));
const turn=(now,next,mix)=>[now,next,mix*mix*(3-2*mix)];

// Use the simulation's 144-second day, with long holds at midday and night.
// Preparing just the next light keeps two sets resident during a transition.
export function gauntletDay(ticks,still,sky) {
  if(['day','dusk','night','dawn'].includes(sky))return [sky,null,0];
  const hour=(7+(!still&&Number.isFinite(ticks)?Math.max(0,ticks)/360:0))%24;
  if(hour<6||hour>=20)return turn('night','dawn',hour>=20?0:bound((hour-4.5)/1.5));
  if(hour<9)return turn('dawn','day',bound((hour-6.5)/2.5));
  if(hour<18)return turn('day','dusk',bound((hour-16)/2));
  return turn('dusk','night',bound((hour-18)/2));
}

export function gauntletRequest(visual,skin,ticks,still,root){
  if(!visual||root?.dataset?.gameGauntlets!=='1'||!gauntletPattern(visual.item))return null;
  const {item,view,phase,frame}=visual, data=root.dataset;
  const mask=sceneEffects(root), enhanced=Boolean(mask);
  const smooth=enhanced&&data.gameEdges==='1'&&data.gameQuality!=='performance';
  const [now,next,mix]=gauntletDay(ticks,still,enhanced?data.gameSky:'day');
  const paint={colors:{primaryColor:skin?.colors?.primaryColor,secondaryColor:skin?.colors?.secondaryColor}};
  const ammo=view.resource==='ammo', amount=still?(ammo?2:1):ammo?40:24;
  // No user objects cross the worker boundary. Fittings and palette inks
  // are part of the key even when the equipped suit and palette IDs did not change.
  const key=JSON.stringify([item.id,item.rig,item.finish,item.accent,item.cloth,item.thread,item.mark,
    view.style,view.color,paint.colors,amount,mask,smooth]);
  const index=still?Number(phase==='empty'):8*bracerMotions.indexOf(phase)+frame;
  if(index<0||index>=amount)return null;
  return {key,item,style:view.style,skin:paint,colour:view.color,mask,smooth,now,next:still?null:next,
    mix:still?0:mix,index,amount};
}

export function gauntletCell(amount,index) {
  if(!Number.isInteger(index)||index<0||index>=amount)return null;
  if(amount===1||amount===2)return [index?'empty':'idle',0];
  if(amount!==24&&amount!==40)return null;
  return [bracerMotions[Math.floor(index/8)],index%8];
}
