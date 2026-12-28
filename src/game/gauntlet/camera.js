// Same lens for all operators and dyes. The placement in the game still
// uses the original 320 by 280 HUD cell. The horizontal crop must never
// cross a fingertip or the side guard. Only the sleeves can leave below.
export function gauntletCamera(scale=1, mode='fps', angle=0, phase='idle') {
  const pin=mode==='insignia', bench=mode==='bench';
  const turn=Number.isFinite(angle)?angle*Math.PI/4:0;
  const azimuth=pin?-.397+turn:bench?-Math.PI/2+turn:-.411;
  const elevation=pin?.676:bench?.344:.694;
  const ca=Math.cos(azimuth),sa=Math.sin(azimuth),ce=Math.cos(elevation),se=Math.sin(elevation);
  const distance=pin?42:bench?155:72;
  const focal=scale*(pin?1030:bench?(phase==='reload'?337:566):534);
  const cx=(pin||bench?160:163)*scale, cy=(pin?140:bench?(phase==='reload'?103:130):177)*scale;
  return {ca,sa,ce,se,focal,cx,cy,distance,width:320*scale,height:280*scale};
}

export function gauntletProjection(cam,m) {
  const {ca,sa,ce,se}=cam;
  const q = new Float64Array(12);
  for(let i=0;i<4;i++){
    const along = m[i]*sa + m[i+8]*ca;
    q[i]=m[i]*ca-m[i+8]*sa;
    q[i+4]=ce*m[i+4]-se*along;
    q[i+8]=se*m[i+4]+ce*along;
  }
  return q;
}
