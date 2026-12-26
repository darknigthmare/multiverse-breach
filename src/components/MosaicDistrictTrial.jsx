import { sanctumSummary } from '../game/mosaicSanctum.js';
import { clearedDescent } from '../game/mosaicDescent.js';
import { counterRecord, guildFor } from '../game/mosaicCounter.js';
import { streetEvents, streetSeals } from '../game/mosaicStreetEvents.js';
import React, { useState } from 'react';
import { interiorModes } from '../game/mosaicInterior.js';
import { interiorBest, trialRecord, trialText, trialTime, trialInReach } from '../game/mosaicDistrictTrials.js';
import './MosaicDistrictTrial.css';

export function TrialMapPins({run}) {
  const race = !run.roomOnly && run.trial.id === 'motorball';
  return <g>
    {race && <polyline stroke="#f6bf66" strokeWidth="10" strokeDasharray="30 10" fill="none"
      points={run.trial.points.map(p => p.x+','+p.y).join(' ')} />}
    {run.trial.points.map((p,i) => {
      if(run.roomOnly && i!==run.next)return null;
      if (race && i !== run.next && (i===0 || i===run.trial.points.length-1)) return null;
      const color = p.color || '#ffdf86';
      return <g key={i} transform={'translate('+p.x+' '+p.y+')'}>
        <circle r="44" stroke={color} fill="#121a29" strokeWidth="6"/>
        {i === run.next && <circle r="59" stroke="#fff" fill="none" strokeWidth="9"/>}
        <text y="17" fontSize="48" textAnchor="middle" fill={color}>{i < run.next ? '✓' : i+1}</text>
      </g>;
    })}
  </g>;
}

function StreetMenu({district,progress,fr,onSelect}){
  const [assisted,setAssisted]=useState(false);
  const mask=streetSeals(progress,district.id);
  return <details className="trial-route street-menu">
    <summary>{fr?'Événements de rue':'Street events'} · {streetEvents.map((e,i)=>
      <span key={i} style={{color:e.color}}>{mask & (1<<i)?' ◆':' ◇'}</span>)}</summary>
    <p>{fr?'Rejoins les trois repères en une seule sortie pour remporter le sceau de l’événement.':
      'Earn a seal by completing all three stops in one outing.'}</p>
    <label><input type="checkbox" checked={assisted} onChange={e=>setAssisted(e.target.checked)}/>
      {fr?'Maintenir le signal vert jusqu’à mon action':'Keep the signal green until I act'}</label>
    {streetEvents.map(({title,hint,color},i)=><button type="button" key={i} data-street={i}
      onClick={()=>onSelect('street',{variant:i,assisted})}>
      <strong style={{color}}>{mask & (1<<i)?'◆ ':'◇ '}{trialText(title,fr?'fr':'en')}</strong>
      <small>{trialText(hint,fr?'fr':'en')}</small>
    </button>)}
  </details>;
}

export default function MosaicDistrictTrial({trial, district, player, obstacles, progress, lang, run, blocked, onSelect, onWalk}) {
  const [unavailable, setUnavailable] = useState(false);
  const fr = lang === 'fr';
  const record = trialRecord(progress,district.id,trial);
  const interior=trial.interior || trial.bonusRoom;
  const best=interior && interiorBest(progress,district.id);
  const depthBest=interior && clearedDescent(progress,district.id,interior);
  const sanctum=depthBest && sanctumSummary(progress,district.id,interior,lang);
  const counter=interior && counterRecord(progress,district.id,interior);
  const title = trialText(trial.title,lang);
  const next = run?.next ?? record.next;
  const count = run || !record.complete ? next : trial.points.length;
  const target = trial.points[next];
  const gates = trial.id === 'arches' && record.complete && !run && !blocked;
  const origin = gates && trial.points.findIndex((_,i) => trialInReach({trial,next:i},player,obstacles));
  return <section className="mosaic-trial" data-trial={trial.id} aria-label={title} data-step={count} data-running={Boolean(run)}>
    <header>
      <b>{title}</b><span>{count}/{trial.points.length}{record.complete && ' ✓'}</span>
    </header>
    <div className="trial-lights" aria-hidden="true">{trial.points.map((p,i) => <i key={i}
      style={{'--trial-color':p.color}} data-lit={i<count} data-next={i===next && !!run} />)}</div>
    {interior && !run?.site && <strong data-room-mode={interior.mode}>
      {interiorModes[interior.mode][fr?0:1]}
      {best && (' · '+(fr?'Record ':'Best ')+best+(fr?' tours':' turns'))}
    </strong>}
    {trial.bonusRoom && !record.complete && <p>{fr?'Termine cette épreuve pour ouvrir la salle bonus.':'Clear this challenge to unlock the bonus room.'}</p>}
    <p>{trialText(trial.hint,lang)}</p>
    {record.bestMs && <div className="trial-times" data-record-ms={record.bestMs}>
      <strong>{fr ? 'Meilleur tour' : 'Best lap'} · {trialTime(record.bestMs)}</strong>
      {record.splits.map((v,i) => <span key={i}>S{i+1} · {trialTime(v-(record.splits[i-1] || 0))}</span>)}
    </div>}
    {run?.started && <div className="trial-times">
      <b>{fr ? 'En pause' : 'Paused'} · {trialTime(run.ms)}</b>
      {run.splits.map((ms,i) => <span key={i}>S{i+1} · {trialTime(ms-(run.splits[i-1] || 0))}</span>)}
    </div>}
    {blocked ? <p>{fr ? 'Termine ou arrête le chrono en cours pour commencer.' : 'Finish or stop the active run first.'}</p> :
      <div className="trial-actions">
        {run ? <>
          <button type="button" data-trial-walk onClick={() => onWalk(target)}>
            {fr ? 'Rejoindre' : 'Walk to'} · {trialText(target,lang)}
          </button>
          <button type="button" data-trial-stop onClick={() => onSelect('stop')}>
            {fr ? 'Arrêter' : 'Stop'}
          </button>
        </> : <button type="button" data-trial-start onClick={() => onSelect('start')}>
          {record.complete ? (fr ? 'Rejouer' : 'Replay') : next ? (fr ? 'Reprendre' : 'Resume') : (fr ? 'Commencer' : 'Start')}
          {' · '}{trialText(target,lang)}
        </button>}
        {!run && interior && record.complete &&
          <button type="button" data-trial-room onClick={()=>onSelect('room')}>
            {trial.bonusRoom?(fr?'Salle bonus':'Bonus room'):(fr?'Retourner à la salle':'Revisit room')} · {trialText(interior,lang)}
          </button>}
      </div>}
    {!run && !blocked && counter && <div className="mc-map">
      <button type="button" data-trial-depths onClick={()=>onSelect('depths')}>
        {fr?'Annexe et souterrain':'Annex and underground'} · {depthBest?'★ '+depthBest:fr?'Tenue Nexus':'Nexus suit'}
      </button>
      {sanctum && <small data-trial-sanctum="">
        {fr?'Sanctuaire':'Sanctum'} · {sanctum.name}
        {!!sanctum.turn && (fr?' · Reprendre au tour ':' · Resume turn ')+sanctum.turn}
        {!!sanctum.best && (fr?' · Diadème ★ ':' · Crest ★ ')+sanctum.best}
      </small>}
      <b>{fr?'Gardien':'Guardian'} · {guildFor(interior,lang).name}</b>
      {record.complete && best?<button type="button" data-trial-counter onClick={()=>onSelect('counter')}>
        {fr?'Comptoir et boutique':'Counter and shop'} · {counter.balance} ◆
        {counter.normal && (counter.expert?' · ★★':' · ★')}
      </button>:<small>{fr?'Termine le parcours et la salle pour ouvrir le comptoir.':'Finish the route and room to open the counter.'}</small>}
    </div>}
    {!run && !blocked && <StreetMenu district={district} progress={progress} fr={fr} onSelect={onSelect}/>}
    <details className="trial-route">
      <summary>{fr ? 'Étapes du parcours' : 'Route checklist'}</summary>
      <ol>{trial.points.map((point,i) =>
        <li key={i} aria-current={i===count ? 'step' : undefined}>
          {i < count && '✓ '}{trialText(point,lang)}
          {point.hold && <span> · {fr ? 'Arrêt' : 'Hold'} {trialTime(point.hold)}</span>}
        </li>)}
      </ol>
    </details>
    {gates && <div className="trial-arches">
      <p>{origin < 0 ? (fr ? 'Rejoins une arche pour ouvrir le réseau.' : 'Walk to an arch to use the network.')
        : (fr ? 'Traverser depuis ' : 'Cross from ') + trialText(trial.points[origin],lang)}</p>
      {trial.points.map((p,i) => <button key={p.id} type="button" data-arch={p.id} disabled={i===origin}
        style={{borderColor:p.color}} onClick={() => {
          if (origin < 0) onWalk(p);
          else setUnavailable(onSelect('arch',p.id) === false);
        }}>
        {i+1} · {trialText(p,lang)}
      </button>)}
      {unavailable && <p role="status">{fr ? 'La sortie est occupée. Essaie une autre arche ou attends que le passage se libère.' :
        'The exit is occupied. Choose another arch or wait for the path to clear.'}</p>}
    </div>}
  </section>;
}
