import React,{useEffect,useLayoutEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import KartPilotStudio from '../../src/components/KartPilotStudio.jsx';
import KartSchool from '../../src/components/KartSchool.jsx';
import {getKartUniverseTracks,getKartTrackEnvironment} from '../../src/game/kart/kartTracks.js';
import {KART_ROSTER} from '../../src/game/kart/kartRoster.js';
import {crossingSuits,crossingFittings} from '../../src/game/crossingSuits.js';
import {paintRacePanorama,horizonWidth,horizonHeight} from '../../src/game/kart/kartPanorama.js';
import {makePassages} from '../../src/game/kart/kartPassages.js';
import {districtHorizon} from '../../src/game/architecturalHorizons.js';
import {qualityModes,skyModes} from '../../src/game/graphicsProfile.js';
import {routeLink} from './guideRoute.js';
import CourseWorkshop from './CourseWorkshop.jsx';
import './schoolGuide.css';

const tracks=Object.values(getKartUniverseTracks()).sort((a,b)=>a.universe<b.universe?-1:1);
const pilots=KART_ROSTER.filter(car=>Object.hasOwn(crossingFittings,car.heroId)).flatMap(car=>
  [...crossingSuits({id:car.heroId,universe:car.universe}).map(suit=>({...car,crossingDriver:suit.id,
    gear:suit.id,suit:suit.guest?'cross':'home',guest:suit.guest})),
  {...car,gear:'racing:'+car.heroId,suit:'race',gridSuit:'race',
    driverSprite:{identity:car.heroId,sources:[],candidates:[]}}]);
const address=new URLSearchParams(location.search);
const first=tracks.find(t=>t.universe===address.get('world'))||
  tracks.find(t=>t.universe==='Nexus de Convergence')||tracks[0];
const wanted=['race','cross'].includes(address.get('suit'))?address.get('suit'):'home';
const firstPilot=pilots.find(p=>p.heroId===address.get('driver')&&p.suit===wanted)||
  pilots.find(p=>p.universe===first.universe)||pilots[0];
const fold=x=>x.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
const fields=tracks.map(t=>{
  const [a,b]=makePassages(t).gates;
  return fold([t.universe,t.name.fr,t.name.en,...a.name,...b.name].join(' '));
});
const camera=address.get('view')==='2d'?'2d':'chase';

function save(blob,filename){
  const anchor=document.createElement('a');
  const url=URL.createObjectURL(blob);
  anchor.href=url;anchor.download=filename;
  anchor.click();setTimeout(()=>URL.revokeObjectURL(url),4000);
}
function download(track,layer){
  const name=districtHorizon(track.universe).key;
  if(layer==='plan'){
    const {id,universe,roadWidth,waypoints,start}=track;
    const {gates}=makePassages(track);
    const plan={id,universe,roadWidth,waypoints,start,gates,space:[960,540],panorama:[horizonWidth,horizonHeight]};
    save(new Blob([JSON.stringify(plan,null,2)],{type:'application/json'}),name+'-plan.json');
  }else{
    const c=document.createElement('canvas');
    c.width=horizonWidth;c.height=horizonHeight;
    paintRacePanorama(c.getContext('2d'),track,getKartTrackEnvironment(track),layer);
    c.toBlob(blob=>{if(blob)save(blob,name+'-'+layer+'.png');});
  }
}

export function Guide(){
  const [track,setTrack]=useState(first),[pilot,setPilot]=useState(firstPilot),[q,setQ]=useState('');
  const [lang,setLang]=useState(address.get('lang')==='en'?'en':'fr');
  const [layer,setLayer]=useState('all'),[fx,setFx]=useState(0),[weather,setWeather]=useState(true);
  const [quarters,setQuarters]=useState(address.get('quarters')!=='0');
  const [coachwork,setCoachwork]=useState(address.get('coachwork')!=='0');
  const [sky,setSky]=useState('cycle'),[profile,setProfile]=useState('auto'),[smooth,setSmooth]=useState(true);
  const t=(fr,en)=>lang==='fr'?fr:en;
  const tokens=fold(q).split(/\s+/);
  const options=tracks.filter((_,k)=>tokens.every(s=>fields[k].includes(s)));
  const world=encodeURIComponent(track.universe),suffix='&lang='+lang;
  const selection={world:track.universe,lang,driver:pilot.heroId,suit:pilot.guest?'cross':'home'};
  const revision=[sky,profile,weather,fx,smooth].join('/');
  useLayoutEffect(()=>{
    Object.assign(document.documentElement.dataset,{
      gameEffects:String(fx),gameQuality:profile,gameSky:sky,gameWeather:weather?'1':'0',gameEdges:smooth?'1':'0'
    });
  },[fx,profile,sky,weather,smooth]);
  useEffect(()=>{
    document.documentElement.lang=lang;
    document.title=track.universe+' · '+(lang==='fr'?'École de précision':'Precision school');
    const url=new URL(location.href);
    url.searchParams.set('lang',lang);url.searchParams.set('world',track.universe);
    url.searchParams.set('driver',pilot.heroId);
    url.searchParams.set('suit',pilot.suit);
    for(const [key,value] of Object.entries({quarters,coachwork})){
      if(value)url.searchParams.delete(key);else url.searchParams.set(key,'0');
    }
    try{history.replaceState(null,'',url);}catch{/* Local viewer with a fixed address. */}
  },[lang,track,pilot,quarters,coachwork]);
  return <div id="school-book">
    <nav>
      <a href={routeLink('index',selection,'#escale')}>{t('Sommaire','Contents')}</a>
      <a href={'terrains.html?lang='+lang+'#'+world}>{t('Carte du circuit','Circuit map')}</a>
      <a href={routeLink('belvederes',selection)}>{t('Belvédère','Lookout')}</a>
      <a href={'garage.html?world='+encodeURIComponent(pilot.universe)+suffix}>{t('Garage','Garage')}</a>
      <button onClick={()=>setLang(t('en','fr'))}>{t('English','Français')}</button>
    </nav>
    <div className="book-config">
      <label>{t('Chercher','Search')} · {options.length} / {tracks.length}
        <input type="search" value={q} placeholder={t('Monde ou ouvrage','World or structure')} onChange={event=>{
          const query=event.target.value;setQ(query);
          const parts=fold(query).split(/\s+/);
          const k=fields.findIndex(field=>parts.every(word=>field.includes(word)));
          if(query&&k>=0)setTrack(tracks[k]);
        }}/>
      </label>
      <label>{t('Circuit','Course')}
        <select id="school-course" disabled={!options.length} value={track.id}
          onChange={e=>setTrack(tracks.find(t=>t.id===e.target.value))}>
          {options.map(t=><option key={t.id} value={t.id}>{t.universe} · {t.name[lang]}</option>)}
        </select>
      </label>
      <label>{t('Pilote et tenue','Driver and suit')}
        <select id="school-gear" value={pilot.gear} onChange={e=>setPilot(pilots.find(p=>p.gear===e.target.value))}>
          {pilots.map(p=><option key={p.gear} value={p.gear}>{p.name} · {p.suit==='race'?t('Course 3D','3D racing'):p.guest?t('Croisée','Crossover'):'Nexus'}</option>)}
        </select>
      </label>
    </div>
    {!options.length?<p role="status">{t('Aucun circuit trouvé. Efface la recherche pour revoir la liste.',
      'No circuits found. Clear the search to restore the list.')}</p>:
      <KartSchool key={track.id+pilot.gear} track={track} spec={pilot} lang={lang}
        camera={camera} revision={revision} quarters={quarters} coachwork={coachwork}/>}
    <details>
      <summary>{t('Rendu et atmosphère','Scene and atmosphere')}</summary>
      <div className="book-config">
        <button id="fx-all" aria-pressed={fx===15} onClick={()=>setFx(fx===15?0:15)}>{fx===15?
          t('Revenir au rendu standard','Use standard rendering'):t('Activer tous les effets','Enable all effects')}</button>
        <label>{t('Heure du ciel','Time of day')}
          <select id="sky" value={sky} onChange={e=>setSky(e.target.value)}>
            {skyModes.map((s,k)=><option key={s} value={s}>{t(['Cycle','Jour','Crépuscule','Nuit','Aube'][k],
              ['Cycle','Day','Dusk','Night','Dawn'][k])}</option>)}
          </select>
        </label>
        <label>{t('Performances','Performance')}
          <select id="profile" value={profile} onChange={e=>setProfile(e.target.value)}>
            {qualityModes.map((p,k)=><option value={p} key={p}>{t(['Auto','Qualité','Équilibré','Rapide'][k],
              ['Auto','Quality','Balanced','Fast'][k])}</option>)}
          </select>
        </label>
      </div>
      <div className="book-settings">
        {[[1,'Relief','Surfaces'],[2,'Reflets','Reflections'],[4,'Atmosphère','Atmosphere'],[8,'Halo lumineux','Bloom']]
          .map(([n,fr,en])=><button key={n} aria-pressed={!!(fx&n)} onClick={()=>setFx(fx^n)}>{t(fr,en)}</button>)}
        <button aria-pressed={weather} onClick={()=>setWeather(!weather)}>{t('Météo','Weather')}</button>
        <button aria-pressed={smooth} onClick={()=>setSmooth(!smooth)}>{t('Anticrénelage','Smoothing')}</button>
        <button id="school-quarters" aria-pressed={quarters} onClick={()=>setQuarters(!quarters)}>{t('Quartiers et ouvrages','Districts and structures')}</button>
        <button id="school-coachwork" aria-pressed={coachwork} onClick={()=>setCoachwork(!coachwork)}>{t('Carrosseries en relief','Sculpted bodywork')}</button>
      </div>
      <p>{t('En 2D, active Atmosphère pour voir le ciel et la météo. Les profils règlent la résolution dans les deux vues. L’anticrénelage s’applique en 3D. La réduction des animations de ton appareil suspend les particules et le cycle solaire.',
        'In 2D, enable Atmosphere for sky and weather. Profiles adjust resolution in both views. Edge smoothing applies in 3D. Reduced motion on your device freezes particles and the solar clock.')}</p>
    </details>
    <CourseWorkshop lang={lang} track={track} save={save}/>
    <details id="combinaison" open={location.hash==='#combinaison'||undefined}>
      <summary>{t('Pilote au volant · 8 vues et 9 postures','Seated driver · 8 views and 9 poses')}</summary>
      <KartPilotStudio guide spec={pilot} lang={lang}/>
      <p>{pilot.suit==='race'?t('Cellules de 192 × 192 px, siège en (96, 132). Superpose les quatre calques visibles dans n’importe quel ordre ou coche Pièce entière pour conserver les zones masquées.',
        '192 × 192 px cells, seat at (96, 132). Stack four visible layers in any order or check Whole part to keep occluded areas.'):t('Cellules de 176 × 164 px. Superpose le buste, le casque puis le premier plan. Aligne le siège sur le point (88, 153).',
        'Each cell is 176 × 164 px. Stack torso, helmet and foreground. Align the seat to (88, 153).')}</p>
    </details>
    <details>
      <summary>{t('Panorama à 360° et plan du circuit','360° panorama and circuit plan')}</summary>
      <div className="book-settings">
        <select id="race-layer" value={layer} aria-label={t('Calque','Layer')} onChange={e=>setLayer(e.target.value)}>
          {['all','clouds','beacons','monument','plan'].map((l,k)=><option key={l} value={l}>{t(
            ['Panorama','Nuages','Balises','Architecture','Plan et repères'][k],['Panorama','Clouds','Beacons','Architecture','Plan and gates'][k])}</option>)}
        </select>
        <button id="race-save" onClick={()=>download(track,layer)}>{t('Exporter','Export')+' · '+(layer==='plan'?'JSON':'PNG')}</button>
        <a href={routeLink('passeurs',selection,'#'+pilot.heroId)}>{t('Tenue à pied et gantelet','Walking suit and gauntlet')}</a>
      </div>
      <p>{t('Place les nuages, les balises puis l’architecture sur le ciel. La bande transparente mesure 2 048 × 256 px. Le centre suit le cap de départ.',
        'Stack clouds, beacons and architecture over the sky. The transparent strip measures 2,048 × 256 px. The centre faces the starting heading.')}</p>
    </details>
  </div>;
}
createRoot(document.getElementById('training')).render(<Guide/>);
