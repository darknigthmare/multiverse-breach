import { pilotCell, pilotSeat } from './kartPilotArt.js';
import { coachLight } from './kartCoachLight.js';

export function coachPlane(doc, bytes, w, h = w) {
  const canvas = doc?.createElement('canvas');
  if (!canvas) return null;
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext('2d');
  if (!c?.createImageData) return null;
  const pixels = c.createImageData(w,h);
  pixels.data.set(bytes);
  c.putImageData(pixels,0,0);
  return canvas;
}

// Keep no Z buffer, triangle ids or source mesh once a view is painted.
export function coachFrame(doc, plate) {
  const { size, camera, night, mask, signals } = plate;
  const back = coachPlane(doc, plate.back, size);
  const front = coachPlane(doc, plate.front, size);
  if (!front || !back) return null;
  const lamps = new Map();
  function light(near, signal) {
    const key = signal + (near ? 3 : 0);
    if (!lamps.has(key)) {
      const patch = coachLight({ size, night, mask, signals }, signal, near);
      const canvas = patch && coachPlane(doc,patch.bytes,patch.w,patch.h);
      lamps.set(key, canvas && { canvas, x:patch.x, y:patch.y });
    }
    return lamps.get(key);
  }
  return { size, camera, back, front, light, night, mask };
}

export function driverRect(camera, pilot) {
  const [x,y] = camera.seat;
  if (pilot.helmet) {
    const ratio = camera.scale * 1.683 / pilotCell[1];
    return { x:x-pilotSeat[0]*ratio, y:y-pilotSeat[1]*ratio, w:pilotCell[0]*ratio, h:pilotCell[1]*ratio };
  }
  const ratio = camera.scale * Math.min(1.335/pilot.height, 1.178/pilot.width);
  const w = ratio * pilot.width, h = ratio * pilot.height;
  return { x:x-w*.5, y:y-h, w,h };
}

export function composeCoach(c, frame, pilot, signal, layer = 'all') {
  function body(near) {
    const part = near ? 'front' : 'back';
    if (layer === 'all' || layer === part) c.drawImage(frame[part],0,0);
    if (layer === 'all' || layer === part + 'Light') {
      const lamp = frame.light(near,signal);
      if (lamp) c.drawImage(lamp.canvas,lamp.x,lamp.y);
    }
  }
  body(false);
  if (pilot?.rider) {
    // The cockpit depth test already removed every hidden rider pixel.
    // The visible part can project both in front of and behind the seat.
    body(true);
    if(layer==='all'||layer==='driver')c.drawImage(pilot.image,pilot.x,pilot.y);
    return;
  }
  if (pilot && (layer === 'all' || layer === 'driver')) {
    const { x,y,w,h } = driverRect(frame.camera, pilot);
    c.drawImage(pilot.image,x,y,w,h);
  }
  body(true);
}
