import {
  addBox as box,addCylinder as cylinder,addSphere as globe,addTaperedBlock as bevel,
  addTriangle as tri,beam
} from '../kart/kartMeshPrimitives.js';
import { lathe,ring,star } from './roomSmith.js';

// Each piece sits on the existing brass base at +.258 m. A display fits
// a single 1.4 m tile from all four approaches, including the raised aisles.
function orrery(m,p){
  cylinder(m,0,.252,0,.391,.185,p.iron,8,.164);
  cylinder(m,0,.433,0,.108,.976,p.rim,8);
  for(const [h,r] of [[.481,.204],[.954,.143],[1.281,.17]]){
    cylinder(m,0,h,0,r,.067,p.brass,8);
  }
  ring(m,0,1.482,-.047,.58,.048,.077,p.rim,16);
  globe(m,0,1.482,0,.205,.205,.205,p.fire,9,6);
  for(const [x,y,z,r,c] of [
    [.456,1.209,.207,.092,p.blue],[-.387,1.635,.195,.133,p.steel],
    [.226,1.848,-.182,.07,p.rim],[-.176,1.211,-.379,.076,p.ivory]
  ]){
    beam(m,[0,1.482,0],[x,y,z],.019,p.brass);
    globe(m,x,y,z,r,r,r,c,7,4);
  }
  star(m,0,2.079,.077,.112,p.blue);
}

function radio(m,p){
  box(m,0,.258,0,1.01,.44,.753,p.wall);
  for(const s of [-1,1]){
    box(m,.452*s,.389,0,.101,.988,.87,p.brass);
    box(m,.502*s,.604,0,.081,.394,.69,p.steel);
    beam(m,[s*.157,1.406,-.17],[s*.46,1.95,-.14],.021,p.iron);
    globe(m,s*.46,1.95,-.14,.046,.046,.046,p.rim,6,3);
  }
  box(m,0,.634,0,.93,.761,.833,p.iron);
  box(m,0,1.061,.42,.687,.22,.043,p.dial);
  for(let i=0;i<9;i++){
    box(m,(i-4)*.068,1.081,.452,.021,.058+(i%4)*.023,.024,i===5?p.fire:p.mint);
  }
  for(const s of [-1,1]){
    lathe(m,s*.301,.853,.41,.109,.094,p.rim,10);
    lathe(m,s*.301,.853,.48,.076,.065,p.dial,10);
  }
  for(let i=0;i<4;i++)box(m,0,.741+i*.067,.439,.28,.028,.034,p.brass);
}

function stove(m,p){
  for(const s of [-1,1])for(const q of [-1,1]){
    beam(m,[s*.331,.268,q*.331],[s*.224,.63,q*.224],.051,p.iron);
  }
  cylinder(m,0,.547,0,.423,.757,p.iron,8,.386);
  for(const y of [.496,1.271])cylinder(m,0,y,0,.47,.091,p.brass,8);
  box(m,0,.652,.344,.589,.543,.124,p.brick);
  box(m,0,.709,.416,.477,.441,.047,p.fire);
  for(let i=-1;i<=1;i++)box(m,i*.127,.678,.443,.043,.481,.064,p.iron);
  box(m,0,.931,.458,.516,.04,.074,p.iron);
  cylinder(m,0,1.349,-.116,.267,.192,p.iron,8,.172);
  cylinder(m,0,1.537,-.116,.163,.554,p.iron,8);
  for(const h of [1.617,2.031])cylinder(m,0,h,-.116,.189,.067,p.rim,8);
  cylinder(m,0,2.093,-.116,.14,.006,p.dial,8);
}

function drafting(m,p){
  for(const s of [-1,1]){
    for(const d of [-1,1])beam(m,[s*.412,.261,d*.386],[s*.412,1.121,0],.05,p.brass);
    box(m,s*.403,.533,0,.088,.088,.596,p.iron);
  }
  box(m,0,1.09,0,1.179,.093,.891,p.brick);
  box(m,-.07,1.185,.047,.717,.021,.631,p.ivory);
  for(const [x,z,w] of [[-.096,-.151,.472],[-.141,-.044,.378],[-.221,.088,.253]]){
    box(m,x,1.206,z,w,.011,.029,p.steel);
  }
  for(const s of [-1,1]){
    beam(m,[s*.422,1.218,-.328],[s*.422,1.218,.321],.057,p.trim);
  }
  box(m,.391,1.186,-.297,.213,.143,.208,p.ink);
  for(let i=0;i<3;i++){
    beam(m,[.39,1.268,-.309],[.301+i*.1,1.587+i*.059,-.391+i*.068],.022,i===1?p.amber:p.ivory);
  }
  beam(m,[-.34,1.23,.3],[.121,1.23,-.187],.022,p.accent);
  beam(m,[.121,1.23,-.187],[.196,1.23,.247],.022,p.rim);
}

function rack(m,p){
  box(m,0,.26,0,1.077,.24,.658,p.brick);
  for(const s of [-1,1]){
    box(m,.477*s,.455,0,.103,1.216,.36,p.brass);
    box(m,.477*s,1.604,0,.13,.154,.391,p.iron);
  }
  for(const z of [-.103,.103])box(m,0,1.319,z,1.119,.133,.107,p.iron);
  for(let i=-1;i<=1;i++){
    const x=i*.289,y=1.817+.159*i;
    cylinder(m,x,.487,0,.047,y-.487,p.trim,6);
    cylinder(m,x,y-.123,0,.068,.174,p.rim,6);
    if(!i){
      box(m,x,y,-.007,.219,.209,.523,p.iron);
      box(m,x,y-.019,.239,.158,.253,.057,p.rim);
    }else if(i>0){
      ring(m,x,y+.095,-.054,.151,.041,.108,p.steel,10);
    }else{
      bevel(m,x,y,0,.237,.282,.122,.591,p.steel);
      box(m,x,y,0,.244,.041,.127,p.rim);
    }
  }
}

function aquarium(m,p){
  bevel(m,0,.252,0,.941,.63,.866,.816,p.wall);
  for(const h of [.851,1.713])box(m,0,h,0,1.116,.104,.911,p.brass);
  box(m,0,.947,-.413,1.054,.779,.066,p.dial);
  box(m,0,.946,0,.94,.045,.882,p.enamel);
  box(m,0,1.679,0,1.035,.037,.882,p.blue);
  for(const s of [-1,1]){
    for(const z of [-.4,.4])box(m,s*.489,.944,z,.062,.784,.074,p.rim);
    const y=1.309+.144*s,x=.134*s,z=.125*s,c=s<0?p.fire:p.mint;
    globe(m,x,y,z,.192,.088,.085,c,8,4);
    tri(m,[x-.134*s,y,z],[x-.295*s,y+.103,z],[x-.295*s,y-.103,z],p.trim);
    lathe(m,x+.109*s,y+.023,z+.053,.021,.027,p.dial,6);
    for(let i=0;i<3;i++){
      const u=s*(.267+i*.063);
      beam(m,[u,.991,-.214],[u-.052,1.125+.11*i,-.309],.028,p.mint);
    }
  }
}

function chimes(m,p){
  cylinder(m,0,.254,0,.417,.218,p.wall,8,.296);
  cylinder(m,0,.467,-.142,.092,1.446,p.brass,8);
  cylinder(m,0,1.897,-.142,.128,.071,p.rim,8,.063);
  box(m,0,1.807,0,1.107,.11,.364,p.iron);
  for(let i=-2;i<=2;i++){
    const x=i*.224,y=.722+.143*Math.abs(i);
    cylinder(m,x,1.567+.033*i,.093,.017,.302-.033*i,p.ivory,5);
    cylinder(m,x,y,.093,.073,1.596+.032*i-y,i%2?p.steel:p.brass,8);
    cylinder(m,x,y-.038,.093,.093,.094,p.rim,8);
    globe(m,x,y-.097,.097,.046,.048,.047,i%2?p.blue:p.fire,6,3);
  }
  star(m,0,1.869,.203,.093,p.fire);
}

function pump(m,p){
  for(const s of [-1,1]){
    cylinder(m,s*.274,.243,0,.22,.975,p.steel,10);
    for(const y of [.312,.916,1.194])cylinder(m,s*.274,y,0,.239,.066,p.rim,10);
    cylinder(m,s*.274,1.25,0,.206,.161,p.iron,8,.096);
    beam(m,[s*.274,1.381,0],[0,1.682,0],.066,p.brass);
  }
  lathe(m,0,1.703,-.135,.311,.326,p.brass,12);
  lathe(m,0,1.703,.189,.276,.037,p.ivory,12);
  for(let j=0;j<=4;j++){
    const a=2.76*(j-2)/4,x=.213*Math.sin(a),y=.213*Math.cos(a);
    beam(m,[x*.732,1.703+y*.732,.238],[x,1.703+y,.238],.017,p.ink);
  }
  beam(m,[0,1.703,.257],[-.117,1.832,.257],.015,p.rose);
  ring(m,.277,.797,.243,.208,.037,.069,p.accent,10);
  for(let i=0;i<3;i++){
    beam(m,[.277,.797,.274],[.277+.185*Math.sin(i*2.094),.797+.185*Math.cos(i*2.094),.274],.025,p.rim);
  }
  lathe(m,.277,.797,.169,.049,.153,p.iron,8);
}

function basket(m,p){
  cylinder(m,0,.256,0,.343,.691,p.brick,10,.526);
  for(let i=0;i<4;i++)cylinder(m,0,.282+i*.203,0,.378+i*.054,.063,p.trim,10,.39+i*.054);
  for(let i=0;i<8;i++){
    const a=(i+.5)*Math.PI/4,x=Math.sin(a),z=Math.cos(a);
    beam(m,[x*.353,.291,z*.353],[x*.511,.942,z*.511],.019,p.brass);
    globe(m,x*.332,.987+(i%3)*.035,z*.332,.146,.146,.146,i%2?p.amber:p.accent,6,4);
  }
  ring(m,0,1.097,-.029,.491,.049,.073,p.brass,14);
  for(const s of [-1,1])globe(m,.145*s,1.135,.073*s,.184,.174,.177,p.mint,7,4);
  globe(m,0,1.291,-.018,.124,.129,.124,p.fire,6,3);
}

export const cabinetPieces={orrery,radio,stove,drafting,rack,aquarium,chimes,pump,basket};
