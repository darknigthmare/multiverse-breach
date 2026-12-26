import test,{before,after} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from './fixtures/ssrTestServer.mjs';
import {glassTactics,finishGlass} from '../src/game/stainedGlass.js';
import {absorbBattleItemDamage} from '../src/game/battleItemShield.js';

let server;
before(async()=>{server=await createServer({appType:'custom',logLevel:'silent',server:{middlewareMode:true}});});
after(async()=>{await server?.close();});

test('a local FPS pane shields the team once at launch, never PvP, and the report checks the actual party',async()=>{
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
});

test('both glass routes require two real move arrivals on every district battlefield',async()=>{
  const {EngineTactics}=await server.ssrLoadModule('/src/game/engineTactics.js');
  const {getUniverseTacticsBattlefield}=await server.ssrLoadModule('/src/game/tacticsBattlefields.js');
  const {interiorPlans}=await server.ssrLoadModule('/src/game/mosaicInteriorPlans.js');
  const worlds=Object.keys(interiorPlans);
  assert.equal(worlds.length,525);
  let measured=0,vertical=0;
  for(const world of worlds){
    const field=getUniverseTacticsBattlefield({universe:world,mode:'Tactics'},{allowDefault:true});
    const stage={isCustomBattle:true,universe:world,mode:'Tactics',tacticsBattlefieldId:field.id,
      difficulty:'Custom',customBattle:{singleRoster:true,opponentControl:'cpu'}};
    for(const path of ['dawn','dusk']){
      const hero={id:'a',name:'Pilot',universe:'Nexus de Convergence',stats:{hp:300,atk:20,def:0,spd:15},
        simple:{name:'Strike',type:'melee',dmg:1},secondary:{name:'Shot',type:'bullet',dmg:1,cd:3}};
      const foe={id:'test',name:'Pulse',hp:100,atk:10,def:0,spd:1,weapon:'laser'};
      const glass=glassTactics({world,path,mask:7,tier:0},stage,field);
      const engine=new EngineTactics(760,420,[hero,{...hero,id:'b'}],{monsters:[foe],bosses:[],customRoster:[foe]},
        {add(){}},()=>{},()=>{},{...stage,glass});
      const who=world+' / '+path;
      try{
        if(engine.verticalTerrain)vertical++;
        for(let index=0;index<2;index++){
          const meter=engine.glassMoves;
          assert.equal(meter.count,index,who);
          const cell=meter.cell;
          assert.ok(cell,who+' / turn '+index);
          assert.ok(cell.cost>0,who);
          const move=()=>engine.handleCellClick(cell.x,cell.y,cell.surfaceId);
          if(engine.verticalTerrain){
            assert.equal(engine.inspectGlassMove(cell.surfaceId,engine.turnSerial-1),false);
            assert.equal(engine.inspectGlassMove(cell.surfaceId,engine.turnSerial),true);
            assert.equal(engine.verticalTerrain.selectedSurfaceId,cell.surfaceId);
            assert.equal(meter.count,index);
          }
          engine.paused=true;assert.equal(move().handled,false);engine.paused=false;
          assert.equal(move().type,'move',who);
          if(engine.verticalTerrain){
            assert.equal(meter.count,index,who);
            for(let i=0;i<80&&meter.count===index;i++)engine.update();
          }
          assert.equal(meter.count,index+1,who);
          measured++;
          if(index===0){
            assert.equal(engine.getCombatSummary().glassSeal,undefined);
            engine.endActiveTurn();
            for(let i=0;i<60&&engine.actionPhase==='end';i++)engine.update();
          }
        }
        const summary=engine.getCombatSummary();
        assert.equal(summary.glassSeal,path,who);
        const run={...glass,party:2};
        assert.equal(finishGlass(run,'defeat',summary),null);
        assert.equal(finishGlass(run,'victory',{...summary,survivingHeroes:1}),null);
        assert.equal(finishGlass(run,'victory',summary)?.path,path,who);
      }finally{engine.dispose();}
    }
  }
  assert.equal(measured,2100);
  console.info(measured+' manual move arrivals, '+vertical+' runs on multi-level terrains');
});
