import {
  meshBuilder,addBox as box,addQuad as quad,addTaperedBlock as plinth,
  addTriangle as tri,mergePlaced,beam
} from '../kart/kartMeshPrimitives.js';
import { sculptGantry } from '../kart/kartGantryCrowns.js';
import { ridgeWidth } from '../mosaicRidges.js';
import { courtGlass } from '../mosaicCourtGlass.js';

// The city and the circuit share a crest. The overhead version faces the
// returning crew. Two independent standards face the departing walker.
function standard(m,p,rows){
  plinth(m,0,-.96,0,.49,1.58,.46,.74,p.base);
  box(m,0,.59,0,.142,2.38,.161,p.brass);
  box(m,0,2.704,0,1.09,.084,.144,p.brass);
  for(const x of [-.49,.49])box(m,x,2.704,0,.104,.118,.181,p.blue);
  const a=[-.414,2.683,.109],b=[-.414,1.262,.109],c=[.414,1.262,.109],d=[.414,2.683,.109];
  quad(m,a,b,c,d,p.ink);
  tri(m,b,[0,.926,.109],c,p.ink);
  for(const s of [-1,1]){
    box(m,s*.387,1.231,.112,.035,1.465,.012,p.brass);
    beam(m,[s*.387,1.238,.11],[0,.929,.11],.018,p.brass);
  }
  for(const y of [1.357,2.531])box(m,0,y,.116,.674,.022,.024,p.fire);
  for(let i=0;i<rows.length;i++)for(let j=0;j<9;j++){
    if(!(rows[i]&1<<(8-j)))continue;
    const x=(j-4)*.073,y=2.284-i*.079;
    quad(m,[x-.034,y,.122],[x-.034,y-.073,.122],[x+.034,y-.073,.122],[x+.034,y,.122],i<3?p.fire:p.blue);
  }
  plinth(m,0,2.859,0,.217,.421,.217,.24,p.blue);
}

function portico(m,p){
  for(const s of [-1,1]){
    const x=s*2.813;
    plinth(m,x,-1.34,0,.799,2,.872,.75,p.base);
    box(m,x,.637,0,.443,3.124,.477,p.brick);
    for(const z of [-.251,.251])box(m,x,.774,z,.125,2.783,.04,p.brass);
    for(const h of [.604,3.155,3.484])box(m,x,h,0,.637,.137,.58,p.base);
    beam(m,[x,2.175,0],[s*1.525,3.548,0],.146,p.base);
    beam(m,[x,2.391,.158],[s*1.743,3.521,.158],.031,p.fire);
    box(m,x,1.255,0,.469,.606,.52,p.blue);
  }
  box(m,0,3.531,0,6.697,.367,.684,p.base);
  box(m,0,3.902,0,7.045,.108,.738,p.brass);
  box(m,0,3.334,0,2.964,.221,.374,p.blue);
  plinth(m,0,4.012,0,4.828,.269,.714,.812,p.brick);
}

function compass(m,p){
  for(let k=0;k<16;k++){
    const a=k*Math.PI/8;
    const corner=(angle,d)=>[Math.sin(angle)*d,.021,-Math.cos(angle)*d];
    const c=k%4===0?p.fire:p.brass;
    quad(m,corner(a-.172,1.382),corner(a-.172,1.442),corner(a+.172,1.442),corner(a+.172,1.382),c);
    tri(m,corner(a-.124,.969),corner(a,k%4===0?1.31:1.168),corner(a+.124,.969),c);
  }
}

export function watchEntrance(groups,plan,paint,track,terrain,spacing,rise,east,south){
  const s=plan.street,a=s.initial,x=east(a),z=south(a),y=s.height[a]*rise;
  const rows=courtGlass(plan.world),lights=[];
  groups.place('rose',m=>compass(m,paint),x,y,z);
  groups.place('portico',m=>portico(m,paint),x,y,z+1.348,Math.PI);
  const crown=meshBuilder(),panels=meshBuilder();
  sculptGantry(crown,panels,track,track.environment,terrain);
  if(panels.positions.length){
    crown.faceColorStart=crown.colors.length;
    mergePlaced(crown,panels,0,0,0);
  }
  groups.place('crest',()=>crown,x,y+4.267,z+1.348,Math.PI,.093);
  for(const d of [-1,1]){
    const ux=x+d*spacing*.694,v=z-spacing*.768,h=s.height[a-ridgeWidth+d]*rise;
    groups.place('standard',m=>standard(m,paint,rows),ux,h,v,-d*.463);
    lights.push([ux,h+2.96,v,6.35,1]);
  }
  lights.push([x,y+3.474,z+1.348,6.95,1]);
  return lights;
}
