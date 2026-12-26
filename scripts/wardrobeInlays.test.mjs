import assert from 'node:assert/strict';
import test from 'node:test';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { applyPlayerAppearance,wardrobeInlays,wardrobeInsignia,wardrobeSelectionStatus } from '../src/game/wardrobe.js';
import { getWardrobeUnlockCatalogue,getWardrobeBoosterPool,drawWardrobeBoosterBonus,grantWardrobeBoosterBonus } from '../src/game/wardrobeBoosterRewards.js';
import { inlayKeys,embroiderSheet } from '../src/game/wardrobeInlays.js';
import { getQuarantinedCanonSprite } from '../src/game/runtimeSpriteQuarantine.js';
import { nexusStandIn } from '../src/game/nexusStandIns.js';
import { register } from 'node:module';
register('./sourceSceneTestLoader.mjs', import.meta.url);
const { standInFrame,standInPoses }=await import('./paletteFallbackAudit.mjs');
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { applyDriverPalettes } from '../src/game/kart/kartDriverPalette.js';
import { KART_ROSTER } from '../src/game/kart/kartRoster.js';
import { SPRITE_PALETTES,paletteSpriteImage } from '../src/game/spritePalette.js';
import { motifs } from './bibleCostumes/motifs.mjs';
import { atelierFor } from './bibleCostumes/ateliers.mjs';
const heroes=[createPlayerHero(),...HEROES_DB];
const assignments=new Map(heroes.map(hero=>[hero.id,wardrobeInlays(hero)]));
const rights=getWardrobeUnlockCatalogue().filter(row=>row.actorKind==='hero');

test('each wearer has the two native options and the exact bible crossover plus four existing booster choices',t=>{
  const targets=new Set(),ids=new Set(),gated=new Map(rights.filter(r=>r.inlayVersion).map(r=>[r.id,r]));
  assert.equal(heroes.length,1912);
  assert.equal(assignments.size,heroes.length);
  for(const hero of heroes){
    const choices=assignments.get(hero.id);
    assert.deepEqual(choices.map(c=>c.key),inlayKeys);
    const [cut,motif]=motifs[hero.id];
    const index=[...hero.id].reduce((n,ch)=>(Math.imul(n,31)+ch.charCodeAt(0))>>>0,7);
    const [host,,,,base,thread]=atelierFor(hero,cut,motif,index>>>5);
    targets.add(host);
    const cross=choices[1];
    assert.deepEqual([cross.cut,cross.host,cross.cloth,cross.thread],[cut,host,base,thread]);
    assert.notEqual(cross.host,hero.universe);
    assert.equal(choices.filter(c=>c.unlocked).length,2);
    for(const choice of choices){
      assert.ok(choice.mark.length===5 && choice.mark.every(m=>m>=0&&m<32));
      ids.add(choice.id);
      if(choice.right){
        const row=gated.get(choice.right);
        assert.equal(row.actorId,hero.id);
        assert.equal(row.artApproved,false);
        assert.equal(row.equippable,false);
        assert.equal(applyPlayerAppearance(hero,choice.id,{},{}),hero);
      }
      const inv=choice.right?[choice.right]:[];
      const worn=applyPlayerAppearance(hero,choice.id,{}, {inventory:inv});
      assert.equal(wardrobeSelectionStatus(hero,choice.id,inv),'NEXUS_INLAY');
      assert.equal(worn.inlay.key,choice.key);
      assert.equal(worn.special,hero.special);
      assert.equal(worn.stats,hero.stats);
      assert.equal(applyPlayerAppearance(hero,choice.id,{}, {inventory:inv,sourceLocked:true}),hero);
    }
    assert.deepEqual(wardrobeInlays({...hero,universe:'Other'}),[]);
  }
  assert.equal(ids.size,1912*6);
  assert.equal(targets.size,23);
  assert.equal(gated.size,1912*4);
  assert.ok(rights.filter(r=>r.fieldVersion).every(r=>r.inlayVersion));
  t.diagnostic(JSON.stringify({rights:rights.length,inlays:gated.size,static:rights.filter(r=>r.fieldVersion).length,hosts:targets.size}));
});

test('draw → save → equip with a level palette → pilot, without leaking a licence between identities',()=>{
  const hero=heroes.find(a=>a.id==='nyra_vale');
  const pool=getWardrobeBoosterPool({banner:{id:'multi'},visibleUniverses:[hero.universe]});
  const trim=assignments.get(hero.id)[2];
  const i=pool.findIndex(row=>row.id===trim.right);
  assert.ok(i>=0);
  const grant=drawWardrobeBoosterBonus({pool,rng:()=>(i+.5)/pool.length});
  const inventory=grantWardrobeBoosterBonus(['future'],grant,pool);
  const paletteId=SPRITE_PALETTES[0].id;
  const raw={heroSkins:{[hero.id]:trim.id},heroPalettes:{[hero.id]:paletteId},unlockedHeroes:[hero.id],inventory};
  const save=sanitizeSaveCore(JSON.parse(JSON.stringify(raw)),{knownHeroIds:heroes.map(a=>a.id)});
  const equipped=applyPlayerAppearance(hero,save.heroSkins[hero.id],{}, {inventory:save.inventory,paletteId:save.heroPalettes[hero.id]});
  const kart=KART_ROSTER.find(s=>s.heroId===hero.id);
  const [pilot]=applyDriverPalettes([kart],[equipped]);
  assert.equal(pilot.inlay.id,trim.id);
  assert.equal(pilot.spritePalette.id,paletteId);
  assert.deepEqual(pilot.driverSprite,kart.driverSprite);
  assert.deepEqual(pilot.vehicleIdentity,kart.vehicleIdentity);
  assert.equal(applyPlayerAppearance(heroes[0],trim.id,{},save),heroes[0]);
  assert.equal(applyPlayerAppearance(hero,trim.id,{}, {inventory:[trim.id]}),hero);
  assert.ok(save.inventory.includes('future'));
});

test('all 19 substitutes keep the review tag on eight articulated poses',()=>{
  let actors=0;
  for(const hero of heroes.filter(a=>nexusStandIn(getQuarantinedCanonSprite(a)))){
    actors++;
    for(const state of standInPoses){
      const actor={...hero,state};
      const looks=new Set([JSON.stringify(standInFrame(actor,'nexus'))]);
      for(const choice of assignments.get(hero.id)){
        const worn=applyPlayerAppearance(actor,choice.id,{}, {inventory:[choice.right]});
        looks.add(JSON.stringify(standInFrame(worn,'nexus')));
      }
      assert.equal(looks.size,7,hero.id+'/'+state);
    }
  }
  assert.equal(actors,19);
});

test('cache keys include fitted layer and grid, preserve alpha and do not touch neighbouring cells',()=>{
  const hero=heroes.find(a=>a.id==='arca_nova');
  const [one,two]=assignments.get(hero.id);
  const width=72,height=48,buffer=new Uint8ClampedArray(width*height*4);
  for(let y=4;y<42;y++)for(let x=6;x<30;x++)buffer.set([55,94,152,255],4*(y*width+x));
  const layout={columns:2,rows:1};
  const raw=buffer.slice();
  assert.ok(embroiderSheet(raw,width,height,layout,one)>10);
  for(let i=0;i<raw.length;i++)if(i%4===3 || (i>>2)%width>=36)assert.equal(raw[i],buffer[i]);
  const image={width,height,ownerDocument:{createElement:()=>({getContext:()=>({
    drawImage(){},getImageData(){return {data:buffer.slice()};},putImageData(){}
  })})}};
  const look={...hero,inlay:one};
  const rendered=paletteSpriteImage(image,look,layout);
  assert.notEqual(rendered,image);
  assert.equal(paletteSpriteImage(image,look,layout),rendered);
  assert.notEqual(paletteSpriteImage(image,look,{columns:1,rows:1}),rendered);
  assert.notEqual(paletteSpriteImage(image,{...hero,inlay:two},layout),rendered);
  assert.equal(paletteSpriteImage(image,{...look,sourceSceneId:'locked'},layout),image);
  assert.equal(paletteSpriteImage(image,{...look,id:'wrong'},layout),image);
});

test('405 additional research rights grant original archive badges without equipping their source artwork', t=>{
  const pool=rights.filter(row=>row.archiveBadge);
  assert.equal(pool.length,405);
  const seen=new Set(),bits=new Set();
  for(const hero of heroes){
    for(const item of wardrobeInsignia(hero)){
      const award=pool.find(row=>row.id===item.right);
      assert.equal(award.actorId,hero.id);
      assert.equal(award.equippable,false);
      assert.equal(award.artApproved,false);
      assert.equal(award.inlayVersion,false);
      assert.ok(item.id && !seen.has(item.id));
      seen.add(item.id);
      bits.add(item.mark.join('-')+item.cloth);
      assert.equal(applyPlayerAppearance(hero,item.id,{},{}),hero);
      const inventory=grantWardrobeBoosterBonus([],award,pool);
      const wearer=applyPlayerAppearance(hero,item.id,{}, {inventory});
      assert.equal(wearer.inlay.key,'badge');
      assert.equal(wearer.inlay.right,award.id);
      assert.equal(applyPlayerAppearance(hero,award.id,{}, {inventory}),hero);
    }
  }
  assert.equal(bits.size,405);
  assert.equal(seen.size,405);
  assert.equal(rights.filter(row=>row.archiveBadge || row.inlayVersion).length,8053);
  assert.equal(pool.filter(row=>row.origin==='OFFICIAL').length,345);
  t.diagnostic('405 original badge and textile combinations, 345 documented rights and 60 personal projects');
});
