import { bracerStyles } from '../crossingBracerArt.js';
import { foundry } from './foundry.js';
import { gauntletPattern } from './patterns.js';
import { sleeve,rightHand } from './sleeve.js';
import { headAssembly } from './head.js';
import { fitWorldPin } from './insignia.js';
import { loader } from './loader.js';

export function gauntletModel(item,style) {
  const pattern=gauntletPattern(item);
  if (!pattern || !Object.hasOwn(bracerStyles,style)) return null;
  const {part,finish}=foundry();
  const arm=sleeve(part,item);
  const hand=rightHand(part,arm,pattern);
  headAssembly(part,hand,style,item.rig[2]);
  loader(part,arm,item.rig[2]);
  fitWorldPin(part,arm,item.universe);
  return {pattern,style,parts:finish()};
}
