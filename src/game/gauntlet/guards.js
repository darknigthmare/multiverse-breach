// The long fluted crest opens around its own lower edge. Its rivets,
// engraved side panel and relief move with the plate, including on recoil.
export function guard(part,hand,pattern,side) {
  const x = side*4.25;
  const {loft,rod,bead} = part(side<0?'port':'starboard','trim',[x,1.4,-3.6],hand);
  const relief = pattern.curve.split('').map(Number);
  const profile = (i,h) => {
    const z=-9.2+1.35*i;
    const edge=x+side*.52, inner=x-side*.55, top=x+side*(.6+h*.135);
    const y=4.06+h*.56;
    const points=[[inner,.66,z],[edge,.66,z],[top,y-.58,z],[top-.25*side,y,z],
      [top-.73*side,y,z],[inner,y-1.08,z]];
    return side===1?points:points.reverse();
  };
  const rims=relief.map((h,i)=>profile(i,h));
  loft(rims,'mid','deep','brass');
  for(let i=1;i<rims.length;i++) {
    const a=relief[i-1], b=relief[i], z=-9.2+1.35*i;
    const v=(height,d)=>[x+side*(.38+height*.135),4.02+height*.56,d];
    rod(v(a,z-1.35),v(b,z),.16,i===1||i===8?'bright':'brass',5);
    if(b>=5 && b>a) {
      rod([x+side*.69,3.8,z],[x+side*(.62+b*.135),3.22+b*.56,z],.115,'wire',4);
    }
  }
  const X = side*5.08;
  const line = (y,z,h,d,t='wire',r=.135) => rod([X,y,z],[X,h,d],r,t,5);
  const rivet = (y,z,r=.32,t='brass') => rod([X-side*.58,y,z],[X+side*(t==='glass'?.24:.21),y,z],r,t,8);
  line(1.13,-9,1.13,1.35,'brass',.16);
  line(3.76,-8.93,3.76,1.29,'deep',.2);
  for (const z of [-8.45,.84]) rivet(2.4,z,.37,'rim');
  const type=pattern.inset;
  if (type==='dial') {
    rivet(2.54,-3.8,1.9);
    rivet(2.54,-3.8,1.54,'glass');
    for(let i=0;i<8;i++) {
      const t=i*Math.PI/4;
      bead(X+side*.29,2.54+1.23*Math.sin(t),-3.8+1.23*Math.cos(t),.16,'bright');
    }
    rod([X+side*.31,2.54,-3.8],[X+side*.31,3.33,-4.41],.14,'fire',5);
  } else if (type==='fluke'||type==='tooth') {
    const n=type==='fluke'?2:3;
    for(let i=0;i<n;i++) {
      const d=-6.93+i*6.4/n;
      line(1.68,d,3.32,d-1,'bright',.2);
      line(1.68,d,2.92,d+6.4/n-.9,'brass',.28);
    }
  } else if (type==='leaf'||type==='prism') {
    line(2.34,-7.76,2.34,.1);
    for(let i=-1;i<2;i++) {
      const z=-3.8+2.48*i;
      if(type==='leaf') {
        line(1.45,z+.68,2.4,z-.13,'rim',.34);
        line(2.4,z-.13,3.24,z+.8,'wire',.26);
      } else {
        for(const y of [1.46,3.36]) {
          line(2.4,z-.85,y,z,'bright');
          line(y,z,2.4,z+.85,'wire');
        }
        rivet(2.4,z,.42,'fire');
      }
    }
  } else if (type==='seam'||type==='bead') {
    for(let i=0;i<5;i++) {
      const z=-7.11+i*1.6;
      if(type==='bead') rivet(2.4,z,.74,i%2?'wire':'brass');
      else line(i%2?3.2:1.55,z-.6,i%2?1.55:3.2,z+.76,'wire',.22);
    }
  } else if(type==='beam'||type==='reed') {
    for(let i=-1;i<2;i++) {
      const y=2.44+i*.66;
      line(y,-7.66+Math.abs(i),y,-.19-Math.abs(i),i===0?'fire':'brass',.18);
    }
    if(type==='reed') for(const z of [-6.25,-2.16]) line(1.55,z,3.33,z,'rim',.25);
  } else {
    for(let i=0;i<4;i++) {
      const z=-7+i*1.84;
      line(1.7,z,3.2,z+(type==='wall'?0:.75),i===2?'wire':'rim',.5);
    }
  }
}
