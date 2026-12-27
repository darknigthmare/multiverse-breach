// Resolution is a renderer choice. No setting or adaptive decision may touch
// simulation time, hit tests, input coordinates, camera FOV or the player's save.
export const graphicsDefaults=Object.freeze({
  quality:'auto', sky:'cycle', weather:true, edgeSmoothing:true
});
export const qualityModes=['auto','quality','balanced','performance'];
export const skyModes=['cycle','day','dusk','night','dawn'];
export function normalizeGraphics(input) {
  return {
    quality: qualityModes.includes(input.quality)?input.quality:graphicsDefaults.quality,
    sky: skyModes.includes(input.sky)?input.sky:graphicsDefaults.sky,
    weather: typeof input.weather==='boolean'?input.weather:graphicsDefaults.weather,
    edgeSmoothing:typeof input.edgeSmoothing==='boolean'?input.edgeSmoothing:graphicsDefaults.edgeSmoothing
  };
}

const tiers = [
  {name:'performance',scale:.61,ratio:.8,particles:.38,mirrorDivisor:4,shadowSize:512},
  {name:'balanced',scale:.81,ratio:1,particles:.68,mirrorDivisor:3,shadowSize:768},
  {name:'quality',scale:1,ratio:2,particles:1,mirrorDivisor:2,shadowSize:1024}
].map(Object.freeze);

export function initialTier(mode) {
  return tiers[mode==='performance'?0:mode==='balanced'?1:2];
}

// Measure displayed frame intervals, never force a GPU sync. A short run of
// slower frames steps down, but returning to higher resolution requires four
// stable windows. Menus, hidden tabs and the first frame after a pause do not
// contribute a long interval. Each renderer owns a separate history.
export class FrameBudget {
  constructor(){this.reset('quality');}
  reset(mode){
    this.mode=mode;this.level=tiers.indexOf(initialTier(mode));
    this.last=null;this.frames=0;this.ms=0;this.good=0;this.average=null;
  }
  observe(enabled,now=globalThis.performance?.now?.(),data=globalThis.document?.documentElement?.dataset){
    const mode=enabled&&qualityModes.includes(data?.gameQuality)?data.gameQuality:'quality';
    if(this.mode!==mode)this.reset(mode);
    if(mode!=='auto')return tiers[this.level];
    const elapsed=this.last===null?0:now-this.last;
    this.last=now;
    if(!Number.isFinite(elapsed)||elapsed>1200||elapsed<3||globalThis.document?.hidden){
      this.ms=this.frames=this.good=0;
      return tiers[this.level];
    }
    this.ms+=Math.min(elapsed,120);
    this.frames++;
    if(this.frames>=30||this.frames>=10&&this.ms>=630){
      this.average=this.ms/this.frames;
      this.ms=this.frames=0;
      if(this.average>25){
        this.level=Math.max(0,this.level-1);
        this.good=0;
      }else if(this.average<18.5){
        if(++this.good>=4){this.level=Math.min(2,this.level+1);this.good=0;}
      }else this.good=0;
    }
    return tiers[this.level];
  }
}

export function edgeSmoothingEnabled(mask,data=globalThis.document?.documentElement?.dataset){
  return Boolean(mask&&data?.gameEdges==='1');
}

export function rasterSize(width,height,profile,ratio=1){
  const factor=Math.min(profile.ratio/ratio,profile.scale);
  return {width:Math.max(1,Math.round(width*factor)),height:Math.max(1,Math.round(height*factor)),pixelRatio:ratio*factor};
}
