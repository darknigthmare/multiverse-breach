import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from './fixtures/ssrTestServer.mjs';
import {glassTactics,finishGlass} from '../src/game/stainedGlass.js';
import {absorbBattleItemDamage} from '../src/game/battleItemShield.js';

test('a local FPS pane shields the team once at launch, never PvP, and the report checks the actual party',async()=>{
  const server=await createServer({appType:'custom',logLevel:'silent',server:{middlewareMode:true}});
  try{
    const {EngineTactics}=await server.ssrLoadModule('/src/game/engineTactics.js');
    const {getUniverseTacticsBattlefield}=await server.ssrLoadModule('/src/game/tacticsBattlefields.js');
    for(const world of ['Nexus de Convergence','Neon Requiem','Halo']){
      const field=getUniverseTacticsBattlefield({universe:world,mode:'Tactics'},{allowDefault:true});
      const stage={isCustomBattle:true,universe:world,mode:'Tactics',tacticsBattlefieldId:field.id,
        difficulty:'Custom',customBattle:{singleRoster:true,opponentControl:'cpu'}};
      const ready=glassTactics({world,mask:2,tier:1,supports:true},stage,field);
      assert.equal(ready.support,20);
      for(const cpu of [true,false]){
        const hero={id:'a',name:'Pilot',universe:'Nexus de Convergence',stats:{hp:120,atk:20,def:0,spd:15},
          simple:{name:'Strike',type:'melee',dmg:1},secondary:{name:'Shot',type:'bullet',dmg:1,cd:3}};
        const foe={id:'test',name:'Pulse',hp:100,atk:10,def:0,spd:1,weapon:'laser'};
        const engine=new EngineTactics(760,420,[hero,{...hero,id:'b'}],{monsters:[foe],bosses:[],customRoster:[foe]},
          {add(){}},()=>{},()=>{},{...stage,glass:ready,customBattle:{singleRoster:true,opponentControl:cpu?'cpu':'p2'}});
        try{
          assert.equal(engine.heroes.length,2);
          for(const h of engine.heroes){
            assert.equal(absorbBattleItemDamage(h,25),cpu?5:25);
            assert.equal(absorbBattleItemDamage(h,25),25);
          }
          if(cpu){
            const run={...ready,party:engine.heroes.length};
            assert.equal(finishGlass(run,'victory',engine.getCombatSummary())?.world,world);
            engine.heroes[0].currentHp=0;
            assert.equal(finishGlass(run,'victory',engine.getCombatSummary()),null);
          }
        }finally{engine.dispose();}
      }
    }
  }finally{await server.close();}
});
