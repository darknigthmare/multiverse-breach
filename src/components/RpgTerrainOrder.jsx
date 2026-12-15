import React from 'react';
import './RpgTerrainOrder.css';

function describe(node, fr) {
  if (node.atb) return '+' + node.atb + ' ATB';
  if (node.heal) return '+' + node.heal + (fr ? ' % PV' : '% HP');
  if (node.reset) return fr ? 'Recharge immédiate' : 'Reset cooldowns';
  if (node.charge) return '+' + node.charge + (fr ? ' spécial' : ' special');
}

export default function RpgTerrainOrder({ terrain, lang, paused, onTerrain }) {
  if (!terrain) return null;
  const fr = lang === 'fr', i = fr ? 0 : 1;
  const { title, hint, count, limit, nodes, index, shield } = terrain;
  const selected = nodes[index];
  const effects = [];
  if (selected) {
    const bonus = describe(selected, fr);
    if (selected.cost) effects.push(selected.cost[i]);
    if (selected.shield) effects.push((fr ? 'Prochain impact −' : 'Next hit −') + selected.shield + '%');
    if (terrain.siteId === 8807) effects.push(fr ? 'Tenir 1,5 s' : 'Hold for 1.5 s');
    if (bonus) effects.push((fr ? 'Équipe ' : 'Party ') + bonus);
    if (terrain.echo) effects.push(fr ? 'L’Écho copie le bonus' : 'The Echo copies the bonus');
    if (selected.pressure) effects.push((fr ? 'Ennemis +' : 'Enemies +') + selected.pressure + ' ATB');
  }
  const notice = shield ? (fr ? 'Prochain impact ennemi −' : 'Next enemy hit −') + shield + '%'
    : count === limit ? (fr ? 'Circuit terminé' : 'Circuit complete')
    : selected ? effects.join(' · ') : hint[i];
  return <div className="rpg-terrain-order" role="group" aria-label={title[i]} data-site={terrain.siteId}>
    <div>
      <strong>{title[i]} <b>{count}/{limit}</b></strong>
      <span role="status" aria-atomic="true">{notice}</span>
    </div>
    {count < limit && !shield && <div className="rpg-terrain-options">
      {nodes.map((node, k) => <button type="button" key={k} disabled={paused || !node.available}
        data-safest={node.safest} aria-pressed={index === k} onClick={() => onTerrain(k)}>
        <span>{node.claimed ? '✓' : k + 1} · {node.label[i]}</span>
        <small>{node.owner || (node.claimed ? (fr ? 'Validé' : 'Done') :
          node.shield ? '−' + node.shield + '%' : describe(node, fr))}</small>
      </button>)}
    </div>}
  </div>;
}
