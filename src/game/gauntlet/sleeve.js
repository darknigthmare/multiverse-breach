import { guard } from './guards.js';

export function sleeve(part,item) {
  const arm = part('cuff','sleeve',[0,0,0]);
  const {rod,band,box}=arm;
  // Sleeve goes under the lower edge when the operator holds out a hand.
  band(-.5,31.8,0,0,4.27,3.8,'shade',1.55,-4.47,12);
  for (let i=0;i<6;i++) {
    const z=1.2+i*4.77, y=-.143*z, r=4.43+z*.082;
    band(z,z+4.4,0,y,r,r*.91,i%2?'mid':'deep',1.064,-.63,12);
    band(z,z+.44,0,y,r+.09,r*.91+.18,'rim',1.006,-.07,12);
  }
  band(0,.84,0,0,4.82,4.18,'brass',1.03,-.05,12);
  band(.84,1.34,0,0,4.89,4.24,'wire',1,-.06,12);
  for(const s of [-1,1]) {
    rod([s*3.1,2.4,.95],[s*4.27,1.7,13.2],.54,'coal',6,.8);
    rod([s*3.21,2.77,1.78],[s*4.36,2.16,12.6],.263,'brass',6,.39);
    for(let i=0;i<3;i++) {
      const z=12.4+3.1*i;
      rod([s*5,.43,z],[s*3.75,2.41-.15*i,z],.41,'rim',5);
    }
  }

  // The actual five-row stamp comes from the chosen host workshop.
  const disc=part('seal','trim',[0,4.31,6.45],arm);
  const stack=(y,h,r,t,sides=12,top=r)=>disc.rod([0,y,6.45],[0,y+h,6.45],r,t,sides,top);
  box(0,3.37,6.45,7.56,1.44,8.05,'shade',.6,'mid');
  stack(3.55,1.1,4.29,'deep',10,4.08);
  stack(4.65,.32,4.15,'brass',10,3.84);
  stack(4.97,.14,3.57,'ink',20);
  for(let i=0;i<12;i++){
    const a=2*Math.PI*i/12;
    const r=3.25, x=Math.sin(a)*r, z=6.45+Math.cos(a)*r;
    disc.box(x,5.15,z,.35,.22,.35,i===item.rig[0]?'fire':'brass',0);
  }
  for (let v=0;v<5;v++) {
    for(let u=0;u<5;u++){
      if ((item.mark[v]&(16>>u))!==0) disc.box(.775*(u-2),5.24,6.45+.775*(v-2),.73,.275,.73,'wire',0);
    }
  }
  // The selected pack dictates which of the twelve clips is lit.
  const key=item.rig[1];
  for(let i=0;i<12;i++){
    const x=(i%6-2.5)*.96, z=11.4+Math.floor(i/6)*1.12;
    box(x,3.34,z,.81,.56,.81,i===key?'fire':'coal',.08,'rim');
  }
  return arm;
}

export function rightHand(part,arm,pattern) {
  const hand=part('palm','hand',[0,0,-.27],arm);
  const {box,rod,band}=hand;
  band(-9.66,.25,0,.03,4.52,2.77,'deep',.86,0,10);
  box(0,1.99,-5.27,8.12,2.13,8.65,'mid',.68,'rim');
  for(let i=0;i<4;i++) {
    const x=(i-1.5)*2.12, z=[-9.16,-9.6,-9.31,-8.56][i];
    const y=[1.11,1.27,1.1,.72][i], length=[2.92,3.21,3.08,2.53][i];
    rod([x,2.2,-4.8],[x,y+.64,z],.74,'brass',6);
    const finger=part('digit-'+(i+1),'hand',[x,y,z],hand);
    finger.rod([x-.974,y,z],[x+.974,y,z],1.22,'rim',8);
    finger.rod([x,y,z],[x,y-.47,z-length],1.04,'coal',8,.96);
    finger.box(x,y+.34,z-length*.62,1.81,1.16,length-.31,'mid',.29,'rim');
    finger.box(x,y+.99,z-length*.65,1.11,.22,.34,'wire',.065);
    const end=part('tip-'+(i+1),'hand',[x,y-.47,z-length],finger);
    end.rod([x,y-.47,z-length],[x,y-3.59,z-length+.67],.973,'shade',8,.84);
    end.box(x,y-2.09,z-length-.18,1.62,2.52,1.13,'rim',.24,'bright');
    end.rod([x,y-3.59,z-length+.67],[x,y-4.34,z-length+2.55],.857,'coal',8,.711);
  }
  const thumb=part('thumb','hand',[-3.13,-1.47,-4.93],hand);
  thumb.rod([-3.12,-1.47,-4.93],[-5.66,-1.49,-8.24],1.54,'deep',8,1.22);
  thumb.rod([-4.13,-.57,-5.88],[-6.06,-.66,-8.29],.99,'mid',8);
  thumb.rod([-5.66,-1.49,-8.24],[-4.8,-1.98,-11.45],1.2,'rim',8,1);
  thumb.rod([-4.8,-1.98,-11.45],[-2.92,-2.36,-12.23],1,'coal',8,.77);
  for (const side of [-1,1]) guard(part,hand,pattern,side);
  return hand;
}
