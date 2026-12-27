// The same chassis specifications are used by live waves and the field guide.
// Rank and wave bonuses are applied on spawn, never to the base specification.
export const extinctionVanguard=Object.freeze([
  {kind:'Traqueur',color:'#e74c3c',hp:28,speed:.0025,dmg:4,size:1},
  {kind:'Sniper',color:'#f1c40f',hp:22,speed:.0015,dmg:7,size:.86},
  {kind:'Briseur',color:'#9b59b6',hp:48,speed:.0018,dmg:6,size:1.18},
  {kind:'Essaim',color:'#2ecc71',hp:16,speed:.0032,dmg:2,size:.72}
].map(Object.freeze));
export const extinctionProtector=Object.freeze({
  kind:'Drone Protecteur',color:'#71cdff',hp:24,maxHp:24,speed:.0036,dmg:3.5,size:.6
});
export const attackByKind=Object.freeze({
  Traqueur:'rush',Sniper:'sniper',Briseur:'quake',Essaim:'swarm','Drone Protecteur':'drain'
});
