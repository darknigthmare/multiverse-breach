import subprocess
from pathlib import Path

root = Path(__file__).resolve().parents[2]

def build_race_fixture():
    return subprocess.check_output(['node', '--input-type=module', '-e', """
  import { build } from 'vite';
  const id = process.cwd()+'/lighting-fixture.js';
  const source = `
    import {EngineRace} from '/src/game/engineRace.js';
    import {equipCircuit} from '/src/game/kart/kartQuarter.js';
    import {KartRenderer3D} from '/src/game/kart/kartRenderer3D.js';
    import * as courseArt from '/scripts/bibleCite/courseProps.js';
    import {frontageAtlas,frontageMaps} from '/src/game/kart/kartFrontageArt.js';
    import {buildLandmarkMesh} from '/src/game/kart/kartEnvironment3D.js';
    import {propFrame,roadsideSprite} from '/src/game/kart/kartPropSprite.js';
    import {vesselRole} from '/src/game/kart/kartVessels.js';
    import {originalHorizons} from '/src/game/originalHorizons.js';
    import {paintRacePanorama} from '/src/game/kart/kartPanorama.js';
    import {getKartUniverseTracks,getKartTrackEnvironment,getKartUniverseTrackId} from '/src/game/kart/kartTracks.js';
    import {getKartForHero} from '/src/game/kart/kartRoster.js';
    import {crossingSuits} from '/src/game/crossingSuits.js';
    import {applyDriverPalettes} from '/src/game/kart/kartDriverPalette.js';
    import {loadingSuit,seatedDriver} from '/src/game/kart/kartDriverSeat.js';
    import {KART_ROSTER} from '/src/game/kart/kartRoster.js';
    globalThis.Fixture={KART_ROSTER,loadingSuit,seatedDriver,equipCircuit,courseArt,frontageAtlas,frontageMaps,propFrame,roadsideSprite,buildLandmarkMesh,vesselRole,originalHorizons,paintRacePanorama,getKartUniverseTracks,getKartTrackEnvironment,getKartForHero,EngineRace,KartRenderer3D,getKartUniverseTrackId,crossingSuits,applyDriverPalettes};`;
  const result = await build({configFile:false,base:'/',publicDir:false,logLevel:'error',plugins:[{
    name:id, resolveId: key=>key===id?id:null, load:key=>key===id?source:null
  }],build:{write:false,assetsInlineLimit:0,rolldownOptions:{input:id,output:{format:'es'}}}});
  process.stdout.write(result.output.find(chunk=>chunk.isEntry).code);
"""], cwd=root, text=True)
