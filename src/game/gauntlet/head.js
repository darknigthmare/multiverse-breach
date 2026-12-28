// The same operator can carry a primary action and all three temporary
// pickups. The geometry is selected by the current delivery in the FPS.
function mountHead(part,hand,style,drive) {
  hand.box(0,3.54,-6.32,6.32,2.14,6.95,'coal',.53,'rim');
  hand.box(0,4.52,-6.32,5.94,.37,6.35,'brass',.13);
  const head=part('action','tool',[0,4.12,-6.32],hand);
  head.band(-10.14,-3.35,0,5.78,2.83,1.94,'deep',.92,-.31);
  head.band(-4.23,-3.25,0,5.5,2.85,1.92,'mid',.89,-.12);
  head.band(-3.29,-3.02,0,5.38,2.28,1.58,'brass',.92,0,10);
  head.band(-3.02,-2.87,0,5.38,1.91,1.28,'glass',.94,0,10);
  for(let i=-2;i<=2;i++) {
    const x=i*.57, h=.59+(2-Math.abs(i))*.26;
    head.box(x,5.37,-2.78,.41,h,.21,'meter'+(i+2),.04);
  }
  for(const s of [-1,1]) {
    head.rod([s*1.67,5.21,-3.2],[s*1.67,5.21,-2.72],.16,'bright',6);
    head.rod([s*.98,4.52,-3.24],[s*.98,4.52,-2.79],.105,'brass',6);
  }
  for (const x of [-2.27,2.27]) {
    head.rod([x,6.52,-4.71],[x,6.52,-10.51],.51,'brass',8);
    head.rod([x,6.52,-4.21],[x,6.52,-4.71],.38,'wire',8);
  }
  // Selector teeth echo the pattern tool without changing the action.
  for(let i=0;i<8;i++){
    head.box((i%4-1.5)*.81,7.53,-6.74-Math.floor(i/4)*1.1,.68,.54,.79,
      i===drive?'core':'mid',.114,'rim');
  }
  const rotor=part('rotor','tool',[0,5.84,-11.72],head);
  rotor.band(-12.61,-9.38,0,5.84,2.54,2.27,'coal',1.04);
  const stone=style==='plasma'||style==='projectile'||style==='focus';
  const n=stone?6:8;
  for(let i=0;i<n;i++) {
    const t=i*Math.PI*2/n, x=2.58*Math.cos(t), y=5.84+2.35*Math.sin(t);
    rotor.rod([x,y,-12.24],[x,y,-9.84],stone?.59:.455,i%2?'wire':'brass',6);
  }
  return head;
}

function middle(head,style) {
  const {rod,box,band,bead}=head;
  switch(style){
    case 'ballistic':
      band(-19.1,-12,0,5.84,1.86,1.71,'mid',1.25,0,8);
      for(const z of [-18.9,-16.25,-13.6]) band(z,z+.56,0,5.84,2.16,2.09,'brass',1,0,8);
      box(0,7.73,-15.86,.52,.45,6.84,'fire');
      break;
    case 'scatter':
      box(0,5.72,-13.33,7.1,3.84,3.63,'mid',.62,'brass');
      for(const k of [-1,0,1]){
        const end=[k*3.13,5.84,-18.54];
        rod([k*2,5.84,-13.32],end,1.07,'deep',8,1.34);
        rod(end,[k*3.24,5.84,-19.35],1.45,'wire',8,1.48);
      }
      break;
    case 'contact':
      box(0,5.84,-13.87,8.07,3.55,3.27,'deep',.65,'brass');
      for(let i=-1;i<2;i++){
        box(2.64*i,5.84,-16.35+Math.abs(i)*.45,2.5,4.73,3.51,'rim',.53,'bright');
        box(2.64*i,8.17,-16.35+Math.abs(i)*.45,1.18,.4,1.84,'wire');
      }
      break;
    case 'projectile':
    case 'plasma':
      band(-14.35,-12,0,5.84,2.78,2.8,'brass',.84);
      bead(0,5.84,-16.39,2.7,'fire',1.26);
      if(style==='plasma') for(const z of [-15.78,-17.35]) {
        band(z-.29,z+.29,0,5.84,2.98,2.98,'rim');
      }
      break;
    case 'beam':
      band(-21.18,-12,0,5.84,.93,.93,'glass',2.08);
      for(let i=0;i<4;i++){
        const z=-20.42+2.06*i;
        band(z,z+.59,0,5.84,1.67+i*.13,1.67+i*.13,i%2?'brass':'fire');
      }
      band(-22.13,-20.71,0,5.84,.38,.38,'core',2.8);
      break;
    case 'cone':
      band(-17.51,-12,0,5.84,3.15,2.67,'glass',.69);
      band(-17.82,-17.05,0,5.84,3.69,3.17,'wire');
      for(let i=-2;i<=2;i++)rod([i*.76,7.03,-12],[i*1.52,8.28,-17.49],.417,'brass',6,.27);
      break;
    case 'control':
      rod([0,5.84,-12],[0,5.84,-19.62],1.52,'mid',6,.66);
      bead(0,5.84,-19.82,1.51,'wire');
      for(const y of [3.51,8.17]) rod([0,5.84,-12.31],[0,y,-17.23],.66,'rim',6,.21);
      break;
    case 'focus':
      band(-15.53,-12,0,5.84,2.16,2.16,'mid');
      band(-17.82,-14.9,0,5.84,3.47,3.47,'brass',.65);
      bead(0,5.84,-17.42,3.12,'glass',.78);
      bead(0,5.84,-18.71,2.32,'wire',.66);
      break;
    case 'movement':
      for(const x of [-1.46,1.46]){
        band(-18.53,-12,x,5.84,1.14,1.53,'mid',1.3);
        band(-19.72,-17.41,x,5.84,.43,.45,'fire',3.3);
      }
      box(0,7.18,-14.1,.55,1.52,5.77,'brass');
      break;
    case 'support':
      band(-16.42,-12,0,5.84,1.47,1.67,'brass');
      for(let i=0;i<6;i++) {
        const a=i*Math.PI/3;
        bead(2.56*Math.cos(a),5.84+2.56*Math.sin(a),-16.04,1.21,i%2?'bright':'wire',1.26);
      }
      bead(0,5.84,-16.98,1.89,'fire');
      break;
    case 'launcher':
      band(-19.88,-12,0,5.84,3.42,3.15,'mid',.77);
      for(const z of [-19.94,-16.61,-14.3])band(z,z+.77,0,5.84,3.54,3.26,'brass',.98);
      box(0,9.25,-17.63,2.08,1.1,3.64,'coal',.22,'rim');
      box(0,9.74,-17.63,.65,.41,3.28,'wire');
      break;
  }
}

function vane(part,head,s,style) {
  const {rod,box,bead} = part(s<0?'left-fork':'right-fork','tool',[s*2.35,5.84,-12.16],head);
  const reach=style==='beam'?-22.35:style==='contact'?-16.11:
    style==='movement'?-20.88:style==='launcher'?-18.43:-19.28;
  const spread=style==='scatter'||style==='cone'||style==='contact'?4.71:3.34;
  rod([s*2.17,5.84,-11.68],[s*spread,5.84,reach+1.75],.71,'mid',6,.54);
  rod([s*2.22,6.45,-11.68],[s*spread,6.42,reach+1.75],.21,'brass',5);
  if(style==='control'||style==='projectile'||style==='focus'){
    rod([s*spread,5.84,reach+1.75],[s*2.04,5.84,reach-.98],.62,'brass',6,.19);
    bead(s*2.2,5.84,reach-.86,.68,'fire');
  } else if (style==='movement'||style==='contact'||style==='launcher') {
    rod([s*spread,5.84,reach+1.75],[s*(spread+1.12),8.92,-11.17],.95,'rim',4,.23);
    rod([s*spread,6.32,reach+1.75],[s*(spread+1.12),9.16,-11.17],.37,'wire',4,.1);
  } else {
    box(s*spread,5.84,reach+1.19,1.34,2.38,3.54,'rim',.34,'bright');
    box(s*spread,7.02,reach+1.19,.67,.26,2.21,'fire');
  }
}

export function headAssembly(part,hand,style,drive) {
  const head=mountHead(part,hand,style,drive);
  middle(head,style);
  for(const s of [-1,1]) vane(part,head,s,style);
  const z=style==='beam'?-22.23:style==='contact'||style==='support'?-18.38:-19.76;
  const flux=part('pulse','pulse',[0,5.84,z],head);
  const rays=style==='scatter'||style==='cone'?5:style==='support'?6:4;
  const angle=style==='scatter'||style==='cone';
  for(let i=0;i<rays;i++){
    const a=2*Math.PI*i/rays+.37;
    const dest=angle?[2.36*(i-2),5.84,-5.51]:[3.65*Math.cos(a),3.29*Math.sin(a)+5.84,-3.23];
    flux.rod([0,5.84,z],[dest[0],dest[1],z+dest[2]],.83,'fire',5,.08);
  }
  flux.rod([0,5.84,z+1],[0,5.84,z-(style==='beam'?10:5.86)],1.26,'core',7,.07);
}
