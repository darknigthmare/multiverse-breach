const ink='#091c2a',ice='#89e5ff',mint='#83f5c1',paper='#fff2d6',sun='#ffbf67',plum='#f49fb3';
const number=x=>Math.round(x*100)/100;
const attr=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  .replaceAll('"','&quot;').replaceAll("'",'&apos;');
const tag=(name,a,b='')=>'<'+name+Object.entries(a).map(([k,v])=>' '+k+'="'+attr(v)+'"').join('')+'>'+b+'</'+name+'>';
const group=(id,content,options={})=>tag('g',{id,...options},content);
const rect=(x,y,w,h,fill,rx=0)=>tag('rect',{x:number(x),y:number(y),width:number(w),height:number(h),fill,rx});
const trail=(d,stroke,w=2,dash='none')=>tag('path',{d,fill:'none',stroke,'stroke-width':w,
  'stroke-dasharray':dash,'stroke-linecap':'round','stroke-linejoin':'round'});
const piece=(d,fill)=>tag('path',{d,fill});
const polygon=(list,fill)=>piece('M'+list.map(([x,y])=>number(x)+' '+number(y)).join('L')+'Z',fill);
const spot=(x,y,r,fill)=>tag('circle',{cx:number(x),cy:number(y),r,fill});
function label(x,y,size,title,fill,anchor='middle'){
  return tag('text',{x:number(x),y:number(y),fill,'font-size':size,'text-anchor':anchor,
    'font-family':'system-ui, sans-serif','font-weight':'750'},attr(title));
}
function pin(x,y,name,fill,r=21){
  return spot(x,y,r+4,ink)+spot(x,y,r,fill)+label(x,y+r*.412,Math.round(r*1.17),name,ink);
}
function xml(w,h,text,layers){
  return tag('svg',{xmlns:'http://www.w3.org/2000/svg',viewBox:'0 0 '+w+' '+h,width:w,height:h,
    role:'img','aria-label':text},tag('title',{},attr(text))+layers);
}

// The upper-left lead follows the same diagonal used by paintCourtGlass.
// Preserve bit 8 at the left. The glass, highlights and lead are independent.
export function glassPlate(row,mode='all'){
  const [base,shade,metal,glow,gold]=row.palette;
  let panes='',rim='',lead='';
  for(let y=0;y<9;y++)for(let x=0;x<9;x++){
    if(!(row.glass[y]&(1<<(8-x))))continue;
    const a=50*x,b=50*y,lit=x+y<7;
    const facet=(points,color)=>polygon(points.map(([u,v])=>[a+u,b+v]),color);
    lead+=rect(a,b,50,50,base,6);
    panes+=rect(a+3,b+3,44,44,lit?gold:metal,4);
    panes+=facet([[3,4],[32,4],[22,22],[3,40]],lit?paper:glow);
    rim+=facet([[3,46],[36,25],[46,4],[46,46]],shade);
    rim+=facet([[34,32],[44,12],[44,44],[13,44]],base);
    rim+=trail('M'+(a+8)+' '+(b+29)+'v-21h27','#ffffff',3);
  }
  const layers=(mode==='lead'||mode==='all'?group('plomb',lead):'')+
    (mode==='panes'||mode==='all'?group('verre',panes):'')+
    (mode==='light'||mode==='all'?group('eclats',rim,{opacity:'.46'}):'');
  return xml(450,450,row.motif+' · '+row.name,layers);
}
function paperGrid(){
  let marks='';
  for(let i=40;i<960;i+=40)marks+='M'+i+' 0V640';
  for(let y=40;y<640;y+=40)marks+='M0 '+y+'H960';
  return group('fond',rect(0,0,960,640,'#091a28')+trail(marks,'#122c3e',1));
}
function axes(cols,rows,scale){
  const origin=[(960-cols*scale)/2,(640-rows*scale)/2];
  return i=>[origin[0]+(i%cols+.5)*scale,origin[1]+(Math.floor(i/cols)+.5)*scale];
}

function hall(row,first,turn,choose){
  const floor=first?row.lower:row.upper,p=axes(17,11,54);
  const closed=new Set(first?floor.pivots.filter(([,phase])=>(turn+phase)%6>=3).map(([at])=>at):[]);
  let paving='',props='',signs='';
  for(const [i,tile] of [...floor.grid].entries()){
    const [x,y]=p(i);
    const outer=i<17||i>=170||i%17===0||i%17===16;
    const water=tile==='~'||closed.has(i);
    const clear=tile==='.'||tile==='='&&!water;
    const face=water?'#174959':outer?'#1e3549':clear?((i%2)?'#49697a':'#445f73'):'#122636';
    paving+=rect(x-25,y-25,50,50,face,4);
    if(water)props+=trail('M'+(x-18)+' '+(y+6)+'l9 -5 9 5 9 -5 9 5',ice,2);
    if(tile==='='){
      if(water)props+=trail('M'+(x-15)+' '+(y-12)+'h30',plum,5,'5 7');
      else for(let j=-2;j<=2;j++)props+=rect(x-22,y+j*10-3,44,7,sun,1);
    }
    if(!outer&&!clear&&!water){
      const color=tile==='@'?sun:tile==='^'?mint:tile==='*'?plum:'#2b455a';
      const w=tile==='|'?8:20;
      props+=rect(x-w,y-16,w*2,36,color,3)+rect(x-w,y-19,w*2,6,'#bbc7c8',2);
      if(tile==='^'||tile==='*')props+=spot(x,y,11,ink)+spot(x,y,6,color);
    }
  }
  if(first){
    for(const [k,at] of [154,161,168].entries())signs+=trail('M'+(p(at)[0]-16)+' '+(p(at)[1]+18)+'h32',k===1?paper:ice,8);
    signs+=pin(...p(floor.stage),'X',mint);
  }else signs+=pin(...p(161),'H',mint);
  floor.sites.forEach((v,i)=>{signs+=pin(...p(v),'ABC'[i],choose===i?paper:ice);});
  return group('sol',paving)+group('mobilier',props)+group('reperes',signs);
}

function shuttle(row,index){
  const s=row.lanes,p=axes(23,23,27);
  let ground='',stops='',rails='',bridges='';
  const palette={'#':'#233c51','.':'#486678','~':'#165769','=':'#b5c8ca','1':sun,'2':mint,'g':'#2e6656'};
  for(const [i,tile] of [...s.grid].entries()){
    if(tile===' ')continue;
    const [x,y]=p(i);
    ground+=rect(x-13,y-13,26,26,palette[tile]||'#203649',1);
    if(tile==='g')ground+=spot(x,y,8,'#56957e');
    if(tile==='1'||tile==='2')bridges+=label(x,y+6,17,tile,ink);
  }
  const path='M'+s.path.map(i=>p(i).join(' ')).join('L');
  rails+=trail(path,ink,9)+trail(path,ice,4);
  for(const [i,[at]] of s.stops.entries()){
    stops+=pin(...p(at),i===0?'D':i,i===index?paper:i?ice:sun,18);
  }
  return group('rives',ground)+group('service',rails)+group('ouvrages',bridges)+group('stations',stops);
}

function street(row,choose){
  const w=row.walk,p=axes(45,33,19);
  const grid=w.grid.replace(/_(\d+);/g,(_run,n)=>'.'.repeat(Number(n)));
  const stone=['#274256','#305264','#376279','#48768a','#598698','#6ba5ae','#a4caca'];
  let steps='',gates='',posts='';
  for(const [i,tile] of [...grid].entries()){
    if(tile==='.')continue;
    const [x,y]=p(i);
    if(tile==='*'){
      gates+=rect(x-9,y-9,18,18,sun,2);
      gates+=trail('M'+(x-5)+' '+(y-3)+'h10m-10 6h10',ink,2);
    }else{
      const k=parseInt(tile,36)-1;
      steps+=rect(x-9,y-9,18,18,k>=28?'#1a2c39':stone[k%7],1);
    }
  }
  for(const at of w.switches){
    const [x,y]=p(at);
    gates+=polygon([[x,y-12],[x+12,y],[x,y+12],[x-12,y]],paper);
  }
  for(const [i,post] of w.posts.entries()){
    if(i===choose)posts+=spot(...p(post.centre),28,paper);
    posts+=pin(...p(post.centre),i+1,post.phase?ice:sun,20);
    posts+=spot(...p(post.at),9,ink)+spot(...p(post.at),6,paper);
  }
  posts+=pin(...p(w.start),'D',mint,17);
  return group('degres',steps)+group('bascules',gates)+group('vigies',posts);
}

const stride={U:-45,R:1,D:45,L:-1};

// Seek from the beginning of a proof already replayed by registerData.
// Lever changes, opening a desk and confirming a repair each cost a turn.
// The k-th dial reading is taken from the game, including gear coupling.
export function lightFrame(row,step){
  const {posts,switches,walk}=row.lanterns;
  const n=Math.max(0,Math.min(walk.length,Math.trunc(step)||0));
  let at=row.walk.start,index=0,phase=0,inside=false,click=0,finish=false;
  const past=[at];
  for(let i=0;i<n;i++){
    const key=walk[i];
    if(stride[key]){at+=stride[key];past.push(at);}
    else if(key!=='E')click++;
    else if(inside){index++;inside=false;click=0;}
    else if(switches.includes(at))phase=1-phase;
    else if(index===posts.length)finish=true;
    else inside=true;
  }
  const route=[at];
  for(let i=n;stride[walk[i]];i++)route.push(route.at(-1)+stride[walk[i]]);
  return {at,index,phase,inside,finish,past,route,n,next:walk[n]||'',
    dials:posts[index]?.needles[click]??0,goal:posts[index]?.needles.at(-1)??0};
}

function lampDiagram(row,choose,step){
  const w=row.lanterns,p=axes(45,33,19),s=lightFrame(row,step),tone=s.phase?ice:sun;
  const grid=w.grid.replace(/_(\d+);/g,(_run,n)=>'.'.repeat(Number(n)));
  const scale=['#1b3851','#2c4b60','#35596e','#427384','#568b97','#76a2a3','#96b9ac'];
  let steps='',gates='',switches='',posts='',tracks='';
  for(let i=0;i<grid.length;i++){
    const tile=grid[i];
    if(tile==='.'||tile==='*')continue;
    const [x,y]=p(i),a=parseInt(tile,36)-1;
    const color=a>=28?'#102638':a>=21?'#956d4a':scale[a%7];
    steps+=rect(x-9,y-9,18,18,color,1);
  }
  for(const [at,j] of w.gates){
    const fixed=j<s.index,phase=w.posts[j].phase,blocked=!fixed&&phase!==s.phase;
    const [x,y]=p(at),color=fixed?mint:phase?ice:sun;
    gates+=rect(x-9,y-9,18,18,blocked?ink:color,2);
    gates+=blocked?trail('M'+(x-6)+' '+(y-6)+'l12 12m0 -12l-12 12',color,4):
      trail('M'+(x-5)+' '+(y-3)+'h10m-10 6h10',ink,2);
  }
  const trace=list=>'M'+list.map(a=>p(a).join(' ')).join('L');
  if(s.past.length>1)tracks+=trail(trace(s.past),mint,3,'4 7');
  if(s.route.length>1){
    const path=trace(s.route);
    tracks+=trail(path,ink,10)+trail(path,tone,5);
  }
  const target=s.route.at(-1),selected=w.calls[choose]?.[1];
  for(const [i,at] of w.switches.entries()){
    const [x,y]=p(at);
    if(selected==='ABC'[i]||at===target)switches+=spot(x,y,23,sun);
    switches+=rect(x-19,y-19,38,38,ink,5)+rect(x-15,y-15,30,30,paper,3)+label(x,y+8,22,'ABC'[i],ink);
  }
  for(const [i,post] of w.posts.entries()){
    const [x,y]=p(post.centre);
    if(selected===String(i+1)||target===post.at)posts+=spot(x,y,27,paper);
    const color=i<s.index?mint:post.phase?ice:sun;
    if(post.phase){
      const gem=(r,tint)=>polygon([[x,y-r],[x+r,y],[x,y+r],[x-r,y]],tint);
      posts+=gem(26,ink)+gem(21,color)+label(x,y+8,21,i+1,ink);
    }else posts+=pin(x,y,i+1,color,18);
    posts+=spot(...p(post.at),9,ink)+spot(...p(post.at),6,paper);
  }
  posts+=pin(...p(row.walk.start),'D',s.finish?mint:paper,16);
  const [x,y]=p(s.at);
  const sign=at=>w.switches.includes(at)||at===row.walk.start;
  const player=sign(s.at)?
    tag('circle',{cx:x,cy:y,r:25,fill:'none',stroke:ink,'stroke-width':9})+
    tag('circle',{cx:x,cy:y,r:25,fill:'none',stroke:tone,'stroke-width':5}):
    spot(x,y,13,ink)+spot(x,y,10,tone)+spot(x,y,5,ink);
  return group('degres',steps)+group('passages',gates)+group('trace',tracks)+
    group('leviers',switches)+group('vigies',posts)+group('lanterne',player);
}

function track(row,selected){
  const c=row.course,route='M'+c.points.map(p=>p.join(' ')).join('L')+'Z';
  let surface=trail(route,'#233e54',c.width+12)+trail(route,'#90adbb',c.width+5)+trail(route,'#375566',c.width)+trail(route,ice,2,'10 14');
  for(const [i,passage] of [c.bridge,c.tunnel].entries()){
    const [x,z,length,,name,tx,tz]=passage,at=k=>[number(x+tx*k),number(z+tz*k)].join(' ');
    const path='M'+at(-length*.5)+'L'+at(length*.5);
    surface+=tag('g',{id:i?'tunnel':'pont'},tag('title',{},attr(name[0]))+
      trail(path,i?'#60537d':'#788165',35)+trail(path,i?'#e1bdff':'#fff0bc',3,'4 7'));
  }
  const [x,y]=c.points[0];
  let signs=trail('M'+x+' '+y+'v91',paper,3)+rect(x-9,y-4,18,8,paper,1)+pin(x,y+91,'D',paper,16);
  const normal=[sun,mint,ice];
  for(const [j,g] of c.sectors.entries()){
    if(j===selected)signs+=spot(g.x,g.y,32,paper);
    signs+=pin(g.x,g.y,j+1,normal[g.line+1],22);
  }
  return group('circuit',surface+group('portiques',signs),{transform:'translate(0 50)'});
}

export function registerPlan(row,mode,focus=-1,turn=0){
  const draw=mode==='lanterns'?lampDiagram(row,focus,turn):mode==='lane'?shuttle(row,focus):
    mode==='walk'?street(row,focus):mode==='kart'?track(row,focus):hall(row,mode==='hall',turn,focus);
  return xml(960,640,row.name+' · '+mode,paperGrid()+draw);
}
