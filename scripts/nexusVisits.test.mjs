import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { applyPlayerAppearance } from '../src/game/wardrobe.js';
import { NEXUS_FIRST, NEXUS_VISITS, nexusOutfitsFor, resolveNexusOutfit } from '../src/game/nexusEditions.js';
import { getHeroSpriteSheetSources, getSpriteSheetLayout } from '../src/game/spriteAssets.js';
import { firstOutfitFit } from '../src/game/fieldTailoring.js';
import { firstPlatePose } from '../src/game/nexusFirstMotion.js';
import { patrolSvg } from '../src/game/nexusPatrolArt.js';
import { dossiers } from './bibleCostumes/dossiers.mjs';

const actors = [createPlayerHero(), ...HEROES_DB];

test('the 81 original costumes retain registered joints, bodies and their slots', () => {
  assert.equal(NEXUS_FIRST.length, 81);
  assert.equal(NEXUS_FIRST.filter(item=>item.fieldPose).length, 59);
  for(const item of NEXUS_FIRST){
    const hero = actors.find(actor=>actor.id===item.heroId);
    const [first,second,guest] = nexusOutfitsFor(hero);
    assert.equal(first, item);
    assert.equal(getSpriteSheetLayout(item.src).firstOutfit,item);
    assert.equal(firstOutfitFit[hero.id].length,5);
    assert.equal(new Set([first.id,second.id,guest.id]).size,3);
    if(item.fieldPose) continue;
    const steps=[];
    let depth=0;
    const ctx = { save(){depth++;},restore(){depth--;},translate(){},rotate(t){steps.push(t);},
      beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){},drawImage(){} };
    const [w,h]=item.scene?[480,720]:[240,300];
    firstPlatePose(ctx,{},1,2,firstOutfitFit[hero.id],w,h);
    assert.equal(depth,0);
    assert.ok(new Set(steps).size>=4);
    assert.ok(steps.every(Number.isFinite));
  }
});

test('each crossing follows the wearer’s workshop, with a unique story and independent silhouette', async () => {
  const motifs = new Map(dossiers().map(row=>[row.id,row]));
  assert.equal(NEXUS_VISITS.length, 81);
  assert.equal(new Set(NEXUS_VISITS.map(item=>item.host)).size,22);
  for(const locale of ['fr','en'])assert.equal(new Set(NEXUS_VISITS.map(item=>item.story[locale])).size,81);
  const masks=new Set();
  for(const item of NEXUS_VISITS){
    const hero=actors.find(actor=>actor.id===item.heroId);
    const [,second,guest]=nexusOutfitsFor(hero);
    const {host,title}=motifs.get(hero.id);
    assert.equal(guest,item);
    assert.equal(item.host,host);
    assert.ok(item.name.fr.startsWith(title));
    assert.notEqual(host,hero.universe);
    assert.notEqual(item.patrol.cut,second.patrol.cut);
    assert.notEqual(item.patrol.back,second.patrol.back);
    const dressed=applyPlayerAppearance(hero,item.id,{});
    assert.equal(dressed.nexusOutfitId,item.id);
    assert.equal(dressed.stats,hero.stats);
    assert.equal(dressed.special,hero.special);
    assert.equal(applyPlayerAppearance(hero,item.id,{}, {sourceLocked:true}),hero);
    assert.equal(resolveNexusOutfit({...hero,universe:host},item.id),null);
    for(const mode of ['nexus','melee','auto'])assert.equal(getHeroSpriteSheetSources(dressed,mode)[0],item.src);
    const raw=await readFile(new URL('../public'+item.src,import.meta.url));
    assert.equal(raw.toString(),patrolSvg(item.patrol,0,0));
    const mask=(await sharp(raw).extractChannel('alpha').raw().toBuffer()).map(x=>Number(x>90));
    assert.equal(Math.floor(mask.lastIndexOf(1)/240),292);
    masks.add(mask.toString('base64'));
  }
  assert.equal(masks.size,81);
});
