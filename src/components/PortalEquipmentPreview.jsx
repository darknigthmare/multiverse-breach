import React, { useMemo, useState } from 'react';
import { openingChance, openingChanceLabel } from '../game/boosterCardOdds.js';
import { filterPortalEquipment, inspectPortalEquipment } from '../game/portalEquipment.js';
import './PortalEquipmentPreview.css';

const names = { hp: ['PV', 'HP'], atk: ['ATQ', 'ATK'], def: ['DÉF', 'DEF'], spd: ['VIT', 'SPD'] };
const local = (value, lang) => typeof value === 'string' ? value : value?.[lang] || value?.fr || value?.en || '';
const normalize = value => String(value).normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
const signed = value => value > 0 ? '+' + value : String(value);

function Slot({ title, item, lang, empty }) {
  return <div className="portal-slot">
    <small>{title}</small>
    <strong>{item ? local(item.name, lang) + (item.upgraded ? ' +' : '') : empty}</strong>
    {item && <span>{item.universe}</span>}
  </div>;
}

function BonusTable({ rows, fr }) {
  return <table className="portal-relic-delta">
    <caption>{fr ? 'Bonus de relique avant les modificateurs de déploiement' : 'Relic bonuses before deployment modifiers'}</caption>
    <thead><tr>
      {(fr ? ['Stat.', 'Avant', 'Après', 'Écart'] : ['Stat', 'Before', 'After', 'Change']).map(label =>
        <th key={label} scope="col">{label}</th>)}
    </tr></thead>
    <tbody>{rows.map(({ stat, before, after, delta }) => <tr key={stat} data-relic-stat={stat}>
      <th scope="row">{names[stat]?.[fr ? 0 : 1] || stat}</th>
      <td>{signed(before)}</td>
      <td>{signed(after)}</td>
      <td data-delta={delta > 0 ? 'gain' : delta < 0 ? 'loss' : 'same'}>{signed(delta)}</td>
    </tr>)}</tbody>
  </table>;
}

export default function PortalEquipmentPreview({
  armory, banner, candidates, items, owned, initialId, available, pityReady, lang, onTrackCard, onReturn
}) {
  const fr = lang === 'fr';
  const [selectedId, setSelectedId] = useState(initialId);
  const [heroId, setHeroId] = useState(armory.roster[0].id);
  const [heroText, setHeroText] = useState('');
  const [itemText, setItemText] = useState('');
  const [filter, setFilter] = useState('all');
  const heroes = useMemo(() => armory.roster.filter(hero =>
    normalize(hero.name + ' ' + hero.universe).includes(normalize(heroText))), [armory, heroText]);
  const hero = heroes.find(h => h.id === heroId) || heroes[0];
  const visible = useMemo(() => {
    const matches = filterPortalEquipment(armory, items, hero, filter);
    const query = normalize(itemText);
    return query ? matches.filter(card => normalize(local(card.name, lang) + ' ' + card.universe).includes(query)) : matches;
  }, [items, filter, hero, armory, itemText, lang]);
  const card = visible.find(item => item.id === selectedId) || visible[0];
  const inspection = card && hero && inspectPortalEquipment(armory, card, hero.id);
  // One probability for the inspected card. The search result is never the draw pool.
  const chance = useMemo(() => card && openingChance({ candidates, owned, banner, pityReady },
    entry => entry.id === card.id), [card, candidates, owned, banner, pityReady]);
  const jumpTo = id => { setHeroText(''); setHeroId(id); };
  const alternative = inspection && !inspection.compatible && armory.roster.find(h => armory.accepts(card, h));
  const heroOptions = useMemo(() => heroes.map(h => <option value={h.id} key={h.id}>
    {armory.team.has(h.id) ? (fr ? 'Équipe · ' : 'Team · ') : ''}{h.name} · {h.universe}
  </option>), [heroes, armory, fr]);
  const itemOptions = useMemo(() => visible.map(item => <option value={item.id} key={item.id}>
    {item.kind === 'event' ? (fr ? 'Protocole · ' : 'Protocol · ') : (fr ? 'Relique · ' : 'Relic · ')}
    {local(item.name, lang)}
  </option>), [visible, fr, lang]);
  return <>
    <div className="portal-armory-heading">
      <h3 id="portal-equipment-title">{fr ? 'Comparer à l’équipement porté' : 'Compare with equipped gear'}</h3>
      <button type="button" className="btn-retro" onClick={onReturn}>{fr ? 'Retour' : 'Back'}</button>
    </div>
    <div className="portal-armory-controls">
      <div><label htmlFor="portal-armory-hero">{fr ? 'Personnage recruté' : 'Recruited character'}</label>
        {armory.roster.length > 12 && <input type="search" value={heroText}
          aria-label={fr ? 'Chercher un personnage ou un monde' : 'Find a character or world'}
          placeholder={fr ? 'Nom ou univers' : 'Name or world'} onChange={event => setHeroText(event.target.value)} />}
        <select id="portal-armory-hero" data-portal-wearer="" aria-label={fr ? 'Personnage à comparer' : 'Compare character'}
          value={hero?.id || ''} disabled={!hero} onChange={event => setHeroId(event.target.value)}>
          {hero ? heroOptions : <option value="">{fr ? 'Aucun personnage' : 'No characters'}</option>}
        </select>
      </div>
      <div><label htmlFor="portal-armory-item">{fr ? 'Carte du booster' : 'Booster card'} · {visible.length}/{items.length}</label>
        {items.length > 12 && <input type="search" value={itemText}
          aria-label={fr ? 'Chercher un objet ou un monde' : 'Find an item or world'}
          placeholder={fr ? 'Objet ou univers' : 'Item or world'} onChange={event => setItemText(event.target.value)} />}
        <select id="portal-armory-item" data-portal-item="" aria-label={fr ? 'Objet à comparer' : 'Compare item'}
          value={card?.id || ''} disabled={!card} onChange={event => setSelectedId(event.target.value)}>
          {card ? itemOptions : <option value="">{fr ? 'Aucun objet' : 'No items'}</option>}
        </select>
      </div>
    </div>
    <label className="portal-equipment-filter">
      {fr ? 'Objectif' : 'Goal'}
      <select value={filter} onChange={event => setFilter(event.target.value)}>
        <option value="all">{fr ? 'Tous les objets' : 'All items'}</option>
        <option value="compatible">{fr ? 'Objets compatibles' : 'Compatible items'}</option>
        {Object.keys(names).map(stat => <option key={stat} value={stat}>
          {(fr ? 'Gain en ' : 'Increase ') + names[stat][fr ? 0 : 1]}
        </option>)}
      </select>
    </label>
    {!inspection ? <p role="status">{fr ? 'Aucune comparaison disponible pour cette sélection.' : 'No comparison available for this selection.'}</p> :
      <article className="portal-equipment-result" data-gear-card={card.id} data-gear-character={hero.id}>
        <div className="portal-slots" aria-live="polite" aria-atomic="true">
          <Slot title={(fr ? 'Porté par ' : 'Worn by ') + hero.name} item={inspection.before} lang={lang}
            empty={inspection.inactive ? (fr ? 'Objet indisponible' : 'Item unavailable') : (fr ? 'Emplacement libre' : 'Empty slot')} />
          <Slot title={inspection.protocol ? (fr ? 'Protocole proposé' : 'Proposed protocol') : (fr ? 'Relique proposée' : 'Proposed relic')}
            item={inspection.after} lang={lang} />
        </div>
        <p data-gear-status={inspection.compatible ? 'compatible' : 'incompatible'} role="status">
          {!inspection.compatible ? (fr ? 'Univers requis · ' : 'Required world · ') + card.universe
            : inspection.worn ? (fr ? 'Déjà porté par ce personnage' : 'Already worn by this character')
            : inspection.assigned ? (fr ? 'À retirer d’abord de ' : 'Unequip first from ') +
              (inspection.owner?.name || (fr ? 'l’autre personnage' : 'the other character'))
            : inspection.inInventory ? (fr ? 'Compatible · disponible dans l’armurerie' : 'Compatible · available in the armory')
            : (fr ? 'Compatible · absent de l’inventaire' : 'Compatible · missing from inventory')}
        </p>
        {alternative && <button type="button" className="btn-retro" data-match-wearer={alternative.id}
          onClick={() => jumpTo(alternative.id)}>{fr ? 'Comparer avec ' : 'Compare with '}{alternative.name}</button>}
        {inspection.rows.length > 0 && <BonusTable fr={fr} rows={inspection.rows} />}
        {inspection.protocol && inspection.before && !inspection.worn && <p>
          <strong>{fr ? 'Effet actuel' : 'Current effect'}</strong> · {local(inspection.before.desc, lang)}
        </p>}
        {local(inspection.after.desc, lang) && <p>
          {inspection.protocol && <strong>{fr ? 'Effet proposé · ' : 'Proposed effect · '}</strong>}
          {local(inspection.after.desc, lang)}
        </p>}
        <div className="portal-inspection-source">
          <div>
            <small>{local(banner.label, lang)} · {available ? (fr ? 'Disponible' : 'Available') : (fr ? 'Hors rotation' : 'Off rotation')}</small>
            <strong>{chance == null ? (fr ? 'Tirage indisponible' : 'Draw unavailable')
              : openingChanceLabel(chance, lang) + (fr ? ' par ouverture' : ' per opening')}</strong>
            <small>{owned.has(card.id) ? (fr ? 'Carte déjà obtenue · doublon' : 'Card already owned · duplicate')
              : (fr ? 'Garanties et Compas Nexus inclus' : 'Includes guarantees and Nexus Compass')}</small>
          </div>
          {available && chance > 0 && !owned.has(card.id) && onTrackCard &&
            <button type="button" className="btn-retro" data-gear-track={card.id}
              onClick={() => onTrackCard(banner.id, card.id)}>{fr ? 'Suivre sans acheter' : 'Track without buying'}</button>}
        </div>
      </article>}
  </>;
}
