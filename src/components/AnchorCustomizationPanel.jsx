import React, { useId, useMemo, useState } from 'react';
import { equipAnchorUnlock } from '../game/anchorCustomization';
import { buildAnchorWorkshop, stageAnchorStyles, applyAnchorStyles, validAnchorDraft } from '../game/anchorWorkshop.js';
import { getUniverseUnlockables } from '../game/universeUnlockables';
import {
  getCosmeticAtlasPreviewStyle, getOpenAiCosmeticAtlas, OPENAI_COSMETIC_VISUALS, resolveActiveHudTheme
} from '../game/cosmeticVisualAssets';
import { getOpenAiBackdropSrc } from '../game/renderer';
import { progressLabel } from '../game/progressRatio.js';
import GameHudThemeLayer from './GameHudThemeLayer';
import './AnchorCustomizationPanel.css';

const NEXUS = 'Nexus de Convergence';
const EMPTY = [];
const localize = (value, lang) => typeof value === 'string' ? value : value?.[lang] || value?.fr || value?.en || '';
const searchText = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const nameOf = (item, lang) => {
  const name = localize(item?.name, lang) || item?.universe;
  return lang === 'fr' ? name?.replace(/^Pose d introduction - /, 'Pose d’entrée · ').replace(/^Banniere de profil - /, 'Bannière · ') : name;
};
const matches = (item, needle, lang) => searchText(`${nameOf(item, lang)} ${item.universe}`).includes(needle);
const previewItem = (slot, draft) => draft[slot.kind]
  ? slot.options.find(item => item.id === draft[slot.kind].after)
  : slot.active;

const contextLabels = {
  hud: { fr: 'Cadre de l’interface', en: 'Interface frame' },
  profileBanner: { fr: 'Fond du Dossier d’Ancre', en: 'Anchor record backdrop' },
  profileTitle: { fr: 'Titre de commandement', en: 'Commander title' },
  portalEffect: { fr: 'Ouverture du portail', en: 'Portal opening' },
  koEffect: { fr: 'K.-O. par une signature', en: 'Signature knockout' },
  introPose: { fr: 'Entrée · campagne et Libre', en: 'Entrance · campaign and Custom' },
  victoryPose: { fr: 'Victoire · campagne et Libre', en: 'Victory · campaign and Custom' }
};

function SignaturePreview({ lang, kind, styles, anchorName, defaultTitle, demo }) {
  const [replay, setReplay] = useState(0);
  const french = lang === 'fr';
  const trial = demo && (kind === 'hud' ? { id: 'preview', universe: NEXUS } : getUniverseUnlockables(NEXUS)?.[kind]);
  const look = trial ? { ...styles, [kind]: trial } : styles;
  const { hud, profileTitle: title, profileBanner: banner } = look;
  const selected = look[kind];
  const theme = hud && resolveActiveHudTheme({ activeHudTheme: hud.id, hudThemes: [hud] });
  const scene = selected?.universe || banner?.universe || hud?.universe || NEXUS;
  const backdrop = getOpenAiBackdropSrc(scene, 'Combat') || '/backgrounds/lore-stages/nexus-de-convergence/rpg.webp';
  const animation = kind === 'introPose' || kind === 'victoryPose' ? selected?.animation : selected?.visual;
  const atlas = selected && (animation?.sheet ? animation : getOpenAiCosmeticAtlas(kind, selected.style, selected.universe));
  const portrait = look.introPose?.animation?.sheet ? look.introPose.animation : null;
  const signal = Object.values(styles).filter(Boolean).length;
  const total = Object.keys(styles).length;
  const bannerFrame = banner?.visual?.image || OPENAI_COSMETIC_VISUALS.profileBanner.image;
  const titleFrame = title?.visual?.image || OPENAI_COSMETIC_VISUALS.profileTitle.image;
  return <div className="anchor-simulator" data-preview-kind={kind}>
    <div className="anchor-simulator-stage" style={{ backgroundImage: `linear-gradient(180deg, #020b1440, #02121a20 58%, #020c18cf), url(${backdrop})` }} aria-hidden="true">
      <GameHudThemeLayer theme={theme} mode="nexus" />
      {(atlas || portrait) && <div className="anchor-simulator-podium">
        <span className={atlas ? 'anchor-simulator-atlas' : 'anchor-simulator-pose'} key={`${selected?.id}-${replay}`} style={{
          ...getCosmeticAtlasPreviewStyle(atlas || portrait),
          '--anchor-effect-time': `${animation?.durationMs || 1200}ms`,
          '--anchor-effect-color': selected?.color || '#9bfff2'
        }} />
      </div>}
      <div className="anchor-signal"><b>A.R.C.A.</b><span>{signal} / {total}</span>
        <i style={{ '--strength': `${signal / total * 100}%` }} />
      </div>
      <div className="anchor-simulator-banner" style={banner ? { backgroundImage: `url(${bannerFrame})` } : undefined}>
        <strong>{anchorName || (french ? 'Ancre' : 'Anchor')}</strong>
        <span style={title ? { backgroundImage: `url(${titleFrame})` } : undefined}>{nameOf(title, lang) || defaultTitle || 'Prime Anchor'}</span>
      </div>
    </div>
    <div className="anchor-simulator-caption">
      <div><strong>{localize(contextLabels[kind], lang)}</strong>
        <span>{demo ? (french ? 'Démonstration Nexus · à obtenir' : 'Nexus demo · not owned') : (nameOf(selected, lang) || 'Standard')}</span>
      </div>
      {atlas && <button className="anchor-replay" type="button" onClick={() => setReplay(n => n + 1)}>{french ? 'Rejouer' : 'Replay'}</button>}
    </div>
  </div>;
}

function RewardChoice({ lang, slot, current, needle, onChoose }) {
  const french = lang === 'fr';
  const id = useId();
  const options = slot.options.filter(option => option.id === slot.active?.id || option.id === current?.id
    || matches(option, needle, lang));
  const support = slot.kind === 'npcAssist';
  return <div className="anchor-choice">
    <label htmlFor={id}>{localize(slot.label, lang)} · {slot.options.length} {french ? 'acquis' : 'owned'}</label>
    <select id={id} value={current?.id || ''} disabled={slot.dormant || !slot.options.length} onChange={event => onChoose(event.target.value)} aria-describedby={id + '-help'}>
      <option value="">{slot.dormant ? (french ? 'En réserve' : 'In reserve') : support ? (french ? 'Aucun' : 'None') : 'Standard'}</option>
      {options.map(item => <option value={item.id} key={item.id}>{nameOf(item, lang)}{item.id === slot.active?.id ? (french ? ' · Équipé' : ' · Equipped') : ''}</option>)}
    </select>
    <p id={id + '-help'}>{slot.dormant
      ? (french ? 'Choix conservé en réserve. Réactive sa Trame pour le modifier.' : 'Saved in reserve. Enable its Thread to edit it.')
      : !slot.options.length
        ? (french ? 'À obtenir dans les boosters du Portail.' : 'Available from Portal boosters.')
        : needle && !options.some(item => matches(item, needle, lang))
          ? (french ? 'Aucun résultat. Les choix en cours restent visibles.' : 'No matches. Current selections remain visible.')
          : support && current ? localize(current.desc, lang)
            : <>{french ? 'Équipé' : 'Equipped'} · {nameOf(slot.active, lang) || (support ? (french ? 'Aucun' : 'None') : 'Standard')}</>}</p>
  </div>;
}

export default function AnchorCustomizationPanel({
  lang, portalCollection = {}, setPortalCollection, hiddenUniverses = EMPTY, anchorName, defaultTitle
}) {
  const id = useId();
  const french = lang === 'fr';
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('hud');
  const [world, setWorld] = useState('');
  const [draft, setDraft] = useState({});
  const { slots, owned, equipped, rewards, support, worlds } = useMemo(() =>
    buildAnchorWorkshop(portalCollection, hiddenUniverses), [portalCollection, hiddenUniverses]);
  const slot = slots.find(entry => entry.kind === kind);
  const selectedWorld = worlds.find(entry => entry.universe === world) || worlds[0];
  const projected = Object.fromEntries(slots.map(entry => [entry.kind, previewItem(entry, draft)]));
  const changes = Object.keys(draft).length;
  const valid = validAnchorDraft(slots, draft);
  const needle = searchText(query);
  const stage = choices => setDraft(previous => stageAnchorStyles(slots, previous, choices));
  const apply = () => {
    if (!changes || !valid) return;
    setPortalCollection(previous => applyAnchorStyles(previous, draft, hiddenUniverses));
    setDraft({});
  };
  const status = entry => {
    if (entry.dormant) return french ? 'En réserve' : 'In reserve';
    if (draft[entry.kind]) return french ? 'En essai' : 'Trying on';
    if (entry.active) return french ? 'Équipé' : 'Equipped';
    if (!entry.options.length) return french ? 'À obtenir' : 'Not owned';
    return french ? 'Disponible' : 'Available';
  };
  return <section className="anchor-customization" aria-labelledby={id + '-title'}>
    <header className="anchor-customization-header">
      <div>
        <span className="anchor-customization-kicker">{french ? 'Atelier de signature' : 'Signature workshop'} · {rewards} {french ? 'récompenses' : 'rewards'}</span>
        <h4 id={id + '-title'}>{french ? 'Personnalisation de l’Ancre' : 'Anchor customization'}</h4>
        <p>{french ? 'Chaque essai reste ici jusqu’à validation. Les tenues se changent sur la fiche du héros et les karts au garage.' : 'Changes stay in preview until applied. Change outfits in hero records and karts in the garage.'}</p>
      </div>
      <dl className="anchor-customization-summary">
        <div><dt>{french ? 'Catégories acquises' : 'Categories owned'}</dt><dd>{owned.done}/{owned.total} · {progressLabel(owned, lang)}</dd></div>
        <div><dt>{french ? 'Emplacements équipés' : 'Equipped slots'}</dt><dd>{equipped.done}/{equipped.total} · {progressLabel(equipped, lang)}</dd></div>
      </dl>
    </header>
    {selectedWorld && <div className="anchor-match">
      <label htmlFor={id + '-world'}>{french ? 'Harmoniser par Trame' : 'Match by Thread'} · {progressLabel(selectedWorld.progress, lang)}</label>
      <select id={id + '-world'} value={selectedWorld.universe} onChange={event => setWorld(event.target.value)}>
        {worlds.map(row => <option key={row.universe} value={row.universe}>{row.universe} · {row.progress.done}/{row.progress.total}</option>)}
      </select>
      <button type="button" onClick={() => {
        stage(selectedWorld.items);
        setKind(Object.keys(selectedWorld.items)[0]);
      }}>{french ? 'Essayer les styles acquis' : 'Try owned styles'}</button>
      <p>{french ? 'Catégories manquantes' : 'Missing categories'} · {slots.filter(entry => !selectedWorld.items[entry.kind]).map(entry => localize(entry.label, lang)).join(', ') || (french ? 'Aucune' : 'None')}</p>
    </div>}
    <div className="anchor-editor">
      <div className="anchor-slots" role="group" aria-label={french ? 'Emplacements visuels' : 'Appearance slots'}>
        {slots.map(entry => <button type="button" key={entry.kind} aria-pressed={kind === entry.kind}
          onClick={() => setKind(entry.kind)} data-anchor-slot={entry.kind}>
          <span>{localize(entry.label, lang)}</span><small>{status(entry)}</small>
        </button>)}
      </div>
      <div className="anchor-console">
        <label className="anchor-slot-picker">{french ? 'Emplacement' : 'Slot'}
          <select value={kind} onChange={event => setKind(event.target.value)}>{slots.map(entry =>
            <option key={entry.kind} value={entry.kind}>{localize(entry.label, lang)} · {status(entry)}</option>)}</select>
        </label>
        <SignaturePreview {...{ lang, kind, anchorName, defaultTitle }} styles={projected} demo={!slot.dormant && !slot.options.length} />
        <div className="anchor-pickers">
          <RewardChoice lang={lang} slot={slot} current={projected[kind]} needle={needle} onChoose={value => stage({ [kind]: value })} />
          <label>{french ? 'Rechercher un style' : 'Find a style'}
            <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={french ? 'Nom ou univers' : 'Name or universe'} />
          </label>
        </div>
        <div className="anchor-controls">
          <button type="button" onClick={() => setDraft(stageAnchorStyles(slots, {}, Object.fromEntries(slots.map(entry => [entry.kind, '']))))}
            disabled={!equipped.done && !changes}>{french ? 'Tout remettre par défaut' : 'Reset all styles'}</button>
          <button type="button" disabled={!changes} onClick={() => setDraft({})}>{french ? 'Annuler' : 'Cancel'}</button>
          <button type="button" className="anchor-apply" disabled={!changes || !valid} onClick={apply}>{french ? 'Appliquer' : 'Apply'}{changes > 0 && ` · ${changes}`}</button>
        </div>
        <p role="status">{!valid ? (french ? 'La collection a changé. Annule cet essai avant de recommencer.' : 'Your collection changed. Cancel this preview and try again.')
          : changes ? (french ? 'Essai en cours' : 'Previewing') + ' · ' + slots.filter(entry => draft[entry.kind]).map(entry => localize(entry.label, lang)).join(', ')
            : (french ? 'Signature active' : 'Active signature') + ' · ' + progressLabel(equipped, lang)}</p>
      </div>
    </div>
    <section className="anchor-customization-support" aria-labelledby={id + '-support-title'}>
      <div>
        <h4 id={id + '-support-title'}>{french ? 'Soutien de combat — effet de gameplay' : 'Combat support — gameplay effect'}</h4>
        <p>{french ? 'Ce choix s’applique immédiatement aux combats libres. Les essais et la réinitialisation des styles le laissent intact.' : 'This choice applies immediately to custom battles. Previewing and resetting styles preserve your support.'}</p>
      </div>
      <RewardChoice lang={lang} slot={support} current={support.active} needle="" onChoose={value =>
        setPortalCollection(previous => equipAnchorUnlock(previous, 'npcAssist', value))} />
    </section>
  </section>;
}
