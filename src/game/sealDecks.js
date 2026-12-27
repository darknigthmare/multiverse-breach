import { sealPlaces } from './sealPlaces.js';

// Metal, inlay and relief on a 48 × 32 die. Each die follows the local
// object or the silhouette of the station. Only the bright lip is solid.
export const dies={
  neon_requiem:['#28164c','#cb76e9','M2 25V16H9V5H17V25H25V11H31V2H40V16H46V25Z','M12 9V18M35 6V13M4 29H44'],
  aether_crown:['#563028','#ffb768','M4 6H14V13H34V6H44V24H34V19H14V24H4Z','M8 3V27M39 3V27M24 13V4M19 4H29'],
  meridian_clockwork:['#604020','#ffd97f','M24 2L38 8V24L24 30 10 24V8Z','M24 6V16L31 20M3 16H11M37 16H45'],
  iron_tempest:['#3b4147','#ebb269','M1 7L22 12 24 2 27 12 47 7 28 20 24 29 20 20Z','M6 22L17 25M42 22L31 25'],
  helios_56:['#7c3128','#ffedb9','M4 20Q25 10 34 3L30 15 44 14 14 30 19 20Z','M3 9Q22 -2 44 8M35 26H43'],
  kemet_devoured_sun:['#234353','#f6c75e','M2 6H46L35 18 24 29 13 18Z','M5 10H43M11 15H37M16 20H32M24 4V26'],
  imperium_aeternum:['#704634','#fae2ad','M4 30V2H44V30H35V17Q24 1 13 17V30Z','M2 9H14M34 9H46M3 27H14M34 27H45'],
  aegea_moirai:['#1b436b','#e4c57c','M3 3H44V29H12V13H32V20H21V22H37V9H9V29H3Z','M3 30H46'],
  nine_realms_last_twilight:['#214165','#c0f7ff','M1 4L15 25 25 5 35 25 47 4H39L34 11 25 1 16 11 10 4Z','M7 27L22 12M41 27L26 12M24 10V30'],
  tawantinsuyu_split_sun:['#7c4231','#fdd773','M3 27V18H11V10H20V3H29V10H37V18H45V27Z','M8 23H40M16 16H32M24 7V25'],
  yomi_no_kage:['#591a32','#ffa39d','M2 4Q24 12 46 4L41 13H34V29H29V13H19V29H14V13H8Z','M6 18H42M24 11V17'],
  mandate_nine_heavens:['#713831','#fad078','M3 17Q18 19 24 3Q30 19 45 17L36 24H12Z','M8 11L24 6 40 11M11 29H37'],
  mythos_primordia:['#264261','#b3f2ff','M2 18L20 21 24 3 28 21 46 18 34 29H14Z','M20 6L9 16H20M28 11L36 16H28'],
  crownless_sea:['#47352c','#efa45a','M3 21L11 7 24 3 37 7 45 21 34 29H14Z','M4 20Q14 2 25 21Q33 31 44 18M12 27L35 8'],
  aetherion_seven_laws:['#3b285f','#cca6ff','M2 6Q14 2 24 10Q34 2 46 6V26Q34 21 24 29Q14 21 2 26Z','M24 10V29M8 11L18 14M40 11L30 14'],
  infernum_nine_pits:['#59222c','#ff8454','M5 26L8 4 16 17 26 1 31 17 41 7 43 26Z','M14 26L24 14 34 26M5 30H43'],
  ilyr_concordat:['#183f57','#b7fff0','M4 16L13 6H35L44 16 35 26H13Z','M1 16H47M24 1L32 16 24 31 16 16Z'],
  drowned_testament:['#163945','#72e9cb','M1 17Q13 1 24 14Q34 24 47 14V25Q33 30 23 22Q14 13 1 25Z','M5 9Q13 2 23 7M33 8Q39 11 45 5'],
  valedor_shattered_crown:['#2a5147','#d6e4aa','M3 5L15 11 24 3 33 11 45 5 37 25H11Z','M10 29H38M14 16H34M24 13V22'],
  aevum_fracture:['#194764','#8ae7fa','M6 3H42L30 16 42 29H6L18 16Z','M13 8H35M13 24L24 15 35 24M24 7V23'],
  quai_zero:['#443043','#ffcb7c','M2 3Q19 3 24 16Q29 3 46 3L34 19 24 28 14 19Z','M7 5L24 20 41 5M3 26L13 22M45 26L35 22']
};
function path(c,d,fill,edge,width=1){
  const drawing=new Path2D(d);
  if(fill){c.fillStyle=fill;c.fill(drawing);}
  if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke(drawing);}
}
export const deckTypes=['duel','pier','first','last'];
export function deckSpan(post,type){
  const {pier,lifts}=sealPlaces[post.id];
  if(type==='duel')return 1000;
  if(type==='pier')return pier[1]-pier[0];
  return lifts[type==='first'?0:1][2]*2;
}
// Raster at 2× with four logical pixels of horizontal bleed and eight
// above the contact line. The exported PNG uses the same registration.
export function sealDeck(post,type,active=false){
  const [material,brass,relief,detail]=dies[post.id];
  const base=type==='duel'||type==='pier',w=deckSpan(post,type),r=w/2,h=base?76:36;
  const canvas=document.createElement('canvas');
  canvas.width=(w+8)*2;canvas.height=(h+16)*2;
  const c=canvas.getContext('2d');
  c.scale(2,2);c.translate(r+4,8);c.lineJoin='round';
  const bevel=c.createLinearGradient(0,0,0,h);
  bevel.addColorStop(0,brass);bevel.addColorStop(.14,material);
  bevel.addColorStop(.65,'#081225');bevel.addColorStop(1,material);
  path(c,'M-'+r+' 0H'+r+'l-18 '+h+'H'+(18-r)+'Z',bevel,'#070d1d',4);
  const n=base?Math.max(3,Math.floor(w/64)|1):Math.max(2,2*Math.floor(w/100));
  const size=(w-38)/n;
  for(let k=0;k<n;k++){
    if(base&&k===(n-1)/2)continue;
    c.save();c.translate(-r+19+size*k,base?19:8);
    c.scale(size/48,base?1.32:.71);
    path(c,relief,material,brass,1.8);
    path(c,detail,null,post.color,1.7);
    c.restore();
  }
  path(c,'M'+(15-r)+' '+(h-5)+'H'+(r-15),null,brass,2);
  if(base){
    path(c,'M-31 16H31V55L0 73 -31 55Z','#0a1a2c',brass,2);
    c.save();c.translate(-24,14);path(c,post.note.mark,null,post.color,3);c.restore();
  }
  if(!base){
    const first=type==='first',edge=first?11:19;
    path(c,'M-'+edge+' 7H'+edge+'L'+(edge+5)+' 19L'+edge+' 33H-'+edge+'L-'+(edge+5)+' 19Z','#081426',brass,2);
    for(const x of first?[0]:[-8,8]){
      path(c,'M'+x+' 11l6 9 -6 9 -6 -9Z','#ffedbd',post.color);
    }
  }
  const tint=active?'#ffde72':post.color;
  c.fillStyle=tint;c.fillRect(-r,-3,w,6);
  c.fillStyle='#ffedbd';c.fillRect(4-r,3,w-8,2);
  for(const sign of [-1,1]){
    c.save();c.scale(sign,1);c.translate(r,0);
    path(c,'M-20 1H0L-10 20H-32Z',brass,'#071424',2);
    path(c,'M-16 5H-7L-12 15H-22Z',material,tint,2);
    c.restore();
  }
  return canvas;
}
