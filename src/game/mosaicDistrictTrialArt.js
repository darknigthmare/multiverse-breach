import { pulseState } from './mosaicStreetEvents.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { trialRadius } from './mosaicDistrictTrials.js';

const circle = Math.PI * 2;
const ring = (ctx, x, y, radius, color, width, portion = 1) => {
  ctx.beginPath();
  ctx.arc(x,y,radius,-Math.PI/2,circle*portion-Math.PI/2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
};

export function drawDistrictTrial(ctx, run, time) {
  const {trial, next} = run;
  ctx.save();
  ctx.translate(0, FOOT);
  if (!run.roomOnly && trial.id === 'motorball') {
    ctx.beginPath();
    for (const p of trial.points) ctx.lineTo(p.x,p.y);
    ctx.strokeStyle = '#ffffff73';
    ctx.lineWidth = 3;
    ctx.setLineDash([12,12]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  trial.points.forEach((point,i) => {
    const current = i === next;
    if (trial.id === 'motorball' && (i < next || i > next + 2)) return;
    if ((run.roomOnly || trial.id === 'errand') && !current) return;
    const pulse=current && trial.id==='street' && point.interact ? pulseState(run) : null;
    const c = pulse?.ready ? '#7affac' : point.color || (i < next ? '#66edcf' : current ? '#ffe19b' : '#9ad9ef');
    ctx.save();
    ctx.translate(point.x,point.y);
    const r = current ? trialRadius(point) : 20;
    ring(ctx,0,0,r,'#0e1226',9);
    ring(ctx,0,0,r,c,current ? 5 : 2);
    if (current) {
      ring(ctx,0,0,r+8+Math.sin(time*4)*2,'#fefaff',2);
      if(pulse){
        ring(ctx,0,0,r-10,'#041c35',10);
        if(pulse.phase)ring(ctx,0,0,r-10,c,7,pulse.phase);
        if(pulse.ready)ring(ctx,0,0,r+4,c,3);
        ctx.textAlign='center';ctx.font='bold 16px monospace';
        ctx.fillStyle='#061227';ctx.fillRect(-21,22,42,21);
        ctx.fillStyle=c;ctx.fillText(pulse.ready?'E':run.echo?'2/2':'…',0,38);
      }
      if (point.hold) ring(ctx,0,0,r-7,'#6dffbe',6,run.held/point.hold);
      if (!run.roomOnly && trial.id === 'motorball') {
        const previous = trial.points[i-1] || trial.points.at(-2);
        ctx.save();
        ctx.rotate(Math.atan2(point.y-previous.y,point.x-previous.x));
        for (let j = -4; j < 4; j++) for (let k=0;k<2;k++) {
          ctx.fillStyle = (j+k)%2 ? '#f8fafc' : '#151227';
          ctx.fillRect(k*8-8,j*9,8,9);
        }
        ctx.restore();
      }
    }
    const y = current ? -r - 25 : 0;
    ctx.fillStyle = '#091927';
    ctx.beginPath(); ctx.arc(0,y,16,0,circle); ctx.fill();
    ring(ctx,0,y,15,c,2);
    ctx.textAlign = 'center';
    ctx.font = 'bold 16px monospace';
    ctx.fillStyle = c;
    if (current && trial.interior && next===1) {
      for (const dy of [-5,2]) {
        ctx.beginPath();
        ctx.moveTo(-7,y+dy);ctx.lineTo(0,y+dy+5);ctx.lineTo(7,y+dy);
        ctx.strokeStyle='#88ffdb';ctx.lineWidth=3;ctx.stroke();
      }
    } else ctx.fillText(i < next ? '✓' : String(i+1),0,y+5);
    ctx.restore();
  });
  ctx.restore();
}

export function drawTrialMini(ctx,run,x,y,sx,sy) {
  ctx.save();
  const points = run.trial.points;
  if (!run.roomOnly && run.trial.id === 'motorball') {
    ctx.strokeStyle='#ffdec5';
    ctx.lineWidth=1.5;
    ctx.beginPath();
    for (const p of points) ctx.lineTo(x+p.x*sx,y+p.y*sy);
    ctx.stroke();
  }
  points.forEach((p,i) => {
    if (i !== run.next && run.trial.id !== 'arches') return;
    const dx=x+p.x*sx, dy=y+p.y*sy;
    ctx.fillStyle = p.color || '#ffdb63';
    ctx.fillRect(dx-2.5,dy-2.5,5,5);
    if (i===run.next) {
      ring(ctx,dx,dy,5,'#071522',3.5);
      ring(ctx,dx,dy,5,'#ffffff',1.8);
    }
  });
  ctx.restore();
}
