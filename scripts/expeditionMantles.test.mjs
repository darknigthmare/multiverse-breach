import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { originalWalk } from '../src/game/mosaicOriginalWalks.js';
import { expeditionMantles,mantleLayers,mantlePlacement,resolveMantle } from '../src/game/expeditionMantles.js';
import { mantlePixels,mantleColors } from '../src/game/mantlePixels.js';
import bindings from '../src/game/mantleBindings.json' with {type:'json'};
import { applyPlayerAppearance,wardrobeSelectionStatus,wardrobeInlays } from '../src/game/wardrobe.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { getHeroSpriteSheetSources } from '../src/game/spriteAssets.js';
import { SPRITE_PALETTES } from '../src/game/spritePalette.js';

const actors=[createPlayerHero(),...HEROES_DB];
const wearers=actors.filter(a=>originalWalk(a.universe));
const choices=wearers.flatMap(expeditionMantles);
test('the 24 original worlds get paired cuts and the host from their costume dossier',()=>{
  assert.equal(wearers.length,81);
  assert.equal(choices.length,162);
  assert.equal(new Set(choices.map(c=>c.id)).size,162);
  assert.equal(new Set(choices.map(c=>c.universe)).size,24);
  assert.equal(new Set(choices.map(c=>c.cut)).size,12);
  for(const a of actors){
    const pair=expeditionMantles(a);
    if(!originalWalk(a.universe)){
      assert.deepEqual(pair,[]);
      continue;
    }
    const [nexus,cross]=pair;
    assert.notEqual(nexus.cut,cross.cut);
    assert.equal(cross.host,wardrobeInlays(a)[1].host);
    assert.notEqual(cross.host,a.universe);
    assert.equal(resolveMantle({...a,universe:'other'},cross.id),null);
    assert.equal(resolveMantle(a,cross.id+'-unknown'),null);
    assert.equal(resolveMantle({...a,sourceSceneId:'locked'},nexus.id),null);
    assert.equal(resolveMantle({...a,sourceLocked:true},cross.id),null);
  }
});

test('each palette and animated piece survives the save cycle while stats and source locks hold',()=>{
  const knownHeroIds=actors.map(a=>a.id);
  for(const hero of wearers){
    const {id}=hero;
    const paletteId=SPRITE_PALETTES[0].id;
    for(const piece of expeditionMantles(hero)){
      const raw={heroSkins:{[id]:piece.id},heroPalettes:{[id]:paletteId},unlockedHeroes:[id]};
      const save=sanitizeSaveCore(JSON.parse(JSON.stringify(raw)),{knownHeroIds});
      const equipped=applyPlayerAppearance(hero,save.heroSkins[id],{}, {paletteId:save.heroPalettes[id]});
      assert.equal(equipped.spritePalette.id,paletteId);
      assert.equal(equipped.mantleId,piece.id);
      assert.equal(equipped.stats,hero.stats);
      assert.equal(equipped.special,hero.special);
      assert.equal(wardrobeSelectionStatus(hero,piece.id),'ANIMATED_MANTLE');
      assert.equal(applyPlayerAppearance(hero,piece.id,{}, {sourceLocked:true}),hero);
      assert.equal(applyPlayerAppearance(hero,null,{}),hero);
      const other=wearers.find(h=>h.id!==hero.id);
      assert.equal(applyPlayerAppearance(other,piece.id,{}),other);
    }
  }
});

test('162 unique paired alpha masks over four distinct frames with a full transparent border',()=>{
  const masks=new Set();
  for(const item of choices){
    const frames=new Set();
    let silhouette='';
    for(let i=0;i<4;i++){
      let frame='';
      for(const front of [false,true]){
        const cells=mantlePixels(item,i,front);
        assert.equal(cells.length,3584);
        assert.ok(cells.some(v=>v>4));
        assert.ok(cells.every((v,p)=>!v || (v<=8 && p>=64 && p<3520 && p%64!==0 && p%64!==63)),item.id);
        frame+=Buffer.from(cells).toString('latin1');
        silhouette+=Buffer.from(cells.map(v=>v?1:0)).toString('base64');
      }
      frames.add(frame);
    }
    assert.equal(frames.size,4,item.id);
    masks.add(silhouette);
    const colors=mantleColors(item);
    assert.ok(colors.slice(1).flat().every(v=>Number.isInteger(v)&&v>=0&&v<=255));
    assert.notDeepEqual(colors,mantleColors(item,SPRITE_PALETTES[0].colors));
  }
  assert.equal(masks.size,162);
});

test('attachment coverage and strict fallbacks for alternate sheets, invalid frames and knockouts',()=>{
  let pages=0,poses=0,eligible=0;
  for(const a of wearers){
    const actor={...a,mantleId:expeditionMantles(a)[0].id};
    const {bodies}=bindings[a.id];
    for(const context of ['nexus','rpg','melee','tactics']){
      assert.ok(bodies[getHeroSpriteSheetSources(a,context)[0]],a.id+'/'+context);
    }
    for(const [path,{width,height,columns,rows,anchors}] of Object.entries(bodies)){
      pages++;
      assert.equal(anchors.length,columns*rows);
      const first={col:0,row:0};
      assert.equal(mantlePlacement(actor,'/other',width,height,first),null);
      assert.equal(mantlePlacement(actor,path,width+1,height,first),null);
      assert.equal(mantlePlacement({...actor,state:'dead'},path,width,height,first),null);
      assert.equal(mantlePlacement(actor,path,width,height,{col:columns,row:0}),null);
      anchors.forEach((mount,i)=>{
        poses++;
        const p=mantlePlacement(actor,path,width,height,{col:i%columns,row:Math.floor(i/columns)});
        if(!mount)return assert.equal(p,null);
        eligible++;
        assert.ok(p.x>0&&p.x<width&&p.y>0&&p.y<height&&p.sx>0&&p.sy>0);
      });
    }
  }
  assert.deepEqual([pages,poses,eligible],[89,1592,1580]);
});

test('the game renderer reuses strips and paints opposite sides around the same anchor',()=>{
  const actor={...wearers[0],mantleId:choices[0].id};
  const [path,{width,height}]=Object.entries(bindings[actor.id].bodies)[0];
  const draws=[];
  let created=0;
  const ownerDocument={createElement(){created++;return {getContext:()=>({fillRect(){}})};}};
  const image={src:'https://test.example'+path,naturalWidth:width,naturalHeight:height,ownerDocument};
  const ctx={drawImage:(...args)=>draws.push(args)};
  for(const time of [0,11]){
    const layer=mantleLayers(ctx,actor,image,{row:0,col:0},time,12,15,-42,-37,.8);
    layer(false);
    layer(true);
  }
  assert.equal(created,1);
  assert.deepEqual(draws.map(d=>d[2]),[0,56,0,56]);
  assert.deepEqual(draws[0].slice(3),draws[1].slice(3));
  assert.notEqual(draws[0][1],draws[2][1]);
});
