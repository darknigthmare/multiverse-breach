import React from 'react';
import './MissionIndex.css';

export function MissionRouteHelp({ guide }) {
  return <div className="mission-route-help">
    <p>{guide.detail}</p>
    <button type="button" onClick={guide.onClick}>{guide.action}</button>
  </div>;
}

export default function MissionIndex({ lang, entries, nextMission, onBriefing, onOpen, getGuidance }) {
  const fr = lang === 'fr';
  // Keep the campaign first, then populated routes, then their prerequisites.
  const routes = Object.entries(entries).sort(([keyA, a], [keyB, b]) =>
    Number(keyB === 'story') - Number(keyA === 'story') || Number(b.count > 0) - Number(a.count > 0));
  return <section className="mission-index">
    <h3>{fr ? 'Écran des missions' : 'Mission screen'}</h3>
    {nextMission && <button type="button" className="mission-index-next" onClick={onBriefing}>
      <span>
        <small>{fr ? 'Cellule Zéro · Campagne' : 'Cell Zero · Campaign'} · {nextMission.mode}</small>
        <strong>{nextMission.displayName?.[lang] || nextMission.name}</strong>
      </span>
      <b>{fr ? 'Ouvrir le briefing' : 'Open briefing'} ›</b>
    </button>}
    <div className="mission-index-routes">
      {routes.map(([key, entry]) => {
        const guide = entry.count ? null : getGuidance(key);
        const countLabel = key === 'factionArcs' ? 'arcs' : entry.count === 1 ? 'mission' : 'missions';
        return <button type="button" key={key} className="mission-index-card" data-route={key}
          style={{ '--route-accent': entry.color }} onClick={guide ? guide.onClick : () => onOpen(key)}>
          <span aria-hidden="true" className="mission-index-art" style={{ backgroundImage: 'url("' + entry.image + '")' }} />
          <strong>{entry.label[lang]}</strong>
          <span className="mission-index-description">{guide ? guide.detail : entry.desc[lang]}</span>
          <span className="mission-index-footer">
            {!guide && <span>{entry.count} {countLabel}</span>}
            <b>{guide ? guide.action : (fr ? 'Ouvrir' : 'Open')} ›</b>
          </span>
        </button>;
      })}
    </div>
  </section>;
}
