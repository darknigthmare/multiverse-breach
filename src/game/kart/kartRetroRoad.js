import {launchSignal} from './kartLaunch.js';
import {paintGantry} from './kartGantrySprite.js';
import {groveTile} from './kartGroveSprite.js';
import { AIR,sceneEffects } from '../sceneOptics.js';
import { localAir,precipitation,raceWeather,sceneDaylight } from '../sceneDaylight.js';
import { kartTopography, tunnelProfile } from './kartTopography.js';

// One distance coordinate along the connected road for every scanline, prop
// and piece of paint. A nearby parallel straight must stay out of the picture.
const mod=(n,d)=>(n%d+d)%d;
export function relativeDistance(a,b,length){
  return mod(a-b+length*.5,length)-length*.5;
}
export function cameraDepth(engine){
  const horizon=engine.getRaceCameraHorizon();
  const range=engine.height+32-horizon;
  return {horizon,range,eye:((engine.height-(engine.rearClearance??92)-horizon)/range)**(1/1.65)};
}

export function roadSections(engine){
  const {track}=engine;
  const {totalLength:length,cumulative}=track.pathMetrics;
  const position=length*engine.getRouteProgress(engine.getPlayerRoadAnchor());
  const plan=kartTopography(track);
  const {eye}=cameraDepth(engine),near=510*(eye-1),far=510*eye;
  const spacing=length/(2*Math.round(length/27));
  // Absolute station numbers wrap on an even number of stripes at the line.
  const stations=[far,near];
  for(let n=Math.ceil((position+near)/spacing);n*spacing<position+far;n++){
    stations.push(n*spacing-position);
  }
  const spans=[];
  if(plan)for(const site of [plan.bridge,plan.tunnel]){
    const a=track.waypoints[site.index];
    const center=relativeDistance(cumulative[site.index]+Math.hypot(site.x-a.x,site.z-a.y),position,length);
    const start=center-site.span*.5,end=center+site.span*.5;
    if(start>=far||end<=near)continue;
    const steps=Math.max(4,Math.ceil(site.span/23));
    const ribs=[];
    for(let i=steps;i>=0;i--){
      const d=start+site.span*i/steps;
      if(d<near||d>far)continue;
      stations.push(d);ribs.push({d,i});
    }
    if(start<near)ribs.push({d:near,i:steps*(near-start)/site.span,clipped:true});
    if(end>far)ribs.unshift({d:far,i:steps*(far-start)/site.span,clipped:true});
    spans.push({site,steps,start,end,ribs,tunnel:site===plan.tunnel});
  }
  const row=gap=>{
    const point=engine.projectRallyRoad(gap,0);
    return {...point,gap,w:point.roadScale*track.roadWidth*.5};
  };
  const rows=stations.sort((a,b)=>b-a).filter((d,i)=>!i||stations[i-1]-d>.000001).map(row);
  const strips=[];
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],b=rows[i],gap=(a.gap+b.gap)*.5;
    const n=Math.floor(mod(position+gap,length)/spacing);
    strips.push({a,b,n,span:spans.find(s=>s.start<=gap&&s.end>=gap)});
  }
  const ornaments=[];
  for(const s of spans){
    const ribs=s.ribs.map(r=>({...r,p:row(r.d)}));
    for(let i=0;i<ribs.length;i++){
      const rib=ribs[i];
      ornaments.push({gap:rib.d,rib,previous:ribs[i-1],span:s});
    }
  }
  // Alternate roadside beacons and groves. Their feet stay in the same
  // physical positions while the player drifts, rewinds or brakes.
  const interval=length/(2*Math.round(length/104));
  for(let slot=Math.ceil((position+near)/interval);slot*interval<position+far;slot++){
    const gap=slot*interval-position;
    if(spans.some(s=>gap>=s.start-10&&gap<=s.end+10))continue;
    ornaments.push({gap,p:row(gap),slot:mod(slot,Math.round(length/interval))});
  }
  const toStart=relativeDistance(0,position,length);
  if(plan&&track.environment&&toStart>=near&&toStart<far){
    ornaments.push({gap:toStart,p:row(toStart),gantry:track,signal:launchSignal(engine)});
  }
  ornaments.sort((a,b)=>b.gap-a.gap);
  return {plan,width:engine.width,strips,ornaments,covered:spans.some(s=>s.tunnel&&s.start<0&&s.end>0)};
}

function polygon(ctx,color,...points){
  ctx.fillStyle=color;
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);
  ctx.closePath();ctx.fill();
}
function line(ctx,color,width,...points){
  ctx.strokeStyle=color;ctx.lineWidth=width;
  ctx.beginPath();ctx.moveTo(...points[0]);
  for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);
  ctx.stroke();
}
function oval(ctx,color,x,y,w,h){
  ctx.fillStyle=color;
  ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill();
}
// Submit a colour at a time. Hundreds of tiny alpha polygons per frame are
// particularly expensive for software WebGL drivers emulating a 2D canvas.
const classic={road:'#303443',shoulder:'#39c5bb',accent:'#ffeb3b'};
const ink='#0b1528',chalk='#f3fdff';
export function paintRetroTrack(ctx,scene,environment){
  const {road,shoulder,accent}=environment||classic;
  const {strips}=scene;
  ctx.save();
  function band(color,l,r,keep,paired=false){
    ctx.beginPath();
    for(let i=0;i<strips.length;){
      const start=i;
      if(keep&&!keep(strips[i])){i++;continue;}
      while(++i<strips.length&&(!keep||keep(strips[i]))){ /* join adjacent stations */ }
      const a=strips[start].a,b=strips[i-1].b;
      for(let side=1;side>=(paired?-1:1);side-=2){
        ctx.moveTo(a.x+side*l*a.w,a.y-.32);
        ctx.lineTo(a.x+side*r*a.w,a.y-.32);
        for(let j=start+1;j<i;j++){
          const p=strips[j].a;
          ctx.lineTo(p.x+side*r*p.w,p.y);
        }
        ctx.lineTo(b.x+side*r*b.w,b.y+.32);
        ctx.lineTo(b.x+side*l*b.w,b.y+.32);
        for(let j=i-1;j>start;j--){
          const p=strips[j].a;
          ctx.lineTo(p.x+side*l*p.w,p.y);
        }
        ctx.closePath();
      }
    }
    ctx.fillStyle=color;
    ctx.fill();
  }
  const odd=s=>s.n%2,mark=s=>s.n%4===0,deck=s=>s.span&&!s.span.tunnel;
  band('#0812233b',-1.15,1.15);
  if(scene.plan)band(scene.plan.stone,-1.15,1.15,deck);
  band(ink,-1.062,1.062);
  band(shoulder,-1.062,1.062,odd);
  band(road,-1,1);
  band('#ffffff0d',-1,1,s=>s.n%4===1);
  band('#0818230e',-1,1,s=>s.n%4===3);
  band('#0e133b75',-1,1,s=>s.span?.tunnel);
  band('#e1ac7029',-.986,.986,deck);
  for(const entry of strips)if(deck(entry)){
    const {a}=entry;
    line(ctx,'#07193170',.4+a.t*1.6,[a.x-a.w,a.y],[a.x+a.w,a.y]);
  }
  band('#f1ffffc9',-.011,.011,mark);
  band('#0413234d',.918,1,null,true);
  band(shoulder,.89,.904,null,true);
  band('#f8ffffb3',.988,1.006,null,true);
  band('#ffffff8e',1.026,1.061,odd,true);
  band(accent,.931,.944,mark,true);
  band('#08132013',.34,.52,null,true);
  band('#10152310',.43,.45,null,true);
  // Two arcs of worn bitumen and small glints of aggregate. Vary only
  // with the road station, so individual grains never shimmer at rest.
  for(let parity=0;parity<2;parity++){
    ctx.beginPath();
    for(const {a,b,n} of strips){
      if(a.t<=.16)continue;
      for(let k=1+(n+parity)%2;k<=5;k+=2){
        const s=(n*31+k*23)%97,t=((s*43)%31)/31;
        const center=a.x*(1-t)+b.x*t,offset=(.06+s*.0083)*(a.w*(1-t)+b.w*t);
        const y=a.y+(b.y-a.y)*t;
        for(const x of [center-offset,center+offset]){
          ctx.rect(x,y,1+a.t*(1+s%6),.5+a.t*.94);
        }
      }
    }
    ctx.fillStyle=parity?'#081c393b':'#ffffff2c';
    ctx.fill();
  }
  ctx.restore();
}

function bridge(ctx,{span:{steps,site},rib,previous},p,light){
  const {frame,stone,tip}=p;
  const cable=site.kind==='cable',truss=site.kind==='truss',wood=site.kind==='trestle';
  const thin=Math.max(1,rib.p.w*.007);
  const top=i=>{
    const x=i/steps*2-1;
    return truss?.56:cable?.23+1.02*x*x:wood?.23+.17*x*x:.24+.46*Math.sqrt(Math.max(0,1-x*x));
  };
  const foot=(r,side,h)=>[r.p.x+side*r.p.w*1.118,r.p.y-h*r.p.w];
  const tower=rib.i===0||rib.i===steps;
  for(const side of [-1,1]){
    const pt=(r,h)=>foot(r,side,h);
    const column=top(rib.i);
    if(previous){
      polygon(ctx,stone,pt(previous,0),pt(previous,.072),pt(rib,.072),pt(rib,0));
      polygon(ctx,frame,pt(previous,.017),pt(previous,.053),pt(rib,.053),pt(rib,.017));
      line(ctx,light,thin,pt(previous,.072),pt(rib,.072));
      for(const h of [.14,.18])line(ctx,h===.14?stone:frame,thin*1.8,pt(previous,h),pt(rib,h));
      const from=pt(previous,top(previous.i)),to=pt(rib,column);
      line(ctx,ink,thin*(cable?2.1:4.7),from,to);
      line(ctx,frame,thin*(cable?1.4:3.1),from,to);
      if(truss)line(ctx,frame,thin*3,pt(previous,rib.i%2?.18:.56),pt(rib,rib.i%2?.56:.18));
    }
    if(rib.clipped)continue;
    const stem=pt(rib,0),peak=pt(rib,column+.04);
    line(ctx,ink,thin*(tower?15:4),stem,peak);
    line(ctx,frame,thin*(tower?11:2.5),stem,peak);
    line(ctx,tip,thin,stem,peak);
    if(tower||rib.i%2===0){
      const [x,y]=pt(rib,.205);
      oval(ctx,light+'42',x,y,thin*10,thin*10);
      oval(ctx,chalk,x,y,thin*2.7,thin*2.7);
    }
  }
  if(tower&&cable){
    for(const [h,width,color] of [[1.24,13,ink],[1.24,9,frame],[1.22,2,light]]){
      line(ctx,color,thin*width,foot(rib,-1,h),foot(rib,1,h));
    }
  }
}

function tunnel(ctx,{span:{site,steps},rib,previous},plan,accent){
  const {kind}=site;
  const wood=kind==='roots',glass=['glass','prism','ice'].includes(kind);
  const color=kind==='brass'?'#ffcd70':kind==='ice'?'#d8f6ff':accent;
  const frame=wood?'#8f7748':plan.frame;
  const profile=tunnelProfile(kind);
  const ring=r=>profile.map(([u,h])=>[r.p.x+r.p.w*u*1.124,r.p.y-r.p.w*Math.max(0,h)*.0145]);
  const points=ring(rib);
  const thickness=Math.max(1.2,rib.p.w*.012);
  const portal=rib.i===0||rib.i===steps;
  if(previous){
    const back=ring(previous);
    for(let i=1;i<points.length;i++){
      const end=i===1||i===points.length-1;
      const panel=[back[i-1],back[i],points[i],points[i-1]];
      const clear=!end&&(glass||wood&&previous.i%2===0||
        i===Math.floor(points.length/2)&&previous.i%3===0);
      polygon(ctx,clear?color+'45':plan.stone,...panel);
      if(!clear)polygon(ctx,(i+previous.i)%2?'#0c10285e':'#faffff0f',...panel);
      if(end){
        const bottom=i===1?0:i;
        const side=(r,h)=>[r[bottom][0],r[bottom][1]*(1-h)+r[bottom===0?1:bottom-1][1]*h];
        polygon(ctx,frame,side(points,.05),side(points,.25),side(back,.25),side(back,.05));
        line(ctx,color,thickness*2,side(points,.20),side(back,.20));
      }
      if(!end&&i%2===0){
        line(ctx,ink,thickness*2,back[i],points[i]);
        line(ctx,color,thickness*.75,back[i],points[i]);
      }
    }
  }
  if(rib.clipped)return;
  ctx.lineJoin='round';
  line(ctx,ink,thickness*(portal?11:3.8),...points);
  line(ctx,portal?frame:plan.frame,thickness*(portal?8:2.2),...points);
  if(portal){
    line(ctx,color,thickness,...points);
    if(kind==='basalt'||kind==='brass')for(const [x,y] of points.slice(2,-2)){
      if(kind==='brass')oval(ctx,color,x,y,thickness*2.6,thickness*2.6);
      else polygon(ctx,color,[x-thickness*2,y],[x,y+thickness*11],[x+thickness*2,y]);
    }
  }
  if(portal||rib.i%2===0)for(const [x,y] of [points[2],points.at(-3)]){
    oval(ctx,color+'45',x,y,thickness*9,thickness*9);
    oval(ctx,chalk,x,y,thickness*2.1,thickness*2.1);
  }
}

// A branching fan, with polyps close to the growing tips. Everything in a
// grove is determined by its station rather than by wall time.
function fan(ctx,n,leaf,tip){
  const twig=(x,y,len,angle,depth,k)=>{
    const dx=Math.cos(angle)*len,dy=Math.sin(angle)*len;
    const end=[x+dx,y+dy],mid=[x+dx*.42+.026*Math.sin(k),y+dy*.53];
    const width=.011+.017*depth;
    line(ctx,'#732d4f',width*1.14,[x,y],mid,end);
    line(ctx,leaf,width,[x,y],mid,end);
    line(ctx,tip,width*.2,[x-width*.3,y],mid,end);
    if(depth>0){
      const offset=.37+.22*Math.sin(k*3.1);
      twig(...end,len*.76,angle-offset,depth-1,k+3);
      twig(...end,len*.8,angle+offset*.9,depth-1,k+7);
    }else{
      oval(ctx,tip,...end,.02,.025);
      oval(ctx,chalk,...mid,.011,.014);
    }
  };
  ctx.lineCap='round';
  twig(0,0,.32,-1.57+Math.sin(n)*.17,3,n);
  twig(-.01,-.05,.26,-2.16,2,n+4);
  twig(.02,-.05,.21,-.7,2,n+8);
  polygon(ctx,'#3f6984',[-.27,.005],[-.17,-.109],[.07,-.14],[.24,-.05],[.3,.005]);
  polygon(ctx,'#83adc4',[-.17,-.109],[.07,-.14],[-.02,-.064]);
}

function grove(ctx,p,slot,side,plan,accent,width){
  const n=slot*41+plan.seed+(side>0?13:0),kind=plan.planting;
  const x=p.x+side*p.w*(1.46+(n%13)*.045);
  const h=p.w*(.61+(n%17)*.034);
  if(x+h*.91<0||x-h*.91>width)return;
  ctx.save();
  ctx.translate(x,p.y);ctx.scale(side*h,h);
  const doc=ctx.canvas?.ownerDocument;
  const variant=mod(n,6);
  const tile=groveTile(plan,variant,doc);
  if(tile){
    oval(ctx,'#09162f50',.04,0,.32,.052);
    ctx.drawImage(tile,-128/222,-244/222,256/222,256/222);
    ctx.restore();
    return;
  }
  paintGrove(ctx,kind,plan,accent,variant);
  ctx.restore();
}
function paintGrove(ctx,kind,plan,accent,n){
  const {stone,frame}=plan;
  const [leaf,tip]=kind==='blossom'?['#ce8299','#ffd0df']:[plan.leaf,plan.tip];
  ctx.save();
  oval(ctx,'#09162f50',.04,0,.32,.052);
  const bark=kind==='birch'?'#d8ceb9':'#65424b';
  if(['prism','stack','basalt','voxel'].includes(kind)){
    for(let i=0;i<3;i++){
      const left=-.24+i*.16,y=-.54-((n+i*13)%8)*.055;
      polygon(ctx,i===1?frame:leaf,[left,0],[left,y],[left+.154,y],[left+.154,0]);
      polygon(ctx,stone+'96',[left+.098,0],[left+.098,y],[left+.154,y],[left+.154,0]);
      polygon(ctx,tip,[left,y],[left+.076,y-(kind==='stack'?.01:.12)],[left+.154,y],[left+.076,y+.1]);
      if(kind==='stack')polygon(ctx,accent,[left,y+.11],[left+.154,y+.11],[left+.154,y+.16],[left,y+.16]);
    }
  }else if(kind==='coral'){
    fan(ctx,n,leaf,tip);
  }else{
    const crown=kind==='fern'?-.49:kind==='palm'?-.8:-.86;
    polygon(ctx,bark,[-.052,.008],[.05,.008],[.023,crown],[-.008,crown]);
    if(kind==='palm'||kind==='fern'){
      const y=kind==='palm'?-.8:-.49;
      for(const s of [-1,1])for(let i=0;i<3;i++){
        const w=s*(.24+i*.13),v=y-.31+i*.25;
        polygon(ctx,i===1?tip:leaf,[0,y],[w*.56,v-.13],[w,v+.06],[w*.48,v-.024]);
      }
    }else if(kind==='cypress'||kind==='fir'){
      for(let i=0;i<3;i++){
        const y=-.13-i*.235,w=(.31-i*.067)*(kind==='fir'?1:.52);
        polygon(ctx,leaf,[-w,y],[0,y-.49],[w,y]);
        polygon(ctx,i===2?tip:'#08173145',[.02,y],[0,y-.48],[w,y]);
      }
    }else{
      for(const [a,b,r] of [[.11,-.61,.24],[-.13,-.69,.2],[0,-.84,.216]]){
        oval(ctx,leaf,a,b,r,r*1.14);
        oval(ctx,tip,a-.035,b-r*.42,r*.78,r*.53);
      }
    }
  }
  ctx.restore();
}

export function paintRetroWorks(ctx,scene,environment,from=0,to=scene.ornaments.length){
  if(!scene.plan)return;
  ctx.save();
  const {accent}=environment||classic;
  for(let i=from;i<to;i++){
    const stamp=scene.ornaments[i];
    const {span,p,slot,gantry,signal}=stamp;
    if(stamp.paint)stamp.paint(ctx,stamp);
    else if(gantry){
      // Once the rear axle clears the beam, it passes overhead. A tall
      // phone would otherwise keep this sprite over the apex up to 100
      // road units behind the kart. The stripe stays on its own scanline.
      if(stamp.gap<=-42)continue;
      ctx.save();
      const f=Math.min(1,(stamp.gap+42)/36);
      ctx.globalAlpha*=f*f*(3-2*f);
      ctx.translate(p.x,p.y);
      // A sprite cannot pass over the camera. Let the beam clear the
      // top of the view as the chase camera reaches the chequered line.
      ctx.scale(p.roadScale,p.roadScale*(.71+.28*p.t));
      paintGantry(ctx,gantry,signal);
      ctx.restore();
    }else if(span){
      if(span.tunnel)tunnel(ctx,stamp,scene.plan,accent);
      else bridge(ctx,stamp,scene.plan,accent);
      environment?.quarter?.passages?.stamp(ctx,stamp);
    }else for(const side of [-1,1]){
      if(p.t>.07&&(slot+(side>0?1:0))%2===0)grove(ctx,p,slot,side,scene.plan,accent,scene.width);
      const x=p.x+side*p.w*1.12,h=p.w*(slot%3===0?.285:.165);
      if(x<-24||x>scene.width+24)continue;
      oval(ctx,'#08132f60',x,p.y,h*.36,h*.056);
      ctx.fillStyle=ink;ctx.fillRect(x-h*.095,p.y-h,h*.19,h);
      ctx.fillStyle=scene.plan.frame;ctx.fillRect(x-h*.045,p.y-h,h*.09,h);
      ctx.fillStyle=accent;ctx.fillRect(x-h*.1,p.y-h,h*.2,h*.2);
      ctx.fillStyle=chalk;ctx.fillRect(x-h*.09,p.y-h,h*.18,h*.07);
    }
  }
  ctx.restore();
}

// In the light renderer the sky, wake and lamp cones belong to the world
// canvas. Cues, drivers, lettering and the minimap are painted afterwards.
export function retroAir(engine,root=globalThis.document?.documentElement){
  if(!(sceneEffects(root)&AIR))return null;
  const {track,time}=engine;
  const data=root?.dataset;
  const still=data?.gameMotion==='reduced'||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const weather=localAir[track.universe]||raceWeather[track.environment?.theme||'nexus'];
  return sceneDaylight([.08,.25,.49],[.3,.57,.62],weather,time,still,data);
}

export function paintRetroSky(ctx,engine,scene,light){
  if(!light)return;
  const {hour,weather,night,sun}=light;
  const {width:w,height:h,time,player,gridHeading}=engine;
  const horizon=engine.getRaceCameraHorizon();
  const sunset=Math.min(Math.abs(hour-6),Math.abs(hour-18));
  const warm=Math.max(0,1-sunset*.59);
  ctx.save();
  if(night||warm){
    const wash=ctx.createLinearGradient(0,0,0,h);
    wash.addColorStop(0,'rgba(9,13,65,'+(.82*night+.19*warm)+')');
    wash.addColorStop(horizon/h,'rgba(29,30,85,'+(.53*night)+')');
    wash.addColorStop(1,'rgba(12,19,58,'+(.67*night)+')');
    ctx.fillStyle=wash;ctx.fillRect(0,0,w,h);
    if(warm){
      const haze=ctx.createLinearGradient(0,0,0,h*.72);
      haze.addColorStop(0,'#651a5812');haze.addColorStop(.44,'#ffb0559d');haze.addColorStop(1,'#ed854817');
      ctx.globalAlpha=warm;ctx.fillStyle=haze;ctx.fillRect(0,0,w,h*.72);
      ctx.globalAlpha=1;
    }
  }
  if(!scene.covered){
    const turn=(player.angle-gridHeading)/(Math.PI*2);
    const x=mod(.245+sun[0]*.15-turn,1)*w;
    const y=horizon*(.29+warm*.39);
    if(night>.2)for(let i=1;i<=86;i++){
      const px=mod(i*1.3249-turn,1)*w,py=mod(i*2.5037,1)*horizon*.7;
      ctx.fillStyle=i%4?'#f0fcffb6':'#b8e3ff66';
      ctx.fillRect(px,py,i%3+1,i%3+1);
    }
    const disk=night>.5?'#b9efff':'#ffe6b4';
    const halo=ctx.createRadialGradient(x,y,7,x,y,100);
    halo.addColorStop(0,disk+'cc');halo.addColorStop(1,disk+'00');
    ctx.fillStyle=halo;ctx.fillRect(x-100,y-100,200,200);
    oval(ctx,disk,x,y,17,17);
    if(night>.5)oval(ctx,'#27346e',x+6,y-2,14,14);
  }
  if(night>.1||scene.covered){
    const kart=engine.projectRoadObject(player,player.routeSegment);
    const top=engine.projectRallyRoad(162,0);
    if(kart&&top&&!engine.coachView?.beams(ctx,kart,top,night))for(const sign of [-1,1]){
      const x=kart.x+sign*33;
      const cone=ctx.createLinearGradient(x,kart.y,top.x,top.y);
      cone.addColorStop(0,'#fffaae88');cone.addColorStop(1,'#e1fcff00');
      ctx.globalAlpha=.6+.4*night;
      polygon(ctx,cone,[x-15,kart.y],[top.x+sign*56-149,top.y],[top.x+sign*56+149,top.y],[x+15,kart.y]);
    }
  }
  if(weather&&!scene.covered&&precipitation[weather]){
    const [count,vx,vy,,,size,tint]=precipitation[weather];
    const rain=weather==='rain',length=Math.min(8,size*1.2);
    const n=Math.floor(count*.33);
    ctx.globalAlpha=rain?.42:.72;
    for(let i=0;i<n;i++){
      const z=.5+mod(i*7.31,1);
      const x=mod((i*13.3771+player.angle/Math.PI)*w+time*z*vx,w);
      const y=mod(h*mod(i*.3647,1)-time*z*vy,h);
      if(rain)line(ctx,tint,z,[x,y],[x+1.6,y+length*z]);
      else oval(ctx,tint,x,y,z*1.5,z*Math.max(1.6,length*.48));
    }
  }
  ctx.restore();
}
