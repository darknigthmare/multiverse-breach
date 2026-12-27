import test from 'node:test';
import assert from 'node:assert/strict';
import {getKartUniverseTracks} from '../../src/game/kart/kartTracks.js';
import {buildLandmarkMesh} from '../../src/game/kart/kartEnvironment3D.js';
import {panoramaScale,projectPanorama} from '../../src/game/kart/kartPanorama.js';
import {vesselRole} from '../../src/game/kart/kartVessels.js';
import {propFrame} from '../../src/game/kart/kartPropSprite.js';

const tracks=Object.values(getKartUniverseTracks());
test('The 29 long landmarks use the local activity, a bounded 3D model and transparent 2D views',()=>{
  const models=[];
  for(const t of tracks)for(const l of t.environment.landmarks){
    if(!['ship','frigate'].includes(l.kind))continue;
    const before=JSON.stringify(l);
    const role=vesselRole(t.universe,l.kind);
    assert.ok(role,l.label);
    const mesh=buildLandmarkMesh(l,t.universe);
    assert.equal(JSON.stringify(l),before);
    assert.ok(mesh.positions.length>=90 && mesh.positions.length<19000,role);
    for(let i=0;i<mesh.positions.length;i+=3){
      const [x,y,z]=mesh.positions.slice(i,i+3);
      assert.ok(Math.abs(x)<=l.width*.5+.0001 && Math.abs(z)<=l.depth*.5+.0001,role);
      assert.ok(y>=-.0001&&y<=l.height+.0001,role);
      assert.ok(Math.abs(Math.hypot(...mesh.normals.slice(i,i+3))-1)<.00001);
    }
    const a=propFrame(mesh,96,-.55),b=propFrame(mesh,96,1.02);
    assert.ok(a.aspect>0&&Number.isFinite(a.aspect));
    assert.notDeepEqual(a.rgba,b.rgba);
    let count=0;
    for(let k=3;k<a.rgba.length;k+=4){
      if(a.rgba[k]){
        count++;
        const x=(k>>2)%96,y=Math.floor(k/384);
        assert.ok(x>=2&&x<94&&y>=2&&y<94,role);
      }
    }
    assert.ok(count>800,role);
    models.push(role);
  }
  assert.equal(models.length,29);
  assert.equal(vesselRole('The Crownless Sea','ship'),'tall');
  assert.equal(vesselRole('The Crownless Sea','frigate'),'wreck');
  assert.equal(vesselRole('Kemet: The Devoured Sun','ship'),'solar');
  assert.equal(vesselRole('The Aether Crown','frigate'),'leviathan');
  assert.equal(vesselRole('The Crownless Sea','tower'),null);
  assert.equal(vesselRole('constructor','ship'),null);
  assert.ok(new Set(models).size>=18);
});
test('A higher resolution panorama preserves the horizon height and both sides of the wrap',()=>{
  assert.equal(panoramaScale(2048,1024),0);
  assert.equal(panoramaScale(480,8192),1);
  assert.equal(panoramaScale(1080,2048),1);
  assert.equal(panoramaScale(1080,4096),2);
  assert.equal(panoramaScale(1920,8192),4);
  const slices=scale=>{
    const list=[];
    projectPanorama({save(){},restore(){},drawImage(img,x,y,w,h,...rect){
      assert.ok(x+w<=img.width+.01 && x>=0 && h===img.height);
      list.push([x/scale,w/scale,...rect]);
    }},{width:2048*scale,height:256*scale},Math.PI-.03,960,180);
    return list;
  };
  assert.equal(slices(1).length,2);
  for(const n of [2,4])assert.deepEqual(slices(n),slices(1));
});
