import React, { useState } from 'react';
import './OriginalRpgFinale.css';

export default function OriginalRpgFinale({ encounter, lang, disabled, onResolve }) {
  const [input, setInput] = useState([]);
  const [incorrect, setIncorrect] = useState(false);
  const fr = lang === 'fr', locale = fr ? 0 : 1;
  const { title, step, total, options, hint, length, locked, fixed } = encounter;
  const dial = options.length === 12;
  const choose = key => {
    setIncorrect(false);
    setInput(keys => keys.includes(key) ? keys.filter(value => value !== key) : [...keys, key]);
  };
  return <section className="original-finale" aria-label={title[locale]}>
    <header><strong>{title[locale]}</strong><span>{step} / {total}</span></header>
    {encounter.seconds != null && <p role="timer">{fr ? 'Temps restant' : 'Time left'} · {encounter.seconds} s
      {step + 1 < total && (fr ? ` · +${encounter.bonus} s en brisant les ancrages` : ` · +${encounter.bonus} s for breaking the anchors`)}</p>}
    {encounter.spirits != null && <p>{fr ? 'Ombres de la procession' : 'Shadows in the procession'} · {encounter.spirits}</p>}
    {!locked ? <p>{fr ? `Affaiblis le boss jusqu’à ${encounter.floor} PV pour intervenir.` :
      `Weaken the boss to ${encounter.floor} HP to intervene.`}</p> : <>
      <p>{hint[locale]}</p>
      <div className={dial ? 'original-finale-dial' : 'original-finale-choices'}>
        {options.map((label, key) => {
          const used = (dial || options.length === 4) && fixed.includes(key);
          const index = input.indexOf(key);
          const angle = (key + 1) * Math.PI / 6;
          return <button type="button" key={key} onClick={() => choose(key)}
            className={used ? 'resolved' : undefined} aria-pressed={index >= 0}
            disabled={disabled || used || (input.length >= length && index < 0)}
            style={dial ? { left: (50 + Math.sin(angle) * 41) + '%', top: (50 - Math.cos(angle) * 41) + '%' } : undefined}>
            {used ? '✓ ' : ''}{label[locale]}
          </button>;
        })}
        {dial && <b>{fixed.length} / 12</b>}
      </div>
      <p aria-live="polite">{incorrect ? (fr ? 'Séquence incorrecte. ATB conservée.' : 'Incorrect sequence. ATB retained.') :
        input.length ? input.map(key => options[key][locale]).join(' → ') : (fr ? 'Choisis les symboles.' : 'Choose the symbols.')}</p>
      <button type="button" className="original-finale-commit" disabled={disabled || !encounter.ready || input.length !== length}
        onClick={() => { if (!onResolve(step, input)) { setIncorrect(true); setInput([]); } }}>
        {encounter.verb[locale]} · 100 ATB
      </button>
    </>}
  </section>;
}
