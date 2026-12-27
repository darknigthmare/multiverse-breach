// The first expeditions use actual poses in the original 4 × 4 source.
// A registration pass reads 16 cells once per atlas. It measures the foot
// and two horizontal bands of the torso, independent of the weapon tip.
const firstAtlasMarks = new WeakMap();
function measureFirstAtlas(image) {
  if (firstAtlasMarks.has(image)) return firstAtlasMarks.get(image);
  const surface=document.createElement('canvas');
  surface.width=surface.height=1024;
  const g=surface.getContext('2d',{willReadFrequently:true});
  if (!g) return null;
  g.drawImage(image,0,0);
  let pixels;
  try {pixels=g.getImageData(0,0,1024,1024).data;}
  catch {firstAtlasMarks.set(image,null);return null;}
  const marks=[];
  for(let n=0;n<16;n++){
    const origin=(n%4)*256+Math.floor(n/4)*256*1024;
    const rows=[];
    let low=255,high=0;
    for(let y=0;y<256;y++){
      const row=[];
      for(let x=0;x<256;x++)if(pixels[4*(origin+1024*y+x)+3]>112)row.push(x);
      if(row.length>=3){low=Math.min(low,y);high=y;}
      rows.push(row);
    }
    const span=high-low;
    function axis(fraction){
      const samples=rows.slice(Math.round(low+span*fraction)-6,Math.round(low+span*fraction)+7)
        .filter(row=>row.length>4).map(row=>row[Math.floor(row.length/2)]).sort((a,b)=>a-b);
      return samples[Math.floor(samples.length/2)]??128;
    }
    const neck=axis(.28),waist=axis(.52);
    marks.push({foot:high,x:neck*.65+waist*.35,y:low+span*.30,
      lean:Math.max(-.55,Math.min(.55,Math.atan2(neck-waist,Math.max(32,span*.24))))});
  }
  firstAtlasMarks.set(image,marks);
  return marks;
}

const firstSequences=[
  [0,1,1,2,1,0],[4,5,6,7,6,5],[2,3,8,9,10,2],[0,2,2,1,2,0],
  [1,3,8,10,11,3],[2,12,13,14,13,1],[4,5,7,6,5,4],[12,13,14,14,14,14]
];

// Draw a complete native body before fitting the independent fabric. In the
// moving coordinate frame the glow and optional booster stitches follow it.
export function firstAtlasPose(ctx,body,layer,row,col,neck,ground,opacity,details){
  const marks=measureFirstAtlas(body);
  const cell=marks?firstSequences[row][col]:0;
  const bind=marks?.[0],target=marks?.[cell];
  const shift=target && cell ? ground-target.foot : 0;
  ctx.save();
  ctx.beginPath();ctx.rect(0,0,256,ground+1);ctx.clip();
  ctx.drawImage(body,256*(cell%4),256*Math.floor(cell/4),256,256,0,shift,256,256);
  if(cell){
    const x=1.28*neck[0],y=1.28*neck[1];
    ctx.translate(x+target.x-bind.x,y+shift+target.y-bind.y);
    ctx.rotate(target.lean-bind.lean);
    ctx.translate(-x,-y);
  }
  ctx.save();ctx.globalAlpha*=opacity;ctx.drawImage(layer,0,0,256,256);ctx.restore();
  details?.();
  ctx.restore();
}

// The single-pose plates keep their own ink. Each boot, gauntlet and the
// torso turns about a separate pivot. Overlapping cuts at the shoulder and
// hip maintain the joint; no frame is scaled or deformed by the gesture.
const longEquipment = {
  arca_nova:56, arca_marrow:54, arca_sable:55, arca_quillon:51, arca_oryn:54,
  oryn_pell:63, neris_vale:55, bramm_treize:48, eira_solenne:53, kael_venn:54,
  ysolde_quarz:56, sio_lume:57, cael_rhizome:54
};
// The illustrated editions stand with the rear boot slightly higher.
// Measured offsets in source pixels are needed only when that boot supports
// the whole body. Short props finish above the boot rather than slicing it.
const rearContact={arca_mirelle:9,seraphine_meridius:7,arca_bastion:3};
const propEnd={oryn_pell:77,neris_vale:82,arca_sable:74,arca_quillon:76,
  arca_marrow:82,sio_lume:75,kael_venn:82,cael_rhizome:82,ysolde_quarz:82};
export function firstPlatePose(ctx,image,row,col,neck,w,h,details,id){
  const unit=w/(w===480?480:80);
  const [x,y,span,length,offset]=neck.map(n=>n*unit);
  const hip=x+offset,waist=y+length,hem=Math.round(waist+(h-waist)*.28);
  const reach=[0,-.3,-.6,1,.55,.12][col];
  const breath=[0,-1,-1,0,1,1][col];
  const stride=[0,.8,1,0,-.8,-1][col];
  const drop=[breath,1-Math.abs(stride),1-reach,2+breath*.35,breath,2+Math.abs(reach),1.5+breath,1+col*.62][row]*h/100;
  const angle=[breath*.012,.065,.10*reach,-.035,-.035*reach,-.08*(1+reach*.4),.045,.02*col][row];
  const hand=[breath*.028,.17*stride,-reach*.26,-.12+breath*.05,-.16+breath*.08,.14,-.13,.08][row];
  const radius=span*.58;
  const draw=()=>ctx.drawImage(image,0,0,w,h);
  function pivot(ax,ay,theta){ctx.translate(ax,ay);ctx.rotate(theta);ctx.translate(-ax,-ay);}
  function piece(points,ax,ay,theta,dx=0,dy=0){
    ctx.save();ctx.translate(dx,dy);pivot(ax,ay,theta);
    ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);
    ctx.closePath();ctx.clip();draw();ctx.restore();
  }
  if(row===0&&col===0){draw();details?.();return;}
  ctx.save();
  // Grounded contact is always the planted leg. The trailing leg clears
  // the ground during the stride and curls up into the jumping pose.
  // A lance, shield or spyglass has a single attachment at the hand.
  // Reserve its whole profile before cutting either boot, arm or hood.
  const edgeR=longEquipment[id]*unit||w;
  const bottom=propEnd[id]*unit||h;
  const swing=row===1?stride:row===6?-.7+breath*.18:0;
  for(const side of [-1,1]){
    const raised=Math.max(0,side*swing);
    const edge=side<0?0:edgeR;
    const inner=hip-side*1.5;
    const axis=hip+side*radius*.58;
    const knee=Math.round(hem+(h-hem)*.32);
    const top=hem-h*.062;
    const tip=side>0&&bottom<h?[[edge,bottom],[w,bottom],[w,h]]:[[edge,h]];
    const planted=side>0&&swing<0?(rearContact[id]||0):0;
    ctx.save();
    ctx.translate(-side*raised*w*.025,planted-raised*h*.023);
    pivot(axis,hem,raised*.13);
    if(raised>0){
      const cut=Math.min(knee,bottom);
      piece([[inner,top],[edge,top],[edge,cut+h*.012],[inner,cut+h*.012]],axis,hem,0);
      piece([[inner,cut-h*.032],[edge,cut-h*.032],...tip,[inner,h]],
        axis,cut,-raised*.45,0,-raised*h*.024);
    }else piece([[inner,top],[edge,top],...tip,[inner,h]],axis,hem,0);
    ctx.restore();
  }
  if(edgeR<w){
    const grip=y+length*.72;
    const turn=hand*.56;
    const footClearance=(id==='arca_nova'||id==='eira_solenne')?0:h*.01;
    piece([[edgeR,0],[w,0],[w,bottom],[edgeR,bottom]],edgeR,grip,
      turn,0,Math.min(drop,footClearance)-Math.max(0,turn)*(w-edgeR)*.5);
  }
  ctx.translate(0,drop);
  pivot(hip,waist,angle);
  const left=x-radius,right=Math.min(x+radius,edgeR);
  const shoulder=y+length*.20;
  const end=hem+h*.009;
  for(const side of [-1,1]){
    const edge=side<0?0:edgeR;
    const joint=side<0?left:right;
    const overlap=joint-side*w*.032;
    piece([[edge,shoulder],[overlap,shoulder],[overlap,end],[edge,end]],
      joint,shoulder,side*hand*(side>0&&edgeR<w ? .28 : 1));
  }
  piece([[0,0],[edgeR,0],[edgeR,shoulder+h*.023],[right,shoulder+h*.023],
    [right,end],[left,end],[left,shoulder+h*.023],[0,shoulder+h*.023]],hip,waist,0);
  details?.();
  ctx.restore();
}
