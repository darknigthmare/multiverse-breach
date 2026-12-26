import assert from 'node:assert/strict';

// Only the W17 kitten postdates the R14 roster. Verify the four complete
// entitlement IDs and their owner before isolating earlier release snapshots.
// Retain the live row references for pool membership and delivery assertions.
const actorId='tail_concerto_red_vest_kitten';
const actorKey='["Tail Concerto","id:tail_concerto_red_vest_kitten"]';
const collections=['convergence','expedition','nocturne','commando'];
export function throughR14(catalogue){
  const kitten=catalogue.filter(row=>row.actorId===actorId);
  assert.deepEqual(kitten.map(row=>row.id),collections.map(key=>
    'wardrobe-v1:'+encodeURIComponent(actorKey)+':original-'+key));
  for(const [index,row] of kitten.entries()){
    assert.equal(row.actorKey,actorKey);
    assert.equal(row.actorKind,'enemy');
    assert.equal(row.universe,'Tail Concerto');
    assert.equal(row.origin,'ORIGINAL');
    assert.equal(row.collection,collections[index]);
    assert.equal(row.equippable,false);
    assert.equal(row.artApproved,false);
  }
  assert.equal(catalogue.length,20157);
  return catalogue.filter(row=>row.actorId!==actorId);
}
