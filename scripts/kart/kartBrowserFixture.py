import subprocess
from pathlib import Path

root = Path(__file__).resolve().parents[2]

def build_race_fixture():
    return subprocess.check_output(['node', '--input-type=module', '-e', """
  import { build } from 'vite';
  const id = process.cwd()+'/lighting-fixture.js';
  const source = `
    import {EngineRace} from '/src/game/engineRace.js';
    import {KartRenderer3D} from '/src/game/kart/kartRenderer3D.js';
    import {getKartUniverseTrackId} from '/src/game/kart/kartTracks.js'; globalThis.Fixture={EngineRace,KartRenderer3D,getKartUniverseTrackId};`;
  const result = await build({configFile:false,base:'/',publicDir:false,logLevel:'error',plugins:[{
    name:id, resolveId: key=>key===id?id:null, load:key=>key===id?source:null
  }],build:{write:false,assetsInlineLimit:0,rolldownOptions:{input:id,output:{format:'es'}}}});
  process.stdout.write(result.output.find(chunk=>chunk.isEntry).code);
"""], cwd=root, text=True)
