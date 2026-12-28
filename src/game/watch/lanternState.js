// The same rules select the movable parts in the game and in a GLB.
export function lightPart(when,state){
  if(!when)return true;
  const phase=state.phase??0;
  if(when.post==null)return phase===when.phase;
  return !state.finish&&when.post>=(state.index??0)&&phase!==when.phase;
}

// Switch boxes occupy the NE corner of the flat central square.
// A small clockwise turn puts the brass handle under the reticle.
export const switchYaw=Math.PI/4;
export const switchPitch=-.55;
