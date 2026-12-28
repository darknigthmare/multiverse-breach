import { gauntletModel } from './model.js';
import { gauntletStudio } from './studio.js';
import { gauntletCell } from './schedule.js';

export function gauntletJob(spec) {
  const {item,style,amount,sky,skin,mask,smooth,colour}=spec;
  const model=gauntletModel(item,style);
  return index=>{
    const cell=gauntletCell(amount,index);
    if(!model||!cell)return null;
    const [phase,frame]=cell;
    const studio=gauntletStudio(model,item,phase,frame,{sky,skin,mask,smooth,colour});
    return studio?.paint().pixels||null;
  };
}
