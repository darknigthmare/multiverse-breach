import { FrameBudget,initialTier } from '../graphicsProfile.js';

// A frame may take seconds on software WebGL. In particular every sample
// can exceed the normal profile's suspension limit. Isolated delays (shader
// compilation, restoring a tab) must not change the selected quality.
const emergency=Object.freeze({
  ...initialTier('performance'),scale:.4,ratio:.55,particles:.3,shadowSize:384
});
const automatic={gameQuality:'auto'};

export class KartBudget extends FrameBudget {
  reset(mode){
    super.reset(mode);
    this.interrupt();
  }
  interrupt(){
    this.last=null;
    this.stalls=this.stable=this.frames=this.ms=this.good=0;
    this.reduced=false;
  }
  sample(now,doc=globalThis.document){
    const data=doc?.documentElement?.dataset;
    const previous=this.mode==='auto'?this.last:null;
    const profile=super.observe(true,now,data?.gameQuality?data:automatic);
    if(doc?.hidden)this.interrupt();
    if(this.mode!=='auto'||doc?.hidden)return profile;
    const dt=previous===null?0:now-previous;
    this.stalls=dt>160&&dt<6000?this.stalls+1:0;
    if(this.stalls>=2){
      // Stay at the normal performance tier for at least three new frames
      // before reducing the world bitmap further. The HUD has its own canvas.
      this.level=this.good=this.frames=this.ms=0;
      this.average=dt;
      if(this.stalls>=5)this.reduced=true;
    }
    if(this.reduced){
      this.stable=dt>=3&&dt<40?this.stable+1:0;
      if(this.stable<30)return emergency;
      this.reduced=false;
      this.stable=0;
    }
    return this.stalls>=2?initialTier('performance'):profile;
  }
}
