import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import bindings from '../src/game/mantleBindings.json' with {type:'json'};
import { fieldUniforms, expeditionMantles, mantlePlacement, resolveUniform } from '../src/game/expeditionMantles.js';
import { nexusOutfitFor } from '../src/game/nexusEditions.js';
import { getDisciplineCostumes } from '../src/game/disciplineSprites.js';
import { getHeroSpriteSheetSources } from '../src/game/spriteAssets.js';
import { applyPlayerAppearance, wardrobeSelectionStatus, wardrobeAccessories } from '../src/game/wardrobe.js';
import { writeNexusGear } from '../src/game/wardrobeAccessories.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { SPRITE_PALETTES } from '../src/game/spritePalette.js';
import { firstPlatePose } from '../src/game/nexusFirstMotion.js';
import { firstOutfitFit } from '../src/game/fieldTailoring.js';

const actors=[createPlayerHero(),...HEROES_DB];
const wearers=actors.filter(hero=>fieldUniforms(hero).length);

test('the 40 clothing and equipment patterns are reserved for the 1,828 wearers without a complete wardrobe body',()=>{
  const models=wearers.flatMap(hero=>fieldUniforms(hero));
  assert.equal(wearers.length,1828);
  assert.equal(new Set(models.map(item=>item.id)).size,3656);
  assert.equal(new Set(models.map(item=>item.index)).size,40);
  assert.equal(new Set(models.map(item=>item.universe)).size,500);
  assert.equal(new Set(models.map(item=>item.symbol)).size,15);
  const local=models.filter(item=>!item.guest);
  assert.equal(local.filter(item=>item.crew).length,19);
  assert.equal(local.filter(item=>!item.crew&&item.type<4).length,1423);
  assert.equal(local.filter(item=>!item.crew&&item.type===4).length,44);
  assert.equal(local.filter(item=>!item.crew&&item.type>4).length,342);
  for(const hero of actors){
    const choices=fieldUniforms(hero);
    if(nexusOutfitFor(hero)||getDisciplineCostumes(hero).length){
      assert.equal(choices.length,0);
      continue;
    }
    const [home,guest]=choices;
    assert.notEqual(home.index,guest.index);
    assert.equal(guest.host,expeditionMantles(hero)[1].host);
    assert.notEqual(guest.host,hero.universe);
    assert.equal(resolveUniform({...hero,universe:'wrong'},home.id),null);
    assert.equal(resolveUniform({...hero,sourceSceneId:'locked'},home.id),null);
    assert.equal(resolveUniform({...hero,sourceLocked:true},home.id),null);
    assert.equal(resolveUniform(hero,guest.id+':swap'),null);
  }
});

test('both designs survive the existing save envelope and retain gameplay, native sprite, colour and optional independent accessories',()=>{
  const knownHeroIds=actors.map(hero=>hero.id);
  for(const hero of wearers){
    const id=hero.id;
    for(const choice of fieldUniforms(hero)){
      const beacon=wardrobeAccessories(hero)[0].id;
      const key=writeNexusGear(hero,{outfit:choice.id,beacon,wake:null});
      const saved=sanitizeSaveCore({heroSkins:{[id]:key},unlockedHeroes:[id]}, {knownHeroIds});
      const dressed=applyPlayerAppearance(hero,saved.heroSkins[id],{}, {paletteId:SPRITE_PALETTES[0].id});
      assert.equal(dressed.mantleId,choice.id,id);
      assert.equal(dressed.nexusGear.beacon.id,beacon);
      assert.equal(dressed.stats,hero.stats);
      assert.equal(dressed.special,hero.special);
      assert.equal(dressed.spritePalette.id,SPRITE_PALETTES[0].id);
      assert.equal(wardrobeSelectionStatus(hero,key),'ADAPTED_UNIFORM');
      assert.equal(applyPlayerAppearance(hero,key,{}, {sourceLocked:true}),hero);
      assert.deepEqual(getHeroSpriteSheetSources(dressed,'nexus'),getHeroSpriteSheetSources(hero,'nexus'));
    }
  }
});

test('approved body registrations follow the exact pose, never an unknown page or missing socket',()=>{
  let cells=0,registered=0;
  for(const hero of wearers){
    const [item]=fieldUniforms(hero);
    if(item.crew)continue;
    const dressed={...hero,mantleId:item.id};
    const pages=bindings[hero.id].bodies;
    const origin=pages[getHeroSpriteSheetSources(hero,'nexus')[0]];
    assert.ok(origin?.anchors[0],hero.id);
    for(const [path,{width,height,columns,anchors}] of Object.entries(pages)){
      anchors.forEach((mount,index)=>{
        cells++;
        const frame={row:Math.floor(index/columns),col:index%columns};
        const socket=mantlePlacement(dressed,path,width,height,frame);
        if(!mount){assert.equal(socket,null);return;}
        registered++;
        assert.equal(socket.piece,item);
        assert.ok(socket.sx>0&&socket.sy>0);
        assert.equal(mantlePlacement(dressed,path,width+1,height,frame),null);
      });
    }
  }
  assert.equal(cells,53768);
  assert.equal(registered,53552);
});

test('the rear boot takes the load during the left stride, with a knee turn independent of the hip',()=>{
  for(const [id,offset] of [['arca_mirelle',9],['seraphine_meridius',7],['arca_bastion',3]]){
    const pivots=[],points=[];
    const ctx={save(){},restore(){},translate(...xy){points.push(xy);},rotate(t){pivots.push(t);},
      beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){},drawImage(){}};
    firstPlatePose(ctx,{},1,5,firstOutfitFit[id],480,720,null,id);
    assert.ok(points.some(([x,y])=>x===0&&y===offset));
    assert.ok(pivots.includes(-.45)&&pivots.includes(.13));
  }
});

test('the offline cutting table uses the same roles, cloth, host and crew attachments as the live game', async()=>{
  const {readFile}=await import('node:fs/promises');
  const {uniformDesign}=await import('../src/game/nexusUniformArt.js');
  const html=await readFile(new URL('../docs/bible/costumes.html',import.meta.url),'utf8');
  const {mantles,tailors}=JSON.parse(html.match(/id="samples">(.+?)<\/script>/s)[1]);
  const records=JSON.parse(html.match(/id="data">(.+?)<\/script>/s)[1]);
  assert.equal(Object.keys(tailors).length,1828);
  const items=new Map(records.map(row=>[row.id,row]));
  for(const hero of wearers){
    const row=items.get(hero.id);
    const [role,crew]=tailors[hero.id];
    const expected=fieldUniforms(hero);
    for(const choice of expected){
      const exported=uniformDesign(row,mantles[hero.id],role,crew??undefined,choice.guest);
      assert.deepEqual(exported,choice);
    }
  }
});

// The full atlas archive may be external to a sparse checkout. Use the same
// public root as buildMantleBindings.mjs to audit every unregistered cell.
test('all 216 unregistered uniform cells are entirely transparent',async t=>{
  const {createHash}=await import('node:crypto');
  const {existsSync,readFileSync}=await import('node:fs');
  const {default:sharp}=await import('sharp');
  const {getSpriteSheetLayout}=await import('../src/game/spriteAssets.js');
  const root=process.env.MANTLE_PUBLIC_DIR||'public';
  const pages=wearers.flatMap(hero=>Object.entries(bindings[hero.id].bodies))
    .filter(([,page])=>page.anchors.includes(null));
  assert.equal(pages.length,19);
  if(!process.env.MANTLE_PUBLIC_DIR && pages.every(([path])=>!existsSync(root+path))){
    t.skip('Set MANTLE_PUBLIC_DIR to the full public archive to inspect alpha.');
    return;
  }
  let empty=0;
  for(const [path,page] of pages){
    const raw=readFileSync(root+path);
    assert.equal(createHash('sha256').update(raw).digest('hex'),page.sha256);
    const alpha=await sharp(raw).extractChannel('alpha').raw().toBuffer();
    const layout=getSpriteSheetLayout(path);
    const w=page.width/page.columns,h=page.height/page.rows;
    page.anchors.forEach((mount,i)=>{
      if(mount)return;
      const row=Math.floor(i/page.columns),col=i%page.columns;
      const band=layout.rowBands?.[row];
      const y0=Math.floor(band?.top??row*h),y1=Math.ceil(band?.bottom??(row+1)*h);
      let maximum=0;
      for(let y=y0;y<y1;y++)for(let x=Math.floor(col*w);x<Math.ceil((col+1)*w);x++){
        maximum=Math.max(maximum,alpha[y*page.width+x]);
      }
      assert.equal(maximum,0,path+' cell '+i);
      empty++;
    });
  }
  assert.equal(empty,216);
});
