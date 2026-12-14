import React, { useState } from 'react';

const messages = {
  loading: ['Lecture du record…', 'Loading record…'],
  empty: ['Aucun record sur cet appareil', 'No record on this device'],
  saving: ['Enregistrement…', 'Saving…'],
  saved: ['Enregistré sur cet appareil', 'Saved on this device'],
  clearing: ['Effacement…', 'Clearing…'],
  clearError: ['Effacement impossible. Record conservé.', 'Could not clear this record. It was kept.'],
  unavailable: ['Stockage indisponible. Nouveaux temps limités à la session.', 'Storage unavailable. New times are session only.'],
  quota: ['Stockage plein. Nouveau record gardé en mémoire seulement.', 'Storage full. New record kept in memory only.'],
  invalid: ['Record local incompatible. Efface-le pour enregistrer un nouveau fantôme.', 'Incompatible local record. Clear it to save a new ghost.']
};

export function TrialSaveStatus({ status, lang }) {
  const warning = ['clearError', 'unavailable', 'quota', 'invalid'].includes(status);
  return <span className="kart-save-status" data-trial-storage={status} data-warning={warning} role="status">
    {messages[status][lang === 'fr' ? 0 : 1]}
  </span>;
}

export function KartTrialRecords({ trial, track, lang, formatTime, editable = false }) {
  const [confirm, setConfirm] = useState(false);
  const { record, status } = trial;
  const fr = lang === 'fr';
  const allowClear = (record || ['invalid', 'clearError'].includes(status)) && !['saving', 'clearing'].includes(status);
  return <section className="kart-records" aria-label={fr ? 'Records du circuit' : 'Circuit records'}>
    <div className="kart-record-heading">
      <div>
        <strong>{track.name[lang] || track.name.fr}</strong>
        <TrialSaveStatus status={status} lang={lang} />
      </div>
      {record && <div className="kart-record-pace">
        <small>{fr ? 'Fantôme' : 'Ghost'} · {record.kartSpec.name}</small>
        <b>{formatTime(record.time)}</b>
      </div>}
    </div>
    {record && <div className="kart-record-sectors">
      <div><span>{fr ? 'Tour idéal' : 'Ideal lap'}</span>
        <b>{formatTime(record.fastest.reduce((sum, value) => sum + value, 0))}</b></div>
      {record.fastest.map((time, i) => <div key={i}>
        <span>S{i + 1}</span><b>{time.toFixed(2)} s</b>
      </div>)}
    </div>}
    {editable && <div className="kart-record-controls">
      {['unavailable', 'quota'].includes(status) && <button type="button" onClick={trial.retry}>
        {fr ? 'Réessayer' : 'Retry'}
      </button>}
      {allowClear && (confirm ? <>
        <span>{fr ? 'Effacer les temps et le fantôme de ce circuit sur cet appareil ?' : 'Clear times and ghost for this circuit on this device?'}</span>
        <button type="button" autoFocus onClick={() => setConfirm(false)}>{fr ? 'Annuler' : 'Cancel'}</button>
        <button type="button" className="kart-erase" onClick={() => { setConfirm(false); trial.clear(); }}>
          {fr ? 'Confirmer l’effacement' : 'Confirm deletion'}
        </button>
      </> : <button type="button" className="kart-erase" onClick={() => setConfirm(true)}>
        {fr ? 'Effacer ce record' : 'Clear this record'}
      </button>)}
    </div>}
  </section>;
}
