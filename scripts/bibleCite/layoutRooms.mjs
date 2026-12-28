import { readFileSync,writeFileSync } from 'node:fs';
import { watchPlan } from '../../src/game/watch/round.js';
import { roomPlan } from '../../src/game/watch/roomPlans.js';
import { tourGuide } from '../../src/game/watch/roomTour.js';
import { ridgeWorks } from '../../src/game/mosaicRidgeStories.js';
import routes from '../../src/game/districtRoutes.json' with {type:'json'};

// S = scale model, L = leaded glass, R = transmission. Slots 1..3 belong
// to the floor plan, 4..7 are the four surveyed corners in roomCards.
// The first 76 display orders are fixed. Keep their routes while placing
// the later districts, including those with the same type of installation.
const fixed={
  loom:'165 624 417',
  seals:'167 243 517',
  station:'126 357 256 174',
  expo:'612 475 257',
  choir:'146 751 472',
  forum:'517 623 471',
  debt:'475 614 276',
  moor:'157 627 516',
  barque:'672 415 347',
  bureau:'645 741 562',
  twin:'512 573 145',
  voice:'347 651 274',
  bank:'627 517 463',
  rental:'641 756 214',
  nexus:'576 427 156 472',
  span:'723 456 175',
  terraces:'147 526 724',
  tide:'572 167 473 657',
  valves:'467 156 642',
  fleet:'175 342 572',
  cape:'274 571 657',
  anvil:'412 617 547',
  seeds:'417 624 576 725',
  parade:'624 367 425'
};
const locked=new Set(),occupied=new Map(),placed=new Map(),sites=[];
const orders=[];
for(let i=1;i<=5;i++)for(let j=i+1;j<=6;j++)for(let k=j+1;k<=7;k++)orders.push(''+i+j+k);
const permutations=['012','021','102','120','201','210'];
const rotate=(s,k)=>Array.from(permutations[k],j=>s[j]).join('');
for(const world of Object.keys(routes).sort()){
  const plan=watchPlan(world),key=plan.street.view.key;
  const row=Array(plan.posts.length);
  placed.set(key,row);
  for(const post of plan.posts){
    const pinned=fixed[key]?.split(' ')[post.index];
    const record={plan,post,key,row,choices:[]};
    // Keep the walk interesting by favouring cases in three different
    // corners, without making the visitor circle the same instrument twice.
    for(const choice of pinned?[pinned]:orders){
      const room=roomPlan(plan,post,choice);
      if(!room)continue;
      const path=tourGuide(room);
      if(!path)continue;
      const occupiedBays=choice.split('').filter(x=>x>'3').length;
      const target=30+post.h+post.index;
      const cost=Math.abs(path.length-target)-occupiedBays*2;
      record.choices.push({choice,path,cost});
    }
    if(pinned){
      const pick=record.choices[0];
      if(!pick||locked.has(pick.path))throw Error(key+' '+post.index+' '+pinned);
      locked.add(pick.path);
      row[post.index]=pinned;
    }else{
      record.choices.sort((a,b)=>a.cost-b.cost);
      sites.push(record);
    }
  }
}

function assign(site,seen){
  for(const option of site.choices){
    const {path}=option;
    if(locked.has(path)||seen.has(path))continue;
    seen.add(path);
    const previous=occupied.get(path);
    if(previous&&!assign(previous,seen))continue;
    occupied.set(path,site);
    site.pick=option;
    return true;
  }
  return false;
}
const fail=[];
for(const site of sites.sort((a,b)=>a.choices.length-b.choices.length)){
  if(!assign(site,new Set()))fail.push([site.key,site.post.index,site.post.code,site.choices.length]);
}
if(fail.length)throw Error('No distinct tour for '+fail.length+' posts '+JSON.stringify(fail.slice(0,6)));

const coordinates=new Set();
for(const world of Object.keys(routes)){
  const plan=watchPlan(world),key=plan.street.view.key;
  if(!fixed[key])continue;
  for(const p of plan.posts){
    const stamp=roomPlan(plan,p,placed.get(key)[p.index]).stops.join();
    if(coordinates.has(stamp))throw Error('Duplicate case order '+key);
    coordinates.add(stamp);
  }
}
for(const {plan,key,row,post,pick} of sites){
  const [x,y,h,phase]=ridgeWorks[key][0][post.index];
  for(let n=0;n<6;n++){
    const order=rotate(pick.choice,(x+2*y+3*h+phase+n)%6);
    const stamp=roomPlan(plan,post,order).stops.join();
    if(coordinates.has(stamp))continue;
    coordinates.add(stamp);
    row[post.index]=order;
    break;
  }
  if(!row[post.index])throw Error('Case order exhausted '+key+' '+pick.choice);
}
const target=new URL('../../src/game/watch/roomOrders.js',import.meta.url);
const body=[...placed].map(([key,row])=>'  '+JSON.stringify(key)+':'+JSON.stringify(row));
const output='// Rebuild with node scripts/bibleCite/layoutRooms.mjs\nexport const places={\n'+body.join(',\n')+'\n};\n';
if(process.argv.includes('--check')){
  if(readFileSync(target,'utf8')!==output)throw Error('Rebuild '+target.pathname);
}else writeFileSync(target,output);
console.log({worlds:placed.size,walks:occupied.size+locked.size,displays:coordinates.size});
