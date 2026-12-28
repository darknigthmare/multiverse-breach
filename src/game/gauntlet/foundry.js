import { crossingColours } from '../crossingSuitArt.js';

// Local dimensions are in centimetres. X crosses the knuckles, Y is the
// back of the hand, the fingertips point down -Z. A part owns its pivot.
const tau = Math.PI * 2;
const sub = (a,b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
const cross = (a,b) => [
  a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]
];
const unit = v => {
  const d = Math.hypot(...v);
  return v.map(t => t/d);
};

// A facet stores an index, so a change of dye or energy never changes geometry.
export const gauntletTints = [
  'ink','shade','deep','mid','rim','bright','wire','light','accent','gem','brass','coal','glass','fire','core',
  'meter0','meter1','meter2','meter3','meter4'
];
export function gauntletPalette(item, skin, colour) {
  const c = crossingColours(item,skin);
  c.brass = ['#e1ac68','#d9af7d','#fabe66','#d0b26b','#c4a4b9','#d49368'][item.finish];
  c.coal = '#31384b';
  c.glass = '#184256';
  c.fire = /^#[a-f0-9]{6}$/i.test(colour) ? colour : c.gem;
  c.core = '#fff9d6';
  for(let i=0;i<5;i++)c['meter'+i]=c.fire;
  return gauntletTints.map(key => [1,3,5].map(i=>parseInt(c[key].slice(i,i+2),16)/255));
}

export function foundry() {
  const parts = [];
  function part(name, layer, pivot, parent = null) {
    const positions = [], normals = [], tints = [];
    function tri(a,b,c,tint) {
      const n = cross(sub(b,a),sub(c,a)), length = Math.hypot(...n);
      if (length < 1e-7) return;
      const i = gauntletTints.indexOf(tint);
      if (i < 0) throw Error('Unknown gauntlet pigment '+tint);
      tints.push(i);
      for (const point of [a,b,c]) positions.push(...sub(point,pivot));
      normals.push(...n.map(v=>v/length));
    }
    function quad(a,b,c,d,tint) {
      tri(a,b,c,tint);
      tri(a,c,d,tint);
    }
    // Successive counterclockwise rims as seen from the positive end.
    function loft(rims, tint, trim = tint, lid = tint) {
      const n = rims[0].length, last = rims.length-1;
      for (let k=0;k<last;k++) {
        const a = rims[k], b = rims[k+1];
        const shade = k===0 || k===last-1 ? trim : tint;
        for (let i=0;i<n;i++) {
          const j = (i+1)%n;
          quad(a[i],a[j],b[j],b[i],shade);
        }
      }
      for (let i=1;i<n-1;i++) {
        tri(rims[0][0],rims[0][i+1],rims[0][i],lid);
        tri(rims[last][0],rims[last][i],rims[last][i+1],lid);
      }
    }
    // Cuffed spindles and chamfered bosses. The basis always has positive determinant.
    function rod(a,b,r,tint,sides=8,end=r) {
      const axis = unit(sub(b,a));
      const u = unit(cross(Math.abs(axis[1])>.91?[0,0,1]:[0,1,0],axis)), v = cross(axis,u);
      const rim = (center,radius) => Array.from({length:sides},(_,i)=>{
        const angle=(i+.5)*tau/sides, x=Math.cos(angle)*radius, y=Math.sin(angle)*radius;
        return center.map((d,k)=>d+u[k]*x+v[k]*y);
      });
      loft([rim(a,r),rim(b,end)],tint);
    }
    function band(z, end, x, y, w, h, tint, taper=1, drop=0, sides=10) {
      const rim = (at,scale,dy) => Array.from({length:sides},(_,i)=>{
        const a=(i+.5)*tau/sides;
        return [x+Math.sin(-a)*w*scale, y+dy+Math.cos(a)*h*scale, at];
      });
      loft([rim(z,1,0),rim(end,taper,drop)],tint);
    }
    function box(x,y,z,w,h,d,tint,bevel=.13,trim=tint) {
      const a=w/2, b=h/2, c=d/2, e=Math.min(bevel,a*.75,b*.75,c*.75);
      const rim=(depth,s)=>[
        [x-a+s,y-b+s,z+depth],[x+a-s,y-b+s,z+depth],
        [x+a-s,y+b-s,z+depth],[x-a+s,y+b-s,z+depth]
      ];
      if (e>0) loft([rim(-c,e),rim(e-c,0),rim(c-e,0),rim(c,e)],tint,trim);
      else loft([rim(-c,0),rim(c,0)],tint);
    }
    function bead(x,y,z,r,tint,stretch=1) {
      const rims=[-.91,-.48,.48,.91].map(t=>Array.from({length:8},(_,i)=>{
        const a=(i+.5)*tau/8, s=Math.sqrt(1-t*t)*r;
        return [x+s*Math.cos(a),y+s*Math.sin(a),z+r*t*stretch];
      }));
      loft(rims,tint);
    }
    const index=parts.length;
    parts.push({name,layer,pivot,parent:parent?.index??-1,positions,normals,tints});
    return {index,rod,band,box,tri,quad,bead,loft};
  }
  function finish() {
    return parts.map(group=>({
      ...group,positions:new Float32Array(group.positions),normals:new Float32Array(group.normals),
      tints:new Uint8Array(group.tints)
    }));
  }
  return {part,finish};
}
