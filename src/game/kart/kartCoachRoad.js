import { BLOOM } from '../sceneOptics.js';

// Use the view from below the axles, flipped about the road surface in
// camera space. Only the wet part below the vehicle is worth compositing.
export function coachMirror(c, canvas, x, y, width, time, lift) {
  const size = canvas.width, origin = size * .6375, scale = width/size;
  c.save();
  c.translate(x-width/2, y + lift - width*.1040625);
  c.scale(scale,-scale);
  const band = size/34;
  for (let j = 0; j < 19; j++) {
    const wave = Math.sin(j * 2.615 + time * 10) + Math.cos(j*2.174 - time*8);
    const ripple = wave*size*(.0011 + .00038*j);
    const start = origin-(j+1)*band;
    c.globalAlpha = .43 * (1-j/19)**2 * (1 + .12*wave);
    c.drawImage(canvas,0,start,size,band,ripple,start-origin,size,band+.28);
  }
  c.restore();
}

function jet(c, x, y, tilt, r, length, tint) {
  c.save();
  c.translate(x,y);
  c.transform(r,0,tilt,length,0,0);
  const grad = c.createRadialGradient(0,.29,0,0,.47,.725);
  for (const [k,color] of tint) grad.addColorStop(k,color);
  c.fillStyle = grad;
  c.fillRect(-1,-.28,2,1.52);
  c.restore();
}

const plasma = [[0,'#e1ffff'], [.23,'#6bf5fff7'], [.51,'#12acffaf'], [1,'#0e5bff00']];
const aura = [[0,'#5cf5ffe2'], [.42,'#26c8fd81'], [1,'#143fff00']];
const red = [[0,'#ff453cb4'], [.48,'#ff231a45'], [1,'#f0180900']];

export function coachTrails(c, frame, signal, mask, time, moving) {
  const { scale, project, ca, sa } = frame.camera;
  // Jets sit behind the rear axle. During a spin the hull covers the nozzles.
  if (!signal || ca < .15 || (signal < 0 && !(mask & BLOOM))) return;
  c.save();
  c.globalCompositeOperation = 'lighter';
  for (const side of [-1, 1]) {
    const [x,y] = project(side*.506,.187,1.16);
    const tilt = scale * (-sa*1.76 + .128*side);
    if (signal < 0) {
      jet(c,x,y,tilt*.36,scale*.54,scale*.62,red);
      continue;
    }
    const length = scale*(1.31 + .15*Math.sin(26*time + side));
    if (mask & BLOOM) jet(c,x,y,tilt,scale*.784,length*1.22,aura);
    jet(c,x,y-scale*.162,tilt,scale*.325,length,plasma);
    if (!moving) continue;
    for (let j = 0; j < 14; j++) {
      const t = (time*2.9 + j*.618 + side*.136 + 1) % 1;
      const dx = (j%2 ? 1 : -1)*(.106 + .36*t)*Math.sin(j*1.92);
      const u = x + tilt*t + scale*dx, v = y + length*t;
      c.globalAlpha = .95 - .87*t;
      c.beginPath();
      c.moveTo(u,v);
      c.lineTo(u+tilt*.087, v+scale*(.035+j%3*.081));
      c.strokeStyle = j%3 ? '#83f0ff' : '#f1fffe';
      c.lineWidth = scale*(.013 + .008*(j%3));
      c.stroke();
    }
    c.globalAlpha = 1;
  }
  c.restore();
}
