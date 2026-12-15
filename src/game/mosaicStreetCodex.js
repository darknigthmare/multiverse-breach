// The local Codex holds a thumbnail of the world's existing archive cover.
// Its small light box shares the regular terminal footprint, including when
// the optional illustration is unavailable or still loading.
export function drawStreetCodex(ctx, district, anchor, cover, player) {
  const { x, y } = anchor;
  const near = Math.hypot(player.x-x,player.y-y) < 100;
  const lit = near ? '#ffe987' : '#f7cd79';
  const rough = ['garden','forest','shrine','meadow','village','citadel','harbor','island','desert','manor'].includes(district.place.biome);
  const trim = rough ? '#a9814d' : '#779aa8';
  const base = rough ? '#54372b' : '#2c3c4a';
  ctx.save();
  ctx.translate(x,y);
  const box = (u,v,w,h,c) => {ctx.fillStyle=c;ctx.fillRect(u,v,w,h);};
  if (player.y < y && player.y > y-114 && Math.abs(player.x-x)<44) ctx.globalAlpha=.48;
  ctx.fillStyle='#06132080';
  ctx.beginPath();
  ctx.ellipse(2,17,35,10,0,0,Math.PI*2);
  ctx.fill();
  box(-25,7,50,12,'#071424');
  box(-23,9,46,6,base);
  box(-19,-8,38,19,base);
  box(-16,-8,32,14,'#110f23');
  box(-29,-77,58,76,'#091421');
  box(-27,-75,54,70,trim);
  box(-24,-72,48,64,base);
  box(-21,-69,42,58,'#091d33');
  if (cover?.complete && cover.naturalWidth && cover.naturalHeight) {
    // Use the narrative illustration inside the foil, omitting the pack UI.
    const { naturalWidth:w,naturalHeight:h }=cover;
    ctx.imageSmoothingEnabled=true;
    ctx.drawImage(cover,w*.21,h*.215,w*.58,h*.527,-20,-68,40,56);
  }
  for(const sign of [-1,1]) {
    box(sign*25-1,-73,2,63,lit);
    box(sign*28-3,-75,6,7,trim);
    box(sign*28-3,-15,6,7,trim);
  }
  box(-12,-19,24,16,'#0e2031');
  box(-8,-16,7,9,lit);
  box(1,-16,7,9,lit);
  box(-1,-10,2,4,lit);
  box(-14,12,28,2,lit);
  ctx.restore();
}
