import { extinctionEnemyLabel } from './scenePresentation.js';
import { getExtinctionArena, advanceExtinctionPlayer, jumpExtinction } from './extinctionArena.js';
import { createExtinctionAssault, inExtinctionStrike, tickExtinctionAssault, EXTINCTION_PATTERNS, CHAMPION } from './extinctionAssault.js';
import { getExtinctionAimCandidates } from './extinctionSignatures.js';
import { EXTINCTION_WARDENS } from './extinctionWardens.js';
import { extinctionVanguard, extinctionProtector, attackByKind } from './extinctionRoster.js';

// A single locked strike in an empty firing lane. The defender can move
// across it or along it. A fixed sight teaches recovery of the original axis.
const instructions={
  rush:[5.2,'Décale-toi dès que les deux lames se rejoignent. Reviens dans l’axe après leur passage.',
    'Sidestep as the blades meet. Return to the centre line once they pass.'],
  sniper:[9.6,'La lunette se déploie avant le tir. Un pas de côté suffit. Attends que le rayon passe.',
    'The scope extends before the shot. Take one step aside and let the beam pass.'],
  quake:[4.1,'Sors du cercle en reculant. Tu peux aussi sauter juste avant que les poings retombent.',
    'Back out of the circle. You can also jump just before the fists come down.'],
  swarm:[6,'Les ailes libèrent un essaim sur ta position de départ. Sors du disque avant sa fermeture.',
    'The wings release a swarm over your starting point. Leave the disc before it closes.'],
  drain:[6.5,'La décharge couvre une grande zone. Recule de plus de deux mètres pour la laisser derrière toi.',
    'The surge covers a wide area. Back up more than two metres to clear it.'],
  extraction:[7,'Rejoins le centre creux de la couronne en avançant de deux mètres.',
    'Advance two metres into the hollow centre of the crown.'],
  last_signal:[9,'Glisse-toi entre les bandes du Diapason. À un mètre du centre tu es à l’abri.',
    'Sidestep between the prongs. One metre off the centre line is safe.'],
  hunt:[7,'Les mâchoires du Limier se referment en biais. Recule tout droit pour sortir de la pince.',
    'The jaws close diagonally. Step straight back to escape the pincer.'],
  infestation:[6.4,'Trois foyers couvrent la largeur du quai. Recule pour éviter les spores.',
    'Three clusters spread across the quay. Back up to clear the spores.']
};
function entry(id,actor,pattern,form){
  const [range,hint,tip]=instructions[id];
  const body={...actor,id:'practice/'+id,wx:0,wy:2+range,maxHp:actor.hp};
  return {id,enemy:body,pattern,spec:EXTINCTION_PATTERNS[pattern],
    name:{fr:form?.fr||extinctionEnemyLabel(actor.kind,'fr'),en:form?.en||extinctionEnemyLabel(actor.kind,'en')},hint:{fr:hint,en:tip}};
}
export const practiceTargets=[
  ...[...extinctionVanguard,extinctionProtector].map(actor=>entry(attackByKind[actor.kind],actor,attackByKind[actor.kind])),
  ...Object.entries(EXTINCTION_WARDENS).map(([id,form])=>entry(id,{
    kind:CHAMPION,warden:id,color:form.color,hp:220,size:1.55
  },form.first[0],form))
];
const floor=getExtinctionArena('extraction');
const lanes=new Map();
function firingLane(target){
  if(!lanes.has(target)){
    lanes.set(target,{...floor,accent:target.enemy.color,
      obstacles:floor.obstacles.filter(box=>box.y>13||box.x+box.w<-5||box.x>5),
      boostPads:[],gates:[],controls:[]});
  }
  return lanes.get(target);
}
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));

export class ExtinctionPractice {
  constructor(target=practiceTargets[0],level='standard'){
    this.reset(target,level);
  }
  reset(target=this.target,level=this.level){
    this.target=target;
    this.level=level==='veteran'?'veteran':'standard';
    this.status='ready';this.paused=false;
    this.impactIndex=null;
    this.misses=0;this.nextShot=0;this.score=0;this.result='';
    const state=this.state={
      arena:firingLane(target),phase:'running',paused:false,lang:'fr',
      t:0,wave:1,px:0,py:2,angle:0,vx:0,vy:0,jumpHeight:0,jumpVelocity:0,
      hp:100,maxHp:100,armor:0,scan:0,loot:[],glitchZones:[],clearedPads:[],
      enemies:[{...target.enemy}],assault:createExtinctionAssault(this.level)
    };
    // Advance the quiet opening to the first actual lock, including the
    // normal phase and wave checks. No attack data are re-created for drills.
    while(!state.assault.pending&&state.t<90){state.t++;tickExtinctionAssault(state);}
    const strike=this.strike=state.assault.pending;
    if(strike?.key!==target.pattern)throw Error('Missing opening strike for '+target.id);
    this.deadline=strike.impact+(this.level==='veteran'?75:120);
    this.positions=[[0,2]];
  }
  get active(){
    return this.status==='dodge'||this.status==='counter';
  }
  get danger(){return this.status==='result'?this.result==='hit':this.status!=='counter'&&inExtinctionStrike(this.state,this.strike);}
  get aligned(){
    return !!getExtinctionAimCandidates(this.state,20,.065).length;
  }
  get remaining(){
    return Math.max(0,(this.status==='counter'?this.deadline:this.strike.impact)-this.state.t);
  }
  start(){
    if(this.status==='ready')this.status='dodge';
    if(this.active)this.paused=false;
  }
  pause(){if(this.active)this.paused=true;}
  conclude(reason){
    this.status='result';
    this.result=reason;
  }
  step(keys={}){
    if(!this.active||this.paused)return;
    const s=this.state;
    s.t++;
    const dx=Number(!!keys.right)-Number(!!keys.left);
    const dy=Number(!!keys.up)-Number(!!keys.down);
    const speed=.069/Math.max(1,Math.hypot(dx,dy));
    s.vx=speed*dx;s.vy=speed*dy;
    if(keys.jump)jumpExtinction(s);
    advanceExtinctionPlayer(s);
    s.px=clamp(s.px,-4.25,4.25);
    s.py=clamp(s.py,-1.3,4.45);
    this.positions.push([s.px,s.py]);
    if(this.status==='dodge'){
      tickExtinctionAssault(s);
      if(s.assault.after){
        this.impactIndex=this.positions.length-1;
        if(s.assault.after.hit){this.conclude('hit');return;}
        this.status='counter';
      }
    }else if(s.t>=this.strike.impact+22){
      // Stay in a one-shot exercise. Retire only the rendered after-image.
      s.assault.after=null;
    }
    if(this.status!=='counter')return;
    if(keys.fire&&s.t>=this.nextShot){
      this.nextShot=s.t+10;
      if(this.aligned){
        const spent=(s.t-this.strike.impact)/(this.deadline-this.strike.impact);
        this.score=Math.max(1,Math.round(100-spent*48-this.misses*12));
        this.conclude('clear');
        return;
      }
      this.misses++;
    }
    if(s.t>=this.deadline)this.conclude('late');
  }
  snapshot(){
    return {phase:this.status,paused:this.paused,reason:this.result,
      remaining:this.remaining,aligned:this.aligned,danger:this.danger,misses:this.misses,
      score:this.score,hp:this.state.hp,since:this.state.t-this.strike.impact};
  }
}
