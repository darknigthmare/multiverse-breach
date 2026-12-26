// The two optional circuits exist only in solo runs with a restored triptych.
// None of the counters affect race rules, actor stats or mission victory.
export const glassPaths = ['dawn','dusk'];
export const pathNames = {dawn:['Aube','Dawn'],dusk:['Crépuscule','Dusk']};
export const holdTicks = 36;
export function challengeText(path,mode,lang){
  if(!glassPaths.includes(path))return '';
  const fr=lang==='fr', a=path==='dawn';
  if(mode==='race'){
    if(fr)return 'Podium + fragment. En un tour, prends les deux voies '+(a?'de gauche (turbo puis bouclier).':'de droite (bouclier puis turbo).');
    return 'Podium + fragment. In one lap, take both '+(a?'left lanes (boost then shield).':'right lanes (shield then boost).');
  }
  if(mode==='fps'){
    const order=a?'1 → 2 → 1':'2 → 1 → 2';
    return fr?'Reste au sol 0,6 s à chaque cercle dans l’ordre '+order+', puis gagne.':
      'Stay grounded 0.6 s per circle in order '+order+', then win.';
  }
  if(mode==='tactics'){
    if(fr)return 'Déplace-toi sur deux losanges à des tours distincts, '+(a?'court puis long':'long puis court')+' si possible. Gagne sans perte.';
    return 'Move onto two diamonds on different turns, '+(a?'short then long':'long then short')+' when possible. Win without losses.';
  }
  return '';
}
export function glassAward(receipt,lang){
  const fr=lang==='fr';
  if(!receipt?.path)return fr?'Volet restauré':'Pane restored';
  return fr?'Sceau · '+pathNames[receipt.path][0]:pathNames[receipt.path][1]+' seal';
}

// Each pad is activated by a physical, forward crossing. The RGB lane
// sequence follows the authored order, not the type of the first power-up.
export function crossGlassLane(challenge,pad,lap){
  if(challenge.count===2 || challenge.missed===lap)return;
  const targetSide=challenge.path==='dawn'?-1:1;
  if(pad.side!==targetSide || (pad.pair===1 && challenge.first!==lap)){
    challenge.missed=lap;
    challenge.count=0;
    return;
  }
  if(pad.pair===0){challenge.first=lap;challenge.count=1;}
  else if(pad.pair===1)challenge.count=2;
}
export function laneHint(engine,lang){
  const c=engine.glassLanes;
  if(!c)return '';
  const lap=engine.player.lap;
  const fr=lang==='fr';
  if(c.count===2)return '◆ 2/2 · '+(engine.fragmentsCollected?'✓':'◇')+' Fragment · '+(engine.player.rank<=3?'✓':'◇')+' Podium';
  if(c.missed===lap)return lap+1<engine.track.laps?(fr?'◇ Tour suivant':'◇ Next lap'):(fr?'◇ Sceau manqué':'◇ Seal missed');
  const first=c.first===lap;
  const left=c.path==='dawn';
  const lane=left?(fr?'← G':'← L'):(fr?'D →':'R →');
  return '◇ '+(first?1:0)+'/2 · '+lane+' '+(left!==first?(fr?'Turbo':'Boost'):(fr?'Bouclier':'Shield'));
}

export function drawGlassLane(engine,ctx,signal,x,y,width){
  const c=engine.glassLanes;
  if(!c||signal?.type!=='choice'||c.count===2||c.missed===engine.player.lap)return;
  // Do not suggest a lane if the first fork has already been missed.
  const second=signal.left==='shield';
  if(second!==(c.first===engine.player.lap))return;
  const left=x+(c.path==='dawn'?0:width/2);
  ctx.save();
  ctx.strokeStyle=c.path==='dawn'?'#ffcd79':'#e2a4ff';ctx.lineWidth=3;
  ctx.strokeRect(left+1,y+1,width/2-4,33);
  ctx.beginPath();
  const cx=left+width/4;
  ctx.moveTo(cx,y-7);ctx.lineTo(cx+5,y);ctx.lineTo(cx,y+7);ctx.lineTo(cx-5,y);ctx.closePath();
  ctx.fillStyle=ctx.strokeStyle;ctx.fill();ctx.restore();
}

function circleIndex(run){
  const start=run.path==='dawn'?0:1;
  return run.count===1?1-start:start;
}
export function anchorCircle(state,index){
  const run=state.glass;
  if(!run?.path||run.count===3)return;
  if(index!==circleIndex(run)){
    run.hold=0;
    return;
  }
  run.hold=(run.hold||0)+1;
  if(run.hold>=holdTicks){
    run.count++;
    run.hold=0;
  }
}
export function circleHint(state,lang){
  const run=state.glass;
  if(!run?.path || state.phase!=='running')return '';
  const fr=lang==='fr';
  if(run.count===3)return fr?'◆ 3/3 · Gagne la partie':'◆ 3/3 · Win the match';
  const i=circleIndex(run),c=state.arena.circles[i];
  const distance=Math.hypot(c.wx-state.px,c.wy-state.py);
  const side=c.wx<0?(fr?'Ouest':'West'):(fr?'Est':'East');
  const angle=Math.atan2(c.wx-state.px,c.wy-state.py)-(state.angle||0);
  const bearing=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(angle*4/Math.PI)%8+8)%8];
  const hint=distance<=c.radius?(fr?'Tiens ':'Hold ')+Math.floor(100*(run.hold||0)/holdTicks)+'%':
    bearing+' '+side+' '+Math.ceil(distance)+' m';
  return '◇ '+run.count+'/3 · '+(fr?'Cercle ':'Circle ')+(i+1)+' · '+hint;
}

// Select one legal destination for this unit, including its floor on a
// multi-level map. Reopening targeting cannot roll a different destination.
export function markGlassMove(engine){
  const c=engine.glassMoves;
  if(!c||c.count>=2||engine.activeUnitType!=='hero'||c.turn===engine.turnSerial)return;
  c.turn=engine.turnSerial;
  c.cell=null;
  const near=(c.path==='dawn')===(c.count===0);
  const cells=engine.movementRange.filter(cell=>cell.cost>0);
  const other=cells.filter(cell=>!sameCell(c.last,cell));
  const options=other.length?other:cells;
  options.sort((a,b)=>(near?1:-1)*(a.cost-b.cost) || a.y-b.y || a.x-b.x);
  c.cell=options[0]||null;
}
function sameCell(a,b){
  return a && a.x===b.x && a.y===b.y && a.surfaceId===b.surfaceId;
}
export function takeGlassMove(engine,cell){
  const c=engine.glassMoves;
  if(!c||c.turn!==engine.turnSerial||c.count>=2||engine.activeUnitType!=='hero'||
     engine.autoBattle||engine.paused||engine.disposed||engine.gameOver||engine.activeUnit?.currentHp<=0||
     !sameCell(c.cell,cell))return;
  c.count++;
  c.last=c.cell;
  c.cell=null;
}
export function moveHint(engine,lang){
  const c=engine.glassMoves;
  if(!c)return '';
  const fr=lang==='fr';
  if(c.count===2)return fr?'2/2 · Gagne sans perte':'2/2 · Win without losses';
  const cell=c.cell;
  const goal=engine.activeUnitType==='hero' && engine.actionPhase==='move' && cell;
  const label=goal?String.fromCharCode(65+goal.x)+(goal.y+1)+(goal.z!=null?' Z'+goal.z:''):'';
  return (fr?'Sceau ':'Seal ')+c.count+'/2 · '+(engine.autoBattle?(fr?'Quitte l’auto':'Leave auto'):
    goal?(fr?'Losange en ':'Diamond on ')+label:(fr?'Prochain mouvement':'Next move'));
}
export function drawGlassMove(engine,ctx){
  const c=engine.glassMoves,cell=c?.cell;
  if(!cell||engine.actionPhase!=='move'||engine.activeUnitType!=='hero'||engine.autoBattle||
    (engine.verticalTerrain&&!engine.verticalTerrain.isVisible(cell.surfaceId)))return;
  const {x,y}=engine.gridToScreen(cell.x,cell.y,true,cell.surfaceId);
  const color=c.path==='dawn'?'#ffcd79':'#e2a4ff';
  ctx.save();
  ctx.translate(x,y);
  ctx.beginPath();
  ctx.moveTo(0,-14);ctx.lineTo(12,0);ctx.lineTo(0,14);ctx.lineTo(-12,0);ctx.closePath();
  ctx.fillStyle='#101532';ctx.fill();
  ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke();
  ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle=color;ctx.fillText(String(c.count+1),0,1);
  ctx.restore();
}
