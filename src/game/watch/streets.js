import manifest from '../originalUniversesManifest.json' with { type:'json' };
import { KART_CURATED_TRACK_DESIGNS,KART_THEME_PALETTES,KART_OC_THEME_BY_MOTIF } from '../kart/kartTrackDesigns.js';
import { KART_COURSE_LAYOUTS,kartRoadWidth,getKartUniverseTrackId } from '../kart/kartLayouts.js';
import { kartTopography } from '../kart/kartTopography.js';
import { buildLandmarkMesh } from '../kart/kartLandmarkMesh.js';
import { groveMesh } from '../kart/kartGrove.js';
import { front,sides } from '../kart/kartFrontageMesh.js';
import { colorRgba,tint } from '../kart/kart3DMath.js';
import {
  meshBuilder,addBox as box,addCylinder as cylinder,addQuad as quad,
  addTriangle as tri,addTaperedBlock as plinth,mergePlaced,beam
} from '../kart/kartMeshPrimitives.js';
import { ridgeX,ridgeY,ridgeWidth,ridgeHeight,ridgeTile } from '../mosaicRidges.js';
import { instanceMap,material,mixColor,surface } from './mesh.js';
import { watchEntrance } from './entrance.js';
import { fitting,landing } from './fittings.js';

export const spacing=4,rise=.88,waterLine=-3.6;
export const east=tile=>(ridgeX(tile)-22)*spacing;
export const south=tile=>(ridgeY(tile)-16)*spacing;
const dx=[0,1,0,-1],dz=[-1,0,1,0],edge=[-ridgeWidth,1,ridgeWidth,-1];
const quarter=Math.PI/2;

export function watchTrack(world){
  const design=KART_CURATED_TRACK_DESIGNS[world];
  if(!design)return null;
  const original=manifest.universes.find(item=>item.universe===world)?.visual;
  const theme=design.theme||KART_OC_THEME_BY_MOTIF[original?.motif],landmarks=design.landmarks;
  const environment={...KART_THEME_PALETTES[theme],...design.palette,theme,landmarks};
  if(original){
    const {colors}=original;
    Object.assign(environment,{sky:colors.sky[0],fog:colors.sky[0],ground:colors.floor,shoulder:colors.grid,accent:colors.accent});
  }
  const waypoints=KART_COURSE_LAYOUTS[design.layout].map(([x,y])=>({x,y}));
  return {id:getKartUniverseTrackId(world),universe:world,environment,waypoints,...kartRoadWidth(design.roadWidth)};
}

function palette(street,track,terrain){
  const [ink,sky,haze,mint,amber,deep]=street.view.palette;
  const {stone,frame,theme}=terrain;
  const brick=mixColor(frame,amber,.32);
  const frost=theme==='snow';
  const base=mixColor(stone,deep,.31);
  const trim=mixColor(haze,amber,.32);
  const tile=mixColor(mixColor(track.environment.road,stone,.42),frost?'#f9ffff':trim,frost?.76:.43);
  const brass=material(mixColor(brick,'#ffd582',.45),surface.brass);
  return {ink,sky,haze,mint,amber,deep,base,trim,tile,stone,brick,brass,
    blue:material(mint,surface.lamp),fire:material(amber,surface.lamp),
    wall:material(mixColor(base,brick,.32),surface.wall)};
}

// A retaining wall and a rail live on a blocked edge only. The balustrade
// opens into the water at ankle height. Slender bronze rails preserve the
// view from a landing without hiding its next set of steps.
function curb(m,p,bridge,low){
  const {brass,base,wall,trim}=p;
  const y=bridge?-.51:-9;
  quad(m,[-2,y,-2],[-2,0,-2],[2,0,-2],[2,y,-2],wall);
  box(m,0,-.074,-1.91,4,.21,.23,base);
  if(low){
    box(m,0,.135,-1.91,4,.372,.16,wall);
    box(m,0,.496,-1.91,4,.087,.226,trim);
  }
  for(const sign of [-1,1]){
    const x=sign*1.871;
    box(m,x,0,-1.89,.129,.938,.168,low?trim:base);
    box(m,x,.926,-1.89,.174,.084,.193,brass);
  }
  box(m,0,.854,-1.89,4,.095,.102,brass);
  if(!low)box(m,0,.373,-1.89,4,.057,.076,base);
}

// The raised tread is wholly within the lower cell. Two adjacent stairways
// meet along a mitre. The central 1.6 m stays flat in every direction.
function stairs(m,p){
  for(let i=0;i<4;i++){
    const a=.8+i*.3,b=i===3?2:a+.3,y=rise*(i+1)/4;
    quad(m,[-a,y,-a],[a,y,-a],[b,y,-b],[-b,y,-b],material(tint(p.tile,1.04),surface.paving));
    quad(m,[-a,y-rise/4,-a],[a,y-rise/4,-a],[a,y,-a],[-a,y,-a],p.base);
    quad(m,[-a,y+.003,-a],[a,y+.003,-a],[a+.042,y+.003,-a-.042],[-a-.042,y+.003,-a-.042],p.brass);
    for(const sign of [-1,1])quad(m,[sign*a,0,-a],[sign*a,y,-a],[sign*b,y,-b],[sign*b,0,-b],p.base);
  }
}

function lamppost(m,p){
  cylinder(m,0,0,0,.171,.284,p.base,6,.138);
  cylinder(m,0,.27,0,.071,2.1,p.base,6,.043);
  for(const h of [.31,2.16])cylinder(m,0,h,0,.119,.065,p.brass,6);
  plinth(m,0,2.28,0,.171,.129,.17,2.32,p.brass);
  plinth(m,0,2.401,0,.285,.431,.285,1.26,p.fire);
  for(const x of [-.16,.16])for(const z of [-.16,.16])box(m,x,2.396,z,.028,.474,.028,p.base);
  plinth(m,0,2.83,0,.545,.251,.545,.128,p.base);
  cylinder(m,0,3.051,0,.062,.157,p.brass,6,.011);
}

function gantry(m,p){
  for(const sign of [-1,1]){
    const x=sign*1.511;
    plinth(m,x,0,0,.48,.443,.57,.79,p.base);
    box(m,x,.422,0,.214,3.07,.266,p.brick);
    box(m,x,.556,0,.256,.118,.307,p.brass);
    beam(m,[x,2.39,0],[x*.489,3.24,0],.088,p.brass);
    box(m,x,2.744,0,.253,.289,.31,p.blue);
  }
  box(m,0,3.168,0,3.644,.278,.363,p.base);
  plinth(m,0,3.441,0,3.934,.21,.57,.824,p.brick);
  box(m,0,3.751,0,2.08,.056,.084,p.brass);
  box(m,0,2.973,0,1.06,.213,.18,p.fire);
}

function pave(groups,plan,p){
  const {street:s}=plan;
  const lamps=[],trees=[];
  for(const tile of s.tiles){
    const type=s.floor[tile],h=s.height[tile],x=east(tile),y=h*rise,z=south(tile);
    const bridge=type===4;
    const t=bridge?p.brick:type===3?mixColor(p.tile,p.trim,.18):p.tile;
    groups.place('floor-'+type,m=>{
      quad(m,[-2,0,2],[2,0,2],[2,0,-2],[-2,0,-2],material(t,bridge?surface.planks:surface.paving));
    },x,y,z);
    for(let d=0;d<4;d++){
      const to=tile+edge[d],angle=-d*quarter;
      if(s.floor[to]){
        if(s.floor[to]!==5&&s.height[to]>h)groups.place('stairs',m=>stairs(m,p),x,y,z,angle);
        continue;
      }
      const hash=(Math.imul(tile+41,76233)+s.seed+17*d)>>>0;
      const low=!bridge&&type!==2;
      groups.place('curb-'+(bridge?'span':low?'quay':'rail'),m=>curb(m,p,bridge,low),x,y,z,angle);
      if(hash%13===0){
        const u=x+dx[d]*1.78,v=z+dz[d]*1.78;
        groups.place('lantern',m=>lamppost(m,p),u,y,v);
        lamps.push([u,y+2.6,v]);
      }else if(!bridge&&hash%11===0&&type!==3){
        trees.push([x+dx[d]*2.69,y-.32,z+dz[d]*2.69,hash]);
      }
    }
    if(s.gates[tile]){
      const walkable=dir=>s.neighbours[tile*4+dir]!==-1;
      const eastward=walkable(1)&&walkable(3)&&!(walkable(0)&&walkable(2));
      groups.place('pass',m=>gantry(m,p),x,y,z,eastward?quarter:0);
    }
  }
  return {lamps,trees};
}

// All hero models keep their authored X:Y:Z ratios, the same foreground
// materials and the same UVs as the kart. The kiosk sits outside the lot.
export function watchMonument(plan,terrain,post){
  const prop={...post.prop};
  const design=KART_CURATED_TRACK_DESIGNS[plan.world];
  if(design.cityCircuit)prop.accent=design.palette?.accent||KART_THEME_PALETTES[terrain.theme].accent;
  const mesh=buildLandmarkMesh(prop,plan.world,terrain);
  const size=Math.max(prop.width,prop.depth);
  const scale=Math.min(10.36/size,22/prop.height);
  return {mesh,scale};
}

function landmarks(groups,plan,p,terrain){
  for(const [i,post] of plan.posts.entries()){
    const x=east(post.centre),y=post.h*rise,z=south(post.centre);
    const {mesh,scale}=watchMonument(plan,terrain,post);
    groups.place('landmark-'+i,()=>mesh,x,y+.392,z,0,scale);
    groups.place('court',m=>{
      // A neighbouring hillside can reach one plinth corner. Give this
      // closed, non-walkable 3 × 3 lot one continuous foundation.
      box(m,0,-10,0,12,10,12,p.wall);
      plinth(m,0,0,0,11.925,.262,11.925,.977,p.wall);
      box(m,0,.26,0,11.689,.063,11.689,p.brass);
      box(m,0,.32,0,11.513,.071,11.513,p.base);
      for(const sign of [-1,1])box(m,sign*5.69,.374,0,.071,.036,10.835,p.trim);
    },x,y,z);
    groups.place('fitting-'+i,m=>fitting(m,post.code,i,p),east(post.at),y+.391,z+5.416);
    groups.place('plate-'+i,m=>landing(m,i,p),east(post.at),y,south(post.at));
  }
  const tile=plan.street.initial;
  groups.place('return',m=>landing(m,plan.posts.length,p),east(tile),plan.street.height[tile]*rise,south(tile));
}

function lowerHouse(m,p,theme,id){
  const high=id%2===0,h=high?13:7,w=6.9,d=6.65;
  const stone=material(mixColor(p.brick,p.stone,.55),surface.wall);
  const roof=material(mixColor(p.ink,p.brick,.32),surface.wall);
  box(m,0,0,0,w,h,d,stone);
  box(m,0,h-.21,0,w+.48,.24,d+.46,p.trim);
  box(m,0,2.731,0,w+.23,.211,d+.22,p.brick);
  if(['castle','voxel','snow','forest','coast','ruins'].includes(theme)){
    const a=w*.585,b=d*.59;
    for(const sign of [-1,1]){
      const x=a*sign,z=b*sign;
      quad(m,[x,h,b],[x,h,-b],[0,h+3.12,-b],[0,h+3.12,b],roof);
      tri(m,[-a,h,z],[a,h,z],[0,h+3.12,z],stone);
    }
    box(m,0,h+3.051,0,.16,.152,d+1.236,p.brass);
    box(m,-1.264,h,1.54,.52,3.12,.52,p.brick);
  }else if(['orbital','ocean','nexus','laboratory'].includes(theme)){
    cylinder(m,0,h,0,3.324,.622,p.base,10,3.098);
    cylinder(m,0,h+.622,0,3.101,.206,p.blue,10,3);
    cylinder(m,0,h+.828,0,3,high?2.585:1.04,roof,10,.713);
    if(high)cylinder(m,0,h+3.21,0,.09,1.974,p.brass,6,.035);
  }else{
    plinth(m,0,h,0,w+.48,.682,d+.46,.85,roof);
    box(m,-1.5,h+.67,.715,1.987,1.35,2.25,p.base);
    box(m,1.98,h+.68,-1.254,.16,2.13,.16,p.brass);
    box(m,1.98,h+2.78,-1.254,.226,.298,.226,p.fire);
  }
  const panels=meshBuilder();
  for(const sign of [-1,1])front(panels,id,0,2.988,sign*(d*.5+.02),w-.481,h-3.54,sign);
  sides(panels,id,0,2.988,0,w+.04,h-3.54,d-.462);
  m.faceColorStart=m.colors.length;
  mergePlaced(m,panels,0,0,0);
}

function surroundings(groups,plan,p,terrain,trees){
  const {street:s}=plan;
  const planted=trees.slice();
  let houses=0;
  // Do not fill the inner canals with houses. Signposted bridges and
  // architectural silhouettes are still visible from the street below.
  for(let v=-3;v<=ridgeHeight+3;v+=3)for(let u=-3;u<=ridgeWidth+3;u+=3){
    const hash=(Math.imul(8197+u*7907+v*113,2654435761)^s.seed)>>>0;
    const x=(u-22)*spacing,z=(v-16)*spacing;
    if(hash%6===0)continue;
    let open=true;
    for(let b=v-1;b<=v+1;b++)for(let a=u-1;a<=u+1;a++){
      if(a>0&&a<ridgeWidth-1&&b>0&&b<ridgeHeight-1&&s.floor[ridgeTile(a,b)])open=false;
    }
    if(!open)continue;
    if((u<8||v<5||u>36||v>27)&&hash%4!==1){
      const k=(hash>>8)&3;
      groups.place('house-'+k,m=>lowerHouse(m,p,terrain.theme,k),x,waterLine-.074,z,(hash%4)*quarter,.77+(hash%51)*.01);
      houses++;
    }else if(hash%3!==0){
      groups.place('islet',m=>{
        cylinder(m,0,0,0,2.52,1.32,p.wall,7,1.914);
        cylinder(m,0,1.318,0,1.924,.193,terrain.leaf,7,1.861);
      },x,waterLine-.01,z);
      planted.push([x,waterLine+1.498,z,hash]);
    }
  }
  for(const [x,y,z,k] of planted){
    if(y>=-.4){
      groups.place('tub',m=>{
        cylinder(m,0,-1.304,0,.68,1.697,p.wall,8,.827);
        cylinder(m,0,.327,0,.873,.104,p.brass,8);
        cylinder(m,0,.414,0,.758,.029,terrain.leaf,8);
        box(m,0,-.298,0,1.643,.166,1.642,p.base);
      },x,y,z);
    }
    const variant=k%6;
    groups.place('grove-'+variant,()=>groveMesh(terrain,variant),x,y+(y>=-.4?.421:0),z,
      (k%128)*.049,(y>=-.4?.034:.061)+(k%31)*.001);
  }
  return {houses,plants:planted.length};
}

export function buildWatchStreet(plan){
  const groups=instanceMap(),track=watchTrack(plan.world),terrain=kartTopography(track);
  const paint=palette(plan.street,track,terrain);
  const {lamps,trees}=pave(groups,plan,paint);
  landmarks(groups,plan,paint,terrain);
  const welcome=watchEntrance(groups,plan,paint,track,terrain,spacing,rise,east,south);
  const {houses,plants}=surroundings(groups,plan,paint,terrain,trees);
  const water=terrain.coastal||['reef','harbor','island','underwater'].includes(plan.street.view.basin);
  const bottom=material(mixColor(paint.ink,water?paint.mint:track.environment.ground,water?.42:.67),
    water?surface.water:surface.wall);
  groups.place('basin',m=>quad(m,[-187,0,180],[187,0,180],[187,0,-180],[-187,0,-180],bottom),0,waterLine,0);
  const models=groups.finish();
  return {plan,track,terrain,paint,models,lamps,houses,plants,water,welcome,
    tint:colorRgba(track.environment.accent).slice(0,3)};
}
