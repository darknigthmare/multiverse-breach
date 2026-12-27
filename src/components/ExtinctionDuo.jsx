import React from 'react';
import { operatorKeys } from '../game/extinctionDuo.js';
import './ExtinctionDuo.css';

export default function ExtinctionDuo({ view, lang, paused, onKey }) {
  const fr = lang === 'fr';
  const support = fr ? ['Armure', 'Scan', 'Tourelle'] : ['Armor', 'Scan', 'Turret'];
  if (view.armorFull) support[0] = 'Max';
  const signal = view.mode === 'signal';
  const confirm = view.mode === 'confirm';
  return <section className="fps-duo" data-operator={view.mode} aria-label={fr?'Console du binôme':'Duo console'}>
    <div role="status">
      <strong>{fr?'J2':'P2'} · {view.synced}/3</strong>
      {confirm ? <b>{fr?'J1 · E ou Loot':'P1 · E or Loot'}</b>
        : signal ? (view.seconds ? <b>{fr?'Erreur · réessaie':'Miss · retry'}</b> :
          view.keys.map((key,i)=><b key={i} data-note={i<view.cursor?'done':i===view.cursor?'next':'wait'}>{operatorKeys[key]}</b>))
        : <span>{view.seconds ? view.seconds+' s' : fr?'Soutien prêt':'Support ready'}</span>}
    </div>
    {!confirm && <div>
      {operatorKeys.map((key,i)=><button type="button" key={key} aria-keyshortcuts={key} data-operator-key={key}
        disabled={paused || view.seconds > 0 || (!signal && i === 0 && view.armorFull)} onClick={()=>onKey(i,view.revision)}>
        <b>{key}</b>{!signal && <span>{support[i]}</span>}
      </button>)}
    </div>}
  </section>;
}
