import { axleSettings } from './kartWorkshop.js';

const both = [-1,1];

// The cockpit stays at the common race anchor. All rack components sit
// outside the driver's head opening. No extra collision or handling values.
export function buildWorkshopKart(fit,draw) {
  const {box,slab,hull,ring,cylinder,strut,landmark,primary,shade,light,dark,metal,accent,detail}=draw;
  const {wheelX,wheelZ,radius}=axleSettings(fit.stance);
  const x=wheelX-.24;
  landmark('axles-'+fit.stance,()=>{
    box([0,.33,0],[1,.17,2.38],dark);
    for(const s of both){
      cylinder([0,radius,wheelZ*s],.065,2*wheelX,metal,'x',6);
      strut([s*.31,.44,-.64],[s*wheelX,radius,-wheelZ],.08,metal);
      strut([s*.31,.44,.62],[s*wheelX,radius,wheelZ],.08,metal);
    }
    box([0,.48,-.41],[.84,.19,1.52],primary);
    box([0,.51,.73],[.98,.26,.88],shade);
  });
  landmark('shell-'+fit.body,()=>{
    switch(fit.body){
      case 0: // Orbital foil
        for(const s of both){
          slab([[s*.25,-1.23],[s*x,-.23],[s*1.03,1.22],[s*.27,.84]],.48,.61,primary);
          hull([s*.46,.64,.19],[.24,.27,1.56],accent,.21);
        }
        ring([0,.62,.06],.58,.05,metal,'y',12);
        break;
      case 1: // Twin pontoons and mooring rails
        for(const s of both){
          hull([s*x,.52,.02],[.41,.4,2.37],primary,.18);
          hull([s*x,.72,.05],[.3,.09,2.19],light,.12);
          strut([s*x,.81,.8],[s*x,.7,-.71],.05,metal);
        }
        box([0,.55,.73],[x*2,.23,.39],accent);
        break;
      case 2: // Split speedster's sill
        hull([0,.59,-.76],[.91,.37,1.13],primary,.39);
        for(const s of both){
          hull([s*.41,.6,.35],[.27,.28,1.64],primary,.6);
          slab([[s*.4,-.54],[s*.83,.35],[s*.68,.69],[s*.4,.47]],.4,.51,accent);
          strut([s*.38,.7,.54],[s*.45,.74,-.69],.04,detail);
        }
        break;
      case 3: // Interlocking forge plates
        box([0,.51,.06],[1.23,.25,2.22],shade);
        for(const s of both){
          for(let i=0;i<4;i++)box([s*.55,.68,-.77+i*.49],[.36,.29,.45],i===1?accent:primary,[.15,0,-s*.2]);
          cylinder([s*.53,.42,0],.15,2.52,metal,'z',6);
        }
        break;
      case 4: // Leaves curling around a woven cradle
        for(const s of both){
          for(const d of both){
            slab([[s*.21,d*.18],[s*(x+.13),d*.08],[s*.64,d*.88],[s*.3,d*1.15]],.45,.64,primary);
            strut([s*.35,.7,d*.1],[s*.54,.64,d*.98],.055,accent);
          }
          box([s*.44,.65,.1],[.12,.24,1.67],light,[0,s*.14,s*.16]);
        }
        break;
      case 5: // Turntable with exposed drum and backlit grooves
        cylinder([0,.48,0],.82,.26,primary,'y',12);
        ring([0,.63,0],.75,.038,accent,'y');
        for(const s of both){
          cylinder([s*.51,.6,-.81],.22,.16,light,'y',10);
          cylinder([s*.51,.7,-.81],.1,.07,dark,'y',8);
          box([s*.56,.56,.87],[.31,.33,.72],primary);
        }
        break;
      case 6: // Shrine steps and brass rails
        for(const s of both){
          for(let i=0;i<3;i++)box([s*.48,.44+i*.12,.07],[.44-i*.06,.12,2.19-i*.26],i===1?accent:primary);
          strut([s*.44,.8,.71],[s*.44,.8,-.72],.045,light);
          for(const d of both)cylinder([s*.44,.75,d*.72],.1,.27,metal,'y',5,.065);
        }
        break;
      case 7: // Faceted desert runner
        for(const s of both){
          hull([s*.54,.56,-.53],[.49,.41,1.49],primary,.2);
          box([s*.45,.6,.52],[.26,.39,1.08],primary,[.2,-s*.14,-s*.41]);
          strut([s*.48,.82,.16],[s*.6,.72,-1.01],.055,accent);
        }
        break;
    }
  });
  landmark('nose-'+fit.nose,()=>{
    box([0,.47,-1.17],[.89,.23,.25],dark);
    switch(fit.nose){
      case 0:
        hull([0,.62,-1.27],[1.34,.42,.55],primary,.47);
        for(const s of both)box([s*.45,.72,-1.35],[.54,.18,.12],metal,[0,-s*.45,0]);
        break;
      case 1:
        for(const s of both){
          hull([s*.32,.56,-1.2],[.52,.34,.92],primary,.14);
          box([s*.32,.68,-1.25],[.075,.07,.63],accent,[-.14,0,0]);
        }
        break;
      case 2:
        box([0,.53,-1.3],[1.24,.22,.21],primary);
        for(const s of both){
          cylinder([s*.35,.77,-1.36],.17,.23,metal,'z',8);
          cylinder([s*.35,.77,-1.49],.13,.05,detail,'z',8);
        }
        break;
      case 3:
        hull([0,.52,-1.15],[1.18,.21,.65],primary,.42);
        cylinder([0,.7,-1.26],.24,.51,dark,'z',10);
        cylinder([0,.7,-1.51],.17,.07,detail,'z',10);
        break;
      case 4:
        box([0,.61,-1.28],[1.13,.44,.41],primary);
        for(let i=-3;i<=3;i++)box([i*.14,.61,-1.51],[.08,.35-Math.abs(i)*.07,.06],accent);
        break;
      case 5:
        cylinder([0,.54,-1.18],.41,.23,primary,'y',6,.35);
        cylinder([0,.8,-1.18],.29,.34,detail,'y',5,.035);
        break;
      case 6:
        box([0,.62,-1.26],[1.34,.35,.32],shade);
        for(const s of both){
          box([s*.54,.63,-1.43],[.19,.47,.21],primary);
          box([s*.52,.7,-1.56],[.19,.1,.07],accent);
        }
        break;
      case 7:
        for(const s of both){
          box([s*.36,.6,-1.26],[.87,.28,.27],primary,[0,-s*.52,-s*.21]);
          strut([0,.64,-1.59],[s*.66,.53,-1.21],.08,detail);
        }
        break;
      case 8:
        for(const s of both){
          hull([s*.26,.59,-1.15],[.49,.38,.77],primary,.83);
          box([s*.26,.56,-1.54],[.32,.16,.09],dark);
          box([s*.26,.62,-1.59],[.28,.035,.02],detail);
        }
        break;
      case 9:
        hull([0,.58,-1.14],[.97,.25,.49],primary,.71);
        for(const s of both)strut([s*.62,.51,-1.49],[s*.32,.48,-1.13],.13,metal);
        cylinder([0,.52,-1.48],.1,1.38,accent,'x',8);
        break;
    }
  });
  landmark('side-'+fit.side,()=>{
    for(const s of both){
      const offset=wheelX+.07;
      strut([s*.34,.44,.01],[s*offset,.59,.01],.14,shade);
      switch(fit.side){
        case 0:
          for(let i=-1;i<=1;i++)box([s*offset,.65,i*.29],[.29,.54,.24],i?primary:accent,[.23,0,-s*.28]);
          break;
        case 1:
          slab([[s*x,-.61],[s*(offset+.52),.27],[s*(offset+.3),.58],[s*x,.38]],.56,.68,primary);
          box([s*(offset+.36),.79,.31],[.1,.4,.32],accent,[.22,0,-s*.23]);
          break;
        case 2:
          box([s*offset,.58,0],[.5,.51,.78],primary);
          box([s*offset,.86,0],[.56,.11,.84],metal);
          box([s*(offset+.26),.69,0],[.05,.14,.23],accent);
          break;
        case 3:
          cylinder([s*offset,.66,0],.43,.22,primary,'x',12);
          cylinder([s*(offset+.12),.66,0],.32,.06,dark,'x',12);
          ring([s*(offset+.18),.66,0],.21,.04,accent,'x',10);
          break;
        case 4:
          cylinder([s*offset,.7,0],.29,.96,primary,'z',8,.2);
          cylinder([s*offset,.7,.5],.15,.09,detail,'z',8);
          cylinder([s*offset,.7,-.5],.19,.08,dark,'z',8);
          break;
        case 5:
          ring([s*offset,.78,0],.47,.085,primary,'x',9);
          strut([s*offset,.38,0],[s*offset,1.19,0],.06,accent);
          break;
        case 6:
          for(const d of both)box([s*offset,.59+d*.14,0],[.43,.11,1.08],d>0?primary:accent,[.07,0,s*.18]);
          break;
        case 7:
          hull([s*offset,.36,.04],[.52,.21,1.13],primary,.35);
          for(const d of both)strut([s*x,.74,0],[s*offset,.44,d*.39],.08,metal);
          break;
        case 8:
          strut([s*x,.54,0],[s*(offset+.34),1.01,.11],.13,metal);
          cylinder([s*(offset+.34),1.02,.11],.21,.19,primary,'y',7);
          ring([s*(offset+.34),1.11,.11],.22,.04,detail,'y',8);
          break;
        case 9:
          for(const d of both)box([s*offset,.83,d*.23],[.16,.65,.37],d>0?primary:light,[d*.53,0,-s*.45]);
          break;
      }
    }
  });
  return axleSettings(fit.stance);
}

export function buildWorkshopTail(index,draw) {
  const {box,hull,ring,cylinder,strut,landmark,primary,shade,dark,metal,accent,detail}=draw;
  landmark('tail-'+index,()=>{
    box([0,.55,1.12],[1.15,.22,.29],shade);
    for(const s of both){
      box([s*.46,.54,1.29],[.16,.08,.08],detail);
      switch(index){
        case 0:
          strut([s*.41,.62,1.03],[s*.61,1.06,1.28],.08,metal);
          box([s*.53,1.06,1.29],[1.06,.11,.39],primary,[.13,0,0]);
          box([s*1.05,1.13,1.29],[.08,.28,.42],accent);
          break;
        case 1:
          box([s*.68,.98,1.14],[.12,1.11,.46],primary,[.45,0,-s*.21]);
          box([s*.78,1.42,1.37],[.14,.12,.43],accent,[.45,0,-s*.21]);
          break;
        case 2:
          cylinder([s*.48,.77,1.23],.22,.58,primary,'z',8,.31);
          cylinder([s*.48,.77,1.54],.21,.06,dark,'z',8);
          cylinder([s*.48,.77,1.58],.14,.03,detail,'z',8);
          break;
        case 3:
          for(let i=0;i<3;i++){
            const z=1.28-i*.09;
            cylinder([s*(.23+i*.18),.7+i*.11,z],.11,.58,metal,'z',7);
            cylinder([s*(.23+i*.18),.7+i*.11,z+.31],.07,.05,dark,'z',7);
          }
          break;
        case 4:
          ring([s*.66,.91,1.11],.3,.077,primary,'z',10);
          ring([s*.66,.91,1.18],.19,.035,accent,'z',10);
          break;
        case 5:
          box([s*.72,.87,1.23],[1.1,.14,.43],primary,[.05,0,s*.51]);
          box([s*1.16,1.11,1.23],[.12,.24,.45],accent,[.05,0,s*.51]);
          break;
        case 6:
          hull([s*.54,.77,1.1],[.33,.51,.47],primary,.86);
          cylinder([s*.54,1.25,1.14],.053,.56,metal,'y',6);
          cylinder([s*.54,1.56,1.14],.14,.22,detail,'y',6,.1);
          break;
        case 7:
          box([s*.54,.8,1.14],[1.14,.16,.28],primary,[0,s*.48,0]);
          box([s*.97,.92,.9],[.16,.35,.21],accent,[0,s*.48,0]);
          break;
        case 8:
          strut([s*.83,.69,1.22],[s*.35,1.21,1.14],.12,primary);
          strut([s*.41,.56,1.08],[s*.35,1.21,1.14],.11,accent);
          box([s*.31,.8,1.24],[.62,.12,.23],metal);
          break;
        case 9:
          cylinder([s*.69,.88,1.2],.18,.4,dark,'z',8);
          for(let i=0;i<3;i++)box([s*.69,.88,1.41],[.08,.73,.11],primary,[0,0,i*Math.PI/3]);
          cylinder([s*.69,.88,1.48],.13,.07,detail,'z',8);
          break;
      }
    }
  });
}
