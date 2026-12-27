import { colorRgba } from './kart3DMath.js';
import { KART_SUN } from './kartLighting.js';
import { sceneDaylight, localAir, raceWeather } from '../sceneDaylight.js';
export { raceWeather, precipitation, weatherVertices, SKY_PARTICLE_VERTEX, SKY_PARTICLE_FRAGMENT } from '../sceneDaylight.js';

export function raceLight(scene,track,seconds,still,active,data=globalThis.document?.documentElement?.dataset){
  const sky=colorRgba(scene.environment.sky).slice(0,3);
  const basic={sky,haze:scene.haze,sun:KART_SUN,light:[1,1,1],night:0,weather:null,hour:null};
  if(!active)return basic;
  return sceneDaylight(sky,scene.haze,localAir[track.universe]||raceWeather[scene.environment.theme]||null,
    seconds,still,data);
}
