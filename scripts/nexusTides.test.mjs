import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
import { NEXUS_TIDES } from '../src/game/nexusTides.js';
import { drawFieldOutfitAccent } from '../src/game/nexusFieldAccents.js';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { originalWalk } from '../src/game/mosaicOriginalWalks.js';
import { nexusOutfitFor } from '../src/game/nexusEditions.js';
import { applyPlayerAppearance, wardrobeSelectionStatus } from '../src/game/wardrobe.js';
import { getHeroSpriteSheetSources, getSpriteSheetLayout } from '../src/game/spriteAssets.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { getDisciplineCostumes } from '../src/game/disciplineSprites.js';
import { SPRITE_PALETTES } from '../src/game/spritePalette.js';
import { sentinelFor, resolveSentinel } from '../src/game/crewSentinel.js';
import { crewRows, drawCrewCell } from '../src/game/nexusStandInRenderer.js';
import { getQuarantinedCanonSprite } from '../src/game/runtimeSpriteQuarantine.js';

const actors=[createPlayerHero(),...HEROES_DB];
const knownHeroIds=actors.map(h=>h.id);
const attire=(hero,id)=>applyPlayerAppearance(hero,id,{}, {paletteId:SPRITE_PALETTES[0].id,level:99});

test('all 81 original wearers have a named outfit with dedicated art across 24 worlds',()=>{
  const roster=actors.filter(h=>originalWalk(h.universe));
  assert.equal(roster.length,81);
  assert.equal(new Set(roster.map(h=>h.universe)).size,24);
  assert.ok(roster.every(h=>nexusOutfitFor(h)));
  assert.equal(new Set(roster.map(h=>nexusOutfitFor(h).src)).size,81);
  assert.equal(actors.filter(h=>nexusOutfitFor(h)||getDisciplineCostumes(h).length).length,84);
});

test('nine independent SVG silhouettes with transparent margins, grounded boots and moving highlights',async()=>{
  assert.equal(NEXUS_TIDES.length,9);
  const silhouettes=new Set();
  for(const item of NEXUS_TIDES){
    const hero=actors.find(a=>a.id===item.heroId);
    assert.equal(nexusOutfitFor(hero),item);
    const raw=await readFile(new URL('../public'+item.src,import.meta.url));
    assert.doesNotMatch(raw.toString(),/<(?:image|script|foreignObject|use)\b|\bhref=|url\(/i);
    const {info,data}=await sharp(raw).extractChannel('alpha').raw().toBuffer({resolveWithObject:true});
    assert.deepEqual([info.width,info.height],[240,300]);
    const layout=getSpriteSheetLayout(item.src);
    assert.equal(layout.fieldOutfit,item);
    const mask=data.map(a=>Number(a>90));
    assert.ok(mask.indexOf(1)>=info.width);
    assert.equal(Math.floor(mask.lastIndexOf(1)/info.width),layout.baseline);
    for(let i=0;i<mask.length;i+=info.width)assert.equal(mask[i]+mask[i+info.width-1],0);
    silhouettes.add(mask.toString('base64'));
    const record=sanitizeSaveCore({heroSkins:{[hero.id]:item.id}},{knownHeroIds});
    const dressed=attire(hero,record.heroSkins[hero.id]);
    assert.equal(dressed.activeSkin.id,item.id);
    assert.equal(dressed.stats,hero.stats);
    assert.equal(dressed.special,hero.special);
    for(const mode of ['nexus','melee','auto'])assert.equal(getHeroSpriteSheetSources(dressed,mode)[0],item.src);
    assert.equal(attire({...hero,sourceLocked:true},item.id).activeSkin,hero.activeSkin);
    assert.equal(nexusOutfitFor({...hero,universe:'wrong'}),undefined);
    const render=(actor,t)=>{
      const points=[];
      const ctx={save(){},restore(){},globalAlpha:1,fillRect(x,y,w,h){
        assert.ok(x>=0 && x+w<=80 && y>=0 && y+h<=100);
        points.push([x,y]);
      }};
      drawFieldOutfitAccent(ctx,item,actor,t,0,0,80,100);
      return points;
    };
    assert.notDeepEqual(render(dressed,12),render(dressed,69));
    assert.deepEqual(render({...dressed,state:'dead'},35),[]);
  }
  assert.equal(silhouettes.size,9);
});

test('all 19 optional rescue suits follow their own quarantined agent and preserve gameplay and palette',()=>{
  const identities=new Set();
  for(const hero of actors){
    const item=sentinelFor(hero);
    if(!item)continue;
    identities.add(item.id);
    assert.equal(wardrobeSelectionStatus(hero,item.id),'CREW_SENTINEL');
    assert.equal(resolveSentinel({...hero,id:'other',sourceId:hero.id},item.id),null);
    assert.equal(resolveSentinel({...hero,universe:'other'},item.id),null);
    assert.equal(resolveSentinel({...hero,sourceSceneId:'locked'},item.id),null);
    assert.equal(resolveSentinel(hero,item.id+'x'),null);
    const saved=sanitizeSaveCore(JSON.parse(JSON.stringify({heroSkins:{[hero.id]:item.id}})),{knownHeroIds});
    const active=attire(hero,saved.heroSkins[hero.id]);
    assert.equal(getQuarantinedCanonSprite(active),getQuarantinedCanonSprite(hero));
    assert.equal(active.stats,hero.stats);
    assert.equal(active.special,hero.special);
    assert.equal(active.sentinelId,item.id);
    assert.equal(active.spritePalette.id,SPRITE_PALETTES[0].id);
    assert.equal(attire(hero,'default').sentinelId,undefined);
    for(const [state] of crewRows){
      const parts=id=>{
        const pixels=[];
        const ctx={save(){},restore(){},rotate(){},translate(){},scale(){},fillRect(...values){pixels.push(values);}};
        drawCrewCell(ctx,item.suit,null,state,0,'body',1,id);
        return pixels;
      };
      assert.notDeepEqual(parts(item.id),parts(null));
      assert.deepEqual(parts(item.id+'-foreign'),parts(null));
    }
  }
  assert.equal(identities.size,19);
});
