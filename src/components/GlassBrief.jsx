import { pathNames,challengeText } from '../game/glassChallenges.js';
import React from 'react';
import {glassTasks, giftText} from '../game/stainedGlass.js';
import './GlassBrief.css';

export default function GlassBrief({run,lang}){
  if(!run)return null;
  const fr=lang==='fr';
  return <aside className="glass-brief" data-glass-brief={run.mode}>
    <strong>{run.owned?'◆':'◇'} {fr?'Vitrail':'Stained glass'} · {run.world}</strong>
    {run.path?<span data-glass-path={run.path} className="gl-hint">
      {pathNames[run.path][fr?0:1]} · {challengeText(run.path,run.mode,lang)}
    </span>:<span>{run.earned?'✦ '+pathNames[run.earned][fr?0:1]:
      run.owned?(fr?'Volet restauré':'Pane restored'):glassTasks[run.mode][fr?0:1]}</span>}
    {run.support>0&&<b>{giftText({tier:run.upgraded?1:0},run.mode,lang)}</b>}
  </aside>;
}
