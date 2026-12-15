import React from 'react';
import './RpgTerrainOrder.css';

function describe(node, fr) {
  if (node.delay) return (fr ? 'Ennemis −' : 'Foes −') + node.delay + ' ATB';
  if (node.shield && !node.atb) return (fr ? 'Prochain impact −' : 'Next hit −') + node.shield + '%';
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
  const { link, next } = terrain;
  const reward = link && describe(link, fr);
  const route = link && count < limit && (next ?? selected?.next);
  if (selected) {
    const bonus = describe(selected, fr);
    if (selected.cost) effects.push(selected.cost[i]);
    if (selected.shield) effects.push((fr ? 'Prochain impact −' : 'Next hit −') + selected.shield + '%');
    if (terrain.siteId === 8807) effects.push(fr ? 'Tenir 1,5 s' : 'Hold for 1.5 s');
    if (bonus && (!selected.shield || selected.atb)) effects.push((selected.delay ? '' : fr ? 'Équipe ' : 'Party ') + bonus);
    if (link && index === next) effects.push('Bonus ' + reward);
    if (link && count === 0) effects.push('→ ' + nodes[route].label[i] + ' · ' + reward);
    if (terrain.echo) effects.push(fr ? 'L’Écho copie le bonus' : 'The Echo copies the bonus');
    if (selected.pressure) effects.push((fr ? 'Ennemis +' : 'Enemies +') + selected.pressure + ' ATB');
  }
  const notice = shield ? (fr ? 'Prochain impact ennemi −' : 'Next enemy hit −') + shield + '%'
    : terrain.linked && !link?.shield ? (fr ? 'Circuit réussi · ' : 'Circuit linked · ') + reward
    : count === limit ? (fr ? 'Circuit terminé' : 'Circuit complete')
    : selected ? effects.join(' · ')
    : next != null ? '→ ' + nodes[next].label[i] + ' · ' + reward : hint[i];
  return <div className="rpg-terrain-order" role="group" aria-label={title[i]} data-site={terrain.siteId}>
    <div>
      <strong>{title[i]} <b>{count}/{limit}</b></strong>
      <span role="status" aria-atomic="true">{notice}</span>
    </div>
    {count < limit && !shield && <div className="rpg-terrain-options">
      {nodes.map((node, k) => <button type="button" key={k} disabled={paused || !node.available}
        data-safest={node.safest || route === k} aria-pressed={index === k} onClick={() => onTerrain(k)}>
        <span>{route === k && '→ '}{node.claimed ? '✓' : k + 1} · {node.label[i]}</span>
        <small>{node.owner || (node.claimed ? (fr ? 'Validé' : 'Done') :
          node.shield ? '−' + node.shield + '%' : describe(node, fr))}</small>
      </button>)}
    </div>}
  </div>;
}
