import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { getMosaicResidentCatalog, getMosaicResidentView, getMosaicStreetResidents } from '../src/game/mosaicResidents.js';
import { getMosaicCameraPosition, restoreMosaicLocation } from '../src/game/immersiveHubState.js';
import { getUniverseHubPlace } from '../src/game/mosaicUniversePlaces.js';

test('streets are local by default, without losing the right to invite owned visitors', () => {
  const owned = HEROES_DB.map(h => h.id);
  for (const universe of new Set(HEROES_DB.map(h => h.universe))) {
    const catalog = getMosaicResidentCatalog(HEROES_DB, owned, universe);
    const view = getMosaicResidentView(catalog);
    const neighbours = getMosaicStreetResidents(catalog,view,universe);
    assert.ok(neighbours.length > 0 && neighbours.every(h => h.universe === universe), universe);
    assert.equal(getMosaicStreetResidents(catalog,view,null),view.groupItems);
    const guest = catalog.find(h => h.universe !== universe);
    const roster = getMosaicStreetResidents(catalog,view,universe,guest.id);
    assert.ok(roster.length <= 17 && roster.includes(guest), universe);
    assert.ok(roster.filter(h => h !== guest).every(h => h.universe===universe));
    assert.deepEqual(getMosaicStreetResidents(catalog,view,universe,'retired'),neighbours);
    assert.equal(new Set(roster.map(h=>h.id)).size,roster.length);
  }
});

test('arrival framing shows the local skyline, the player and the return point in walking coordinates', () => {
  for (const universe of ['Halo', 'Resident Evil']) {
    const district={id:'town',universe,worldW:1920,worldH:1180,place:getUniverseHubPlace(universe),
      spawn:{x:820,y:760}};
    for (const width of [306,1056,1496]) {
      const viewport={width,height:664};
      const {x,y}=getMosaicCameraPosition(district.spawn,district,viewport);
      assert.ok(y<350 && y+viewport.height>934);
      assert.ok(x<820 && x+width>820);
      const old={districtId:'town',player:{x:820,y:760,facing:-1}};
      const back=restoreMosaicLocation(old,{town:district},viewport);
      assert.deepEqual(back.camera,{x,y});
      assert.deepEqual(back.player,old.player);
    }
  }
});
