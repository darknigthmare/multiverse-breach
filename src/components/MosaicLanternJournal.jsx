import React, { useLayoutEffect, useRef, useState } from 'react';
import { getLanternCircuit, getLanternHint } from '../game/mosaicLanterns.js';
import './MosaicLanternJournal.css';

// These are motifs for the City's craft, not dialogue attributed to a resident.
// The Nexus pieces draw on the individual A.R.C.A. dossiers in characterPlaques.
const motifs = {
  arca_mirelle: ['Une suture de verre garde les deux bords de la fêlure visibles.', 'A glass seam keeps both edges of the crack visible.'],
  arca_bastion: ['Une fente dans le rempart laisse passer la lumière de la dixième route.', 'A slit in the rampart lets the light of the tenth road through.'],
  arca_nova: ['Les rayons divergent comme les futurs possibles du même départ.', 'The rays split like possible futures from the same departure.'],
  arca_marrow: ['Deux sceaux semblables n’ont pas la même empreinte à contre-jour.', 'Two similar seals reveal different marks against the light.'],
  arca_sable: ['Une carte porte le nom de celles et ceux qui ont montré le chemin.', 'A map carries the names of those who showed the way.'],
  arca_loom: ['Le fil lumineux revient à sa bobine après avoir relié les deux rives.', 'The luminous thread returns to its spool after joining both shores.'],
  arca_tessera: ['Une tesselle fendue garde la couleur du monde qui aurait pu être.', 'A cracked tile holds the colour of the world that might have been.'],
  arca_quillon: ['Le revers du verre porte les dettes qui manquent au registre.', 'The back of the glass bears the debts missing from the ledger.'],
  arca_nadir: ['Une flèche pointe vers le seuil à retrouver après la course.', 'An arrow points to the threshold to find again after the run.'],
  arca_elyra: ['Dans le verre, une ligne s’arrête là où le témoin a dit non.', 'A line in the glass stops where the witness said no.'],
  arca_oryn: ['La lueur découpe un nom dans le silence de la Route X.', 'The light traces a name in the silence of Route X.']
};
const ends = [[25, 0], [50, 25], [25, 50], [0, 25]];
const normalise = text => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

function GlassPuzzle({ record, fr, onOperate }) {
  const { lit, tiles, solved } = getLanternCircuit(record);
  const [showHint, setShowHint] = useState(false);
  const hint = showHint && getLanternHint(record);
  const sides = fr ? ['haut', 'droite', 'bas', 'gauche'] : ['top', 'right', 'bottom', 'left'];
  const name = fr ? 'Verre' : 'Pane';
  const navigate = (event, index) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const step = { ArrowLeft: -1, ArrowUp: -4, ArrowRight: 1, ArrowDown: 4 }[event.key];
    if (!step) return;
    event.preventDefault();
    if ((index % 4 === 0 && step === -1) || (index % 4 === 3 && step === 1)) return;
    event.currentTarget.parentElement.querySelector(`[data-pane="${index + step}"]`)?.focus();
  };
  return <section className="mosaic-lantern-puzzle" data-lantern-solved={solved}>
    <p>{fr ? 'Tourne les verres d’un quart de tour. Conduis la lumière du bord gauche du 1 au bord droit du 12.'
      : 'Rotate panes a quarter turn. Guide the light from the left of 1 to the right of 12.'}</p>
    <div className="mosaic-lantern-glass" role="group" aria-label={fr ? 'Circuit de lumière' : 'Light circuit'}>
      {tiles.map(([a, b], i) => {
        const active = lit.includes(i);
        const [ax, ay] = ends[a], [bx, by] = ends[b];
        return <button key={i} type="button" data-pane={i} data-lit={active} data-hint={hint?.index === i}
          aria-label={`${name} ${i + 1}, ${sides[a]} – ${sides[b]}, ${active ? (fr ? 'éclairé' : 'lit') : (fr ? 'éteint' : 'dark')}`}
          onKeyDown={event => navigate(event, i)} onClick={() => onOperate(i)}>
          <svg viewBox="0 0 50 50" aria-hidden="true">
            <path d={`M${ax} ${ay} Q25 25 ${bx} ${by}`} stroke="#04121f" strokeWidth="13" fill="none" />
            <path d={`M${ax} ${ay} Q25 25 ${bx} ${by}`} stroke="currentColor" strokeWidth="7" fill="none" />
            {active && <path d={`M${ax} ${ay} Q25 25 ${bx} ${by}`} stroke="#fffef1" strokeWidth="2" fill="none" />}
            {i === 0 && <circle cx="1" cy="25" r="6" fill="#ffde7c" />}
            {i === 11 && <circle cx="49" cy="25" r="6" fill={solved ? '#ffde7c' : '#bc90ff'} />}
          </svg>
          <span>{i + 1}</span>
        </button>;
      })}
    </div>
    <p role="status">{solved ? (fr ? 'Le courant atteint la sortie. Tu peux installer la lanterne.' : 'Light reaches the exit. Hang the lantern now.')
      : hint ? `${name} ${hint.index + 1} · ${sides[hint.entry]} → ${sides[hint.exit]}`
        : (fr ? `${lit.length} verres éclairés` : `${lit.length} lit panes`)}</p>
    {solved ? <button type="button" className="mosaic-lantern-primary" data-lantern-install onClick={() => onOperate('install')}>
      {fr ? 'Installer la lanterne' : 'Hang the lantern'}
    </button> : <div className="mosaic-lantern-actions">
      <button type="button" aria-pressed={showHint} data-lantern-hint onClick={() => setShowHint(value => !value)}>
        {showHint ? (fr ? 'Masquer l’indice' : 'Hide hint') : (fr ? 'Un indice' : 'Show hint')}
      </button>
      <button type="button" onClick={() => onOperate('reset')}>{fr ? 'Replacer les verres' : 'Reset panes'}</button>
    </div>}
  </section>;
}

function Roster({ roster, book, fr, onTrack, onVisit, initialResidentId }) {
  const [filter, setFilter] = useState(null);
  const pinned = filter === null && initialResidentId && roster.find(hero => hero.id === initialResidentId);
  const [page, setPage] = useState(0);
  const [litOnly, setLitOnly] = useState(false);
  const needle = normalise((filter || '').trim());
  const matching = roster.filter(hero => Boolean(book.byId.get(hero.id)?.record.installed) === litOnly
    && (pinned ? hero.id === pinned.id
      : !needle || normalise(`${hero.name} ${hero.universe} ${hero.id}`).includes(needle)));
  const pages = Math.max(1, Math.ceil(matching.length / 4));
  const current = Math.min(page, pages - 1);
  return <div className="mosaic-lantern-roster">
    {book.installed.length > 0 && <button type="button" data-lantern-ledger aria-pressed={litOnly}
      onClick={() => { setLitOnly(!litOnly); setPage(0); setFilter(''); }}>
      {litOnly ? (fr ? 'Chercher un autre habitant' : 'Find another resident')
        : (fr ? 'Lanternes installées' : 'Installed lanterns') + ' · ' + book.installed.length}
    </button>}
    <label>{fr ? 'Habitant ou univers' : 'Resident or universe'}
      <input type="search" data-lantern-search value={pinned?.name || filter || ''} onChange={e => { setFilter(e.target.value); setPage(0); }} />
    </label>
    <div className="mosaic-lantern-actions">
      {matching.slice(current * 4, current * 4 + 4).map(hero => {
        const saved = book.byId.get(hero.id);
        return <button key={hero.id} type="button" data-lantern-resident={hero.id}
          onClick={() => litOnly ? onVisit(saved) : onTrack(hero)}>
          <strong>{hero.name}</strong><span>{hero.universe}</span>
          {litOnly && motifs[hero.id] && <span>{motifs[hero.id][fr ? 0 : 1]}</span>}
          <small>{litOnly ? (saved.record.route === 'archives' ? (fr ? 'Voir la rosace' : 'Visit window') : (fr ? 'Voir le phare' : 'Visit beacon'))
            : saved ? (fr ? 'Reprendre' : 'Resume') : (fr ? 'Suivre la piste' : 'Track trail')}</small>
        </button>;
      })}
    </div>
    {!matching.length && <p>{fr ? 'Aucun habitant pour cette recherche.' : 'No matching residents.'}</p>}
    {pages > 1 && <nav aria-label={fr ? 'Pages des lanternes' : 'Lantern pages'}>
      <button type="button" disabled={!current} onClick={() => setPage(current - 1)}>{fr ? 'Précédent' : 'Previous'}</button>
      <span>{current + 1} / {pages}</span>
      <button type="button" disabled={current + 1 >= pages} onClick={() => setPage(current + 1)}>{fr ? 'Suivant' : 'Next'}</button>
    </nav>}
  </div>;
}

export default function MosaicLanternJournal({ book, roster, initialResidentId, lang, district, districts, atBench, onTrack, onRoute,
  onGuide, onPause, onOperate, onVisit, completed, plaque }) {
  const fr = lang === 'fr';
  const { active: quest } = book;
  const panel = useRef(null);
  const title = useRef(null);
  const [expanded, setExpanded] = useState(Boolean(quest || completed || initialResidentId));
  const stage = quest?.stage;
  const contact = quest?.hero;
  const local = quest?.destination === district.id;
  const assembly = stage === 'assemble';
  const count = quest?.record.collected.length;
  const ready = assembly && local && atBench;
  const motif = contact && motifs[contact.id]?.[fr ? 0 : 1];
  const dossier = plaque?.dossier?.[fr ? 'fr' : 'en'];
  useLayoutEffect(() => {
    if (!panel.current || (!stage && !completed)) return;
    panel.current.open = true;
    title.current?.focus({ preventScroll: true });
    title.current?.scrollIntoView({ block: 'nearest' });
  }, [stage, contact?.id, count, completed, ready]);
  if (!roster.length && !book.unavailable) return null;
  return <details ref={panel} className="mosaic-lantern" open={expanded} onToggle={event => setExpanded(event.currentTarget.open)}
    data-lantern-stage={stage || 'list'}>
    <summary>✦ {fr ? 'Les lanternes du passage' : 'Lanterns of the crossing'} {contact && '· ' + contact.name}</summary>
    <div className="mosaic-lantern-body">
      <h4 ref={title} tabIndex={-1}>{quest ? `${contact.name} · ${quest.home.label}` :
        completed ? (fr ? `Lanterne de ${completed}` : `${completed}’s lantern`) : (fr ? 'Une lumière entre deux quartiers' : 'A light between districts')}</h4>
      {book.unavailable && <p>{fr ? 'Quartier ou habitant indisponible. Sa piste est conservée.' : 'District or resident unavailable. Trail retained.'}</p>}
      {!quest && <>
        <p role="status">{completed ? (fr ? 'La lumière brille désormais ici et dans le quartier d’origine de cet habitant.' : 'The light now shines here and in the resident’s home district.')
          : (fr ? 'Retrouve un habitant chez lui. Cherche trois éclats de verre, puis compose une lanterne à ses couleurs.' : 'Meet a resident at home. Gather three glass shards and build a lantern in their colours.')}</p>
        {expanded && <Roster roster={roster} book={book} initialResidentId={initialResidentId} fr={fr} onTrack={onTrack} onVisit={onVisit} />}
      </>}
      {quest && <>
        <p className="mosaic-lantern-motif" style={{ borderColor: quest.color }}>{motif || quest.home.place?.mood || quest.home.universe}</p>
        {dossier && !ready && <details className="mosaic-lantern-profile">
          <summary>{fr ? 'Parcours de' : 'Background ·'} {contact.name}</summary>
          <p>{dossier}</p>
        </details>}
        {stage === 'meet' && <p>{fr ? `Parle à ${contact.name} dans son quartier pour retrouver le motif de la lanterne.`
          : `Speak to ${contact.name} in their district to recover the lantern pattern.`}</p>}
        {stage === 'choose' && <>
          <p>{fr ? 'Tu as reçu le motif. Où installer la lanterne ? Ce choix fixe le trajet et le circuit à assembler.' :
            'You have the pattern. Choose a location for the lantern. This sets the trail and circuit.'}</p>
          <div className="mosaic-lantern-actions">
            <button type="button" data-lantern-route="archives" onClick={() => onRoute('archives')}>
              <strong>{fr ? 'Rosace des Archives' : 'Archive rose window'}</strong>
              <span>{fr ? 'Sertir une fleur de verre pour conserver la signature.' : 'Set a flower of glass to preserve the signature.'}</span>
            </button>
            <button type="button" data-lantern-route="forge" onClick={() => onRoute('forge')}>
              <strong>{fr ? 'Phare de l’Atelier' : 'Workshop beacon'}</strong>
              <span>{fr ? 'Éclairer le chemin de retour vers la Galerie.' : 'Light the way back to the Gallery.'}</span>
            </button>
          </div>
        </>}
        {stage === 'trail' && <>
          <div className="mosaic-lantern-order" aria-label={fr ? 'Éclats de verre' : 'Glass shards'}>
            {quest.order.map((item, i) => <span key={item.id} aria-current={i === count ? 'step' : undefined}>
              {item.symbol} {i < count ? '✓' : i + 1}
            </span>)}
          </div>
          <p role="status">{count}/3 · {quest.label} · {fr ? 'Sur la mini-carte, suis l’étoile dorée.' : 'Follow the gold star on the minimap.'}</p>
        </>}
        {ready ? <GlassPuzzle record={quest.record} fr={fr} onOperate={onOperate} /> : assembly &&
          <p>{fr ? 'Les trois éclats sont réunis. Apporte-les à la table de verre.' : 'All three shards collected. Take them to the glass table.'}</p>}
        {stage !== 'choose' && !ready && <button className="mosaic-lantern-primary" type="button" data-lantern-guide onClick={onGuide}>
          {local ? (fr ? 'Me guider' : 'Guide me') : (fr ? 'Marcher vers' : 'Walk to')} · {local ? quest.label : districts[quest.destination]?.label}
        </button>}
        <button type="button" data-lantern-pause onClick={onPause}>{fr ? 'Mettre de côté · progression conservée' : 'Set aside · progress retained'}</button>
      </>}
    </div>
  </details>;
}
