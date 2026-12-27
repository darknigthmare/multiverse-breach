import {drawMosaicCityLandmark,drawMosaicCityTerrain,drawMosaicUniverseScenery} from '../../src/game/mosaicCityTerrain.js';
import {cityTime,cityPhases,localClimate,localConditions} from '../../src/game/mosaicCityClimate.js';
import {drawCitySky} from '../../src/game/mosaicWeatherArt.js';
import {streetLight,shadeFacade,streetSun} from '../../src/game/mosaicStreetLight.js';
import {lightStage} from '../../src/game/stageLighting.js';
import {RELIEF,REFLECTION,AIR} from '../../src/game/sceneOptics.js';

const $=id=>document.getElementById(id);
const controls=$('street-light');
const phases=[...controls.querySelectorAll('[data-time]')];
const optics=[...controls.querySelectorAll('[data-optic]')];
const layers=[...controls.querySelectorAll('[data-plate]')];
const pressed=node=>node.getAttribute('aria-pressed')==='true';
const masks={shadows:RELIEF,mirrors:REFLECTION,caustics:AIR};
const files={scene:'lumiere',shadows:'ombres',mirrors:'reflets',caustics:'caustiques',buildings:'facades'};
const mask=()=>optics.reduce((v,node)=>pressed(node)?v|Number(node.dataset.optic):v,0);

// Unlike the live camera the whole world fits on a single sheet. A fixed
// frame keeps the background, the moving air and the exported art in sync.
function paint(c,room,layout,layer,sites=false){
  const minute=Number($('local-hour').value);
  const climate=localClimate(room,minute);
  const weather=pressed($('street-weather'));
  const all=layer==='scene',buildings=layer==='buildings';
  const effects=masks[layer]??mask(),time=minute/60;
  const terrain=sites?layout:{...layout,sites:[],promenades:[]};
  const options={reducedMotion:true,layout:terrain,climate};
  if(all)drawMosaicCityTerrain(c,room,terrain,time,options);
  const lights=streetLight(c,room,terrain,climate,{mask:effects,weather,time});
  if(!all&&!buildings)return;
  if(buildings)c.clearRect(0,0,room.worldW,room.worldH);
  if(all){
    drawMosaicUniverseScenery(c,room,room.place,0,time,room.place.mood,options);
    drawCitySky(c,climate,{x:0,y:0},terrain,time,false,weather);
    lightStage(c,room.worldW,room.worldH,room.color,time,true,{...room,spawn:{x:820,y:760}},effects);
  }
  for(const b of [...layout.landmarks].sort((a,b)=>a.y-b.y)){
    drawMosaicCityLandmark(c,room,b,0,options);
    shadeFacade(c,lights,b);
  }
  if(sites)controls.dataset.studies=String(lights?.plates.size||0);
}

function timeDescription(minute){
  $('local-hour').setAttribute('aria-valuetext',cityTime(minute));
}

export function paintLitMap(c,room,layout){
  if(!controls.open)return false;
  const minute=Number($('local-hour').value);
  const climate=localClimate(room,minute);
  const weather=pressed($('street-weather'));
  const sun=streetSun(climate,weather);
  $('read-hour').textContent=cityTime(minute);
  $('conditions').textContent=cityPhases[climate.phase].fr+(weather?' · '+localConditions[climate.weather][0]:'');
  for(const button of phases)button.setAttribute('aria-pressed',String(Number(button.dataset.time)===minute));
  for(const button of layers){
    const type=button.dataset.plate;
    button.hidden=type==='caustics'&&!sun.caustics||type==='mirrors'&&!sun.reflection;
  }
  $('street-reading').textContent=sun.caustics?'Le clapot déforme les reflets. Les caustiques suivent le fond marin.':
    sun.reflection?'Les surfaces humides et polies renvoient le décor.':'À cette heure, le sol reste mat.';
  paint(c,room,layout,'scene',true);
  controls.dataset.minute=String(minute);
  controls.dataset.effects=String(mask());
  controls.dataset.weather=String(weather);
  timeDescription(minute);
  controls.dataset.world=room.universe;
  return true;
}

export function setupStreetLight(redraw,current){
  let pending=0;
  const request=()=>{
    if(!pending)pending=requestAnimationFrame(()=>{pending=0;redraw();});
  };
  const time=$('local-hour');
  time.oninput=()=>{
    $('read-hour').textContent=cityTime(Number(time.value));
    timeDescription(Number(time.value));
    request();
  };
  for(const button of phases)button.onclick=()=>{
    time.value=button.dataset.time;
    request();
  };
  for(const button of [...optics,$('street-weather')])button.onclick=()=>{
    button.setAttribute('aria-pressed',String(!pressed(button)));
    request();
  };
  for(const button of layers)button.onclick=()=>{
    const layer=button.dataset.plate;
    const {room,layout}=current();
    const sheet=document.createElement('canvas');
    sheet.width=room.worldW;sheet.height=room.worldH;
    paint(sheet.getContext('2d'),room,layout,layer);
    const name=room.id+'-'+files[layer]+'-'+cityTime(Number(time.value)).replace(':','h')+'.png';
    sheet.toBlob(blob=>{
      if(!blob){$('street-reading').textContent='Export impossible. Libère de la mémoire et réessaie.';return;}
      const link=document.createElement('a');
      link.href=URL.createObjectURL(blob);
      link.download=name;link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),4000);
    });
  };
  const hour=new URLSearchParams(location.search).get('hour');
  if(/^([01]\d|2[0-3]):[0-5]\d$/.test(hour)){
    const [h,m]=hour.split(':').map(Number);
    time.value=String(h*60+m);controls.open=true;
  }
  controls.ontoggle=request;
}
