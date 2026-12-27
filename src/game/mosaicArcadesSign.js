import { districtRoute } from './districtRpgSites.js';
import { carFor } from './mosaicArcadesLine.js';
import { ink, paper, sun, box, panel, gem } from './mosaicArcadesPaint.js';

const seals=new WeakMap();

// The five stops of the district's actual street trial, engraved into a
// 50 × 20 relief. Preserve the direction of the walk in both languages.
export function districtSeal(world){
  const route=districtRoute(world);
  if(!route)return null;
  if(seals.has(route))return seals.get(route);
  const [,biome,[stone,base,edge,trim],,points]=route;
  function fit(axis,size){
    const values=points.map(point=>point[axis]);
    const low=Math.min(...values),scale=size/Math.max(1,Math.max(...values)-low);
    return value=>Math.round((value-low)*scale);
  }
  const u=fit(0,50),v=fit(1,20);
  const nodes=points.map(([x,y])=>[u(x)-25,v(y)-10]);
  const seal={nodes,stone,base,edge,trim,kind:carFor({biome})};
  seals.set(route,seal);
  return seal;
}

function rod(c,x,y,u,v,t){
  const n=Math.max(Math.abs(x-u),Math.abs(y-v),1);
  for(let i=0;i<=n;i++)box(c,x+Math.round((u-x)*i/n),y+Math.round((v-y)*i/n),2,2,t);
}

export function paintSeal(c,seal,x,y){
  const {nodes,stone,base,trim}=seal;
  panel(c,x-33,y-16,67,34,base,trim);
  box(c,x-30,y-13,61,28,stone);
  for(let i=1;i<nodes.length;i++){
    const [a,b]=nodes[i-1],[u,v]=nodes[i];
    rod(c,x+a,y+b,x+u,y+v,trim);
  }
  for(const [j,[u,v]] of nodes.entries()){
    gem(c,x+u,y+v,4,ink);
    gem(c,x+u,y+v,3,j===0?'#75e4ff':j===nodes.length-1?'#ffc478':paper);
  }
}

// The canopy and the local car belong to the same craft. Mount the
// relief above the numbered doorway and leave the threshold unobstructed.
export function lineCanopy(c,seal,wing){
  const {kind,base,edge,stone,trim}=seal;
  panel(c,-44,-86,88,29,stone,trim);
  for(const d of [-1,1]){
    const x=38*d;
    panel(c,x-4,-80,9,23,edge,trim);
    box(c,x,-77,2,16,trim);
    if(kind==='lantern'){
      for(let j=0;j<13;j++){
        const h=Math.round(Math.max(0,7-j)**2/5);
        box(c,(47-j*3)*d-2,-89-h,6,9,base);
        box(c,(47-j*3)*d-2,-89-h,5,2,trim);
      }
      panel(c,x-5,-83,10,15,'#bf4534',sun);box(c,x-2,-81,4,9,sun);
    }else if(kind==='sail'){
      box(c,x,-108,2,22,ink);
      for(let j=0;j<17;j++)box(c,d>0?x-2-j:x+3,-106+j,j+1,1,j===7?edge:paper);
      rod(c,0,-88,x,-102,trim);
    }else if(kind==='jet'){
      for(let j=0;j<8;j++){
        const u=(31+j*2)*d;
        box(c,u-1,-94+2*j,5,9,edge);box(c,u,-94+2*j,3,2,trim);
      }
      box(c,x-3,-105,3,14,stone);box(c,x-4,-104,5,3,trim);
    }else if(kind==='boiler'){
      for(let j=0;j<2;j++){
        const u=d*(34-13*j),y=-96-8*((j+wing)%2);
        panel(c,u-5,y,11,-83-y,edge,sun);
        panel(c,u-6,y-2,13,6,base,trim);
      }
      for(let j=0;j<8;j++)box(c,d*(6*j)-1,-87,3,3,sun);
    }else if(kind==='leaf'){
      rod(c,x,-81,d*5,-94,edge);
      for(let j=0;j<5;j++){
        const u=d*(35-7*j),v=-88-(j+wing)%3*4;
        gem(c,u,v,8,stone);gem(c,u,v,6,edge);
        box(c,u-3,v-2,6,2,trim);
      }
    }else if(kind==='relic'){
      for(let j=0;j<4;j++)panel(c,-44+9*j,-86-j*4,88-18*j,6,edge,sun);
      gem(c,0,-97,8,stone);gem(c,0,-97,6,sun);gem(c,0,-97,3,paper);
    }else if(kind==='coach'){
      for(let j=0;j<5;j++)box(c,d*(44-j*2)-4,-85-j*3,9,6,base);
      panel(c,x-4,-99,9,12,edge,trim);gem(c,x,-96,4,sun);
      rod(c,-33,-88,0,-100,trim);rod(c,0,-100,33,-88,trim);
    }else if(kind==='prism'){
      for(let j=0;j<4;j++){
        const h=7+(j+wing*2)%4*4,u=d*(37-j*10);
        for(let v=0;v<h;v++){
          const w=1+Math.round(4*v/h);
          box(c,u-w,-85-h+v,w,1,trim);box(c,u,-85-h+v,w,1,edge);
        }
      }
    }else{
      for(let j=0;j<8;j++){
        const u=d*(41-5*j),h=1+Math.abs(seal.nodes[j%5][1]);
        panel(c,u-2,-87-h,5,h+4,edge,trim);
        box(c,u-1,-89-h,3,3,paper);
      }
    }
  }
  paintSeal(c,seal,0,-70);
}
