// The race simulation ignores art props. Keep separate silhouettes readable
// across a bend, including for lots whose front does not face the grid.
// Each oriented rectangle provides two separating axes.
export function lotsOverlap(a,b,padding=2){
  const u=a.rotation||0,v=b.rotation||0;
  const dx=b.x-a.x,dz=b.z-a.z;
  const projected=(lot,angle)=>{
    const d=(lot.rotation||0)-angle;
    return (Math.abs(Math.cos(d))*lot.width+Math.abs(Math.sin(d))*lot.depth)*(lot.scale||1)*.5;
  };
  for(const angle of [u,v,u+Math.PI*.5,v+Math.PI*.5]){
    const distance=Math.abs(dx*Math.cos(angle)-dz*Math.sin(angle));
    if(distance>=projected(a,angle)+projected(b,angle)+padding)return false;
  }
  return true;
}

// The playfield is wide enough for a full-size prop beside these short
// diagonals if the front follows the street or the corner clears a neighbour.
// These are visual adjustments to the named lot, never to a waypoint.
const allowances=new Map([
  ['Kemet: The Devoured Sun',['Barque solaire',614,298]],
  ['Quake',['Portail de la corniche',618,278,.3]],
  ['Stellar Dream — Safe Colony Mission',['Sonde Hope-1',352,248]],
  ['Finding Frankie',['Gradins du palais',310,262,-.3]],
  ['Super Meat Boy',['Bosquet de départ',310,262,-.3]],
  ['La Petite Histoire de France',['Taverne de 1430',332,256,-.15]],
  ['The Amazing Patate Show',['Estrade de répétition',352,248]],
  ['Peepoodo — Safe Educational Adaptation',['Bosquet de repos',352,248]],
  ['Les Kassos',['Salle d’attente',352,248]]
]);

// Move neighbours together where there is not enough room to slide a
// single model. Entries follow the existing art brief's lot order (x, z,
// optional yaw). A null entry preserves a landmark in the distant skyline.
// The small overlap between the planning rectangles at the desert site
// is unoccupied sand. Check the actual geometry when editing those models.
const blocks=new Map([
  ['Alien',[[480,265],[320,270],[650,270],[480,340]]],
  ['Resident Evil',[[480,270],[480,338],[636,283]]],
  ['Mass Effect',[[480,265],[480,320],[313,263]]],
  ['Fallout',[[480,260],[480,323],[621,278]]],
  ['Stargate Atlantis',[[480,255],[320,265],[566,265],[649,270]]],
  ['Stargate Universe',[[305,261],[480,270],[480,336],[665,260]]],
  ['Minecraft',[[480,275],[310,260],[660,250],[480,342]]],
  ['Nexus de Convergence',[[480,275],[480,226],[378,279],[596,279]]],
  ['Halo',[null,[492,270],[359,261],[626,278]]],
  ['The Matrix',[[375,260],[600,261],[480,323]]],
  ['Stargate',[[469,276],null,[334,281],[610,300]]],
  ['Metal Gear',[[456,270],[310,270],[606,283]]],
  ['Doom',[[444,260],[322,266],[578,277]]],
  ['Star Wars',[[479,270],[323,278],[621,264],null]],
  ['Naruto',[[365,270],[575,275],null,[666,277]]],
  ['Méridien Creux',[[496,260],[385,260],[634,272]]],
  ['Viridienne Ultime',[[480,264],[482,329],[320,250],[660,260]]],
  ['Mythos Primordia',[[374,262],[484,260],[619,276]]],
  ['Valedor: The Shattered Crown',[[338,263],[467,265,Math.PI*.5],[586,276]]]
]);

const offsets=[[0,0]];
for(let radius=4;radius<=72;radius+=4){
  const steps=radius<24?16:32;
  for(let i=0;i<steps;i++){
    const a=2*Math.PI*i/steps;
    offsets.push([Math.round(Math.cos(a)*radius),Math.round(Math.sin(a)*radius)]);
  }
}

// Preserve each model's proportions, including the height. Search near the
// authored point before moving farther or reducing the scale. In the first
// pass no landmark may displace one already clear of the track. A deliberately
// nested arch and building at their original coordinates stay together.
export function positionLots(lots,track,clear){
  const sealed=l=>Object.freeze({...l,collision:false,scale:l.scale||1});
  const group=blocks.get(track.universe);
  if(group?.length===lots.length){
    const block=group.map((p,j)=>p?{...lots[j],x:p[0],z:p[1],
      rotation:p[2]??lots[j].rotation}:lots[j]);
    if(block.every(l=>clear(l,track)))return block.map(sealed);
  }
  const placed=lots.map(l=>clear(l,track)?l:null);
  const allow=p=>clear(p,track)&&!placed.some(q=>q&&lotsOverlap(p,q));
  const result=placed.map((old,j)=>{
    if(old)return old;
    const source=lots[j];
    const special=allowances.get(track.universe);
    if(special&&special[0]===source.label){
      const [,x,z,turn=0]=special;
      const p={...source,x,z,rotation:(source.rotation||0)+turn};
      if(allow(p)){placed[j]=p;return p;}
    }
    const make=(scale,x,z)=>({...source,x,z,width:source.width*scale,
      height:source.height*scale,depth:source.depth*scale});
    for(const scale of [1,.96,.92,.88,.84,.8,.76,.72,.68,.64,.6,.56,.52,.48,.44,.4]){
      const near=make(scale,source.x,source.z);
      for(const [x,z] of offsets){
        near.x=source.x+x;near.z=source.z+z;
        if(allow(near)){placed[j]=near;return near;}
      }
    }
    // A provisional route with no free interior site can always display
    // the model at true scale outside the loop, beyond the road margin.
    const side=source.x<480?-1:1;
    const far=make(1,source.x,source.z);
    const bound=Math.hypot(source.width,source.depth)*(source.scale||1)+track.roadWidth+80;
    const edge=side<0?Math.min(...track.waypoints.map(a=>a.x)):Math.max(...track.waypoints.map(a=>a.x));
    far.x=edge+side*bound;
    for(const q of placed){
      if(!q)continue;
      const extent=Math.hypot(q.width,q.depth)*(q.scale||1);
      const safeX=q.x+side*(bound+extent);
      if(side*safeX>side*far.x)far.x=safeX;
    }
    placed[j]=far;return far;
  });
  return result.map(sealed);
}
